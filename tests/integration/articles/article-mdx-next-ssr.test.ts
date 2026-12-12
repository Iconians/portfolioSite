import { spawn, type ChildProcess } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdir, rm, rmdir, writeFile } from "node:fs/promises";
import { createServer } from "node:net";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, test } from "vitest";

import nextConfig from "../../../next.config";

/**
 * Renders the real article client component (BlogPostClient -> MDXRemote) and the real
 * slug decoding helper through an actual Next.js dev server (Turbopack, App Router SSR),
 * using this repository's transpilePackages / serverExternalPackages. A plain
 * react-dom/server render cannot reproduce the original failure: it only happens when
 * Next externalizes next-mdx-remote and it loads a second React copy during SSR.
 *
 * The throwaway fixture app lives under the git-ignored .next/ directory and is removed
 * afterwards. No database, network, or environment secrets are used.
 */

const repoRoot = path.resolve(__dirname, "../../..");
const fixtureDir = path.join(repoRoot, ".next", "regression-fixtures", "article-mdx-ssr-" + randomUUID());
const nextBin = path.join(repoRoot, "node_modules", "next", "dist", "bin", "next");

const MDX_SOURCE = [
  "# Regression heading",
  "",
  "Paragraph with **bold article text**.",
  "",
  "~~~ts",
  "const regressionAnswer = 42;",
  "~~~",
  "",
].join("\n");

const HOOK_ERROR_PATTERNS = [/Invalid hook call/i, /reading 'useState'/, /resolveDispatcher/];

let server: ChildProcess | undefined;
let baseUrl = "";
let serverOutput = "";

function getFreePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once("error", reject);
    probe.listen(0, "127.0.0.1", () => {
      const address = probe.address();
      probe.close(() => {
        if (address && typeof address === "object") {
          resolve(address.port);
        } else {
          reject(new Error("Could not allocate a port"));
        }
      });
    });
  });
}

async function writeFixture() {
  const files: Record<string, string> = {
    "next.config.mjs":
      "export default " +
      JSON.stringify(
        {
          transpilePackages: nextConfig.transpilePackages ?? [],
          serverExternalPackages: nextConfig.serverExternalPackages ?? [],
          turbopack: { root: repoRoot },
          agentRules: false,
          experimental: { agentUpgrade: false },
        },
        null,
        2
      ) +
      ";\n",
    // .next/package.json declares CommonJS; the fixture app is ESM like the real app sources.
    "package.json": JSON.stringify({ private: true, type: "module" }, null, 2),
    "jsconfig.json": JSON.stringify(
      { compilerOptions: { baseUrl: path.relative(fixtureDir, repoRoot), paths: { "@/*": ["src/*"] } } },
      null,
      2
    ),
    "app/layout.jsx":
      "export default function RootLayout({ children }) {\n" +
      "  return (<html lang=\"en\"><body>{children}</body></html>);\n" +
      "}\n",
    "app/article/page.jsx":
      "import BlogPostClient from \"@/components/BlogPostClient/BlogPostClient\";\n" +
      "import { serializeArticleMdx } from \"@/lib/articles/mdx-serialize\";\n\n" +
      "export const dynamic = \"force-dynamic\";\n\n" +
      "export default async function ArticleFixturePage() {\n" +
      "  const mdxSource = await serializeArticleMdx(" + JSON.stringify(MDX_SOURCE) + ");\n" +
      "  return <BlogPostClient frontMatter={{ title: \"Regression\" }} mdxSource={mdxSource} />;\n" +
      "}\n",
    "app/slug/[slug]/page.jsx":
      "import { decodeArticleSlugParam } from \"@/lib/articles/article-slug\";\n\n" +
      "export default async function SlugFixturePage({ params }) {\n" +
      "  const { slug } = await params;\n" +
      "  const resolved = decodeArticleSlugParam(slug);\n" +
      "  return (<main><p id=\"raw\">{encodeURIComponent(slug)}</p>" +
      "<p id=\"resolved\">{resolved === null ? \"null\" : encodeURIComponent(resolved)}</p></main>);\n" +
      "}\n",
  };

  for (const [relativePath, contents] of Object.entries(files)) {
    const target = path.join(fixtureDir, relativePath);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, contents);
  }
}

async function startNextDev(port: number) {
  server = spawn(process.execPath, [nextBin, "dev", fixtureDir, "--port", String(port), "--hostname", "127.0.0.1"], {
    cwd: fixtureDir,
    detached: true,
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1", NODE_ENV: "development" },
    stdio: ["ignore", "pipe", "pipe"],
  });

  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("next dev did not become ready:\n" + serverOutput)), 90_000);
    const onData = (chunk: Buffer) => {
      serverOutput += chunk.toString();
      if (/Ready in/.test(serverOutput)) {
        clearTimeout(timer);
        resolve();
      }
    };
    server?.stdout?.on("data", onData);
    server?.stderr?.on("data", onData);
    server?.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error("next dev exited early with code " + code + ":\n" + serverOutput));
    });
  });
}

async function stopNextDev() {
  const child = server;
  if (!child?.pid || child.exitCode !== null) {
    return;
  }
  const exited = new Promise<void>((resolve) => child.once("exit", () => resolve()));
  try {
    process.kill(-child.pid, "SIGTERM");
  } catch {
    child.kill("SIGTERM");
  }
  await Promise.race([exited, new Promise((resolve) => setTimeout(resolve, 10_000))]);
}

async function get(pathname: string) {
  const response = await fetch(baseUrl + pathname, { redirect: "manual" });
  return { status: response.status, body: await response.text() };
}

function textById(html: string, id: string): string | undefined {
  return new RegExp('<p id="' + id + '">([^<]*)</p>').exec(html)?.[1];
}

describe("article rendering through the actual Next.js server", () => {
  beforeAll(async () => {
    await writeFixture();
    const port = await getFreePort();
    baseUrl = "http://127.0.0.1:" + port;
    await startNextDev(port);
  }, 120_000);

  afterAll(async () => {
    await stopNextDev();
    await rm(fixtureDir, { recursive: true, force: true });
    // Remove the shared fixtures folder only when no other run is still using it.
    await rmdir(path.dirname(fixtureDir)).catch(() => undefined);
  }, 30_000);

  test("server-renders serialized article MDX without invalid hook or null-dispatcher errors", async () => {
    const { status, body } = await get("/article");

    expect(status, serverOutput).toBe(200);
    expect(body).toContain("Regression heading");
    expect(body).toContain("bold article text");
    expect(body).toContain("regressionAnswer");
    for (const pattern of HOOK_ERROR_PATTERNS) {
      expect(body).not.toMatch(pattern);
      expect(serverOutput).not.toMatch(pattern);
    }
  }, 90_000);

  test.each([
    ["Why-Every-Software-Project-Should-Start-With-Questions-Not%20Code", "Why-Every-Software-Project-Should-Start-With-Questions-Not Code"],
    [
      "Why-Most-Small-Businesses-Don%E2%80%99t-Need-Another-Website-They-Need-Better-Systems",
      "Why-Most-Small-Businesses-Don\u2019t-Need-Another-Website-They-Need-Better-Systems",
    ],
    ["abc%2525def", "abc%25def"],
  ])("resolves the route segment %s to the stored slug exactly once", async (segment, expected) => {
    const { status, body } = await get("/slug/" + segment);

    expect(status).toBe(200);
    const resolved = textById(body, "resolved");
    expect(resolved).toBeDefined();
    expect(decodeURIComponent(resolved ?? "")).toBe(expected);
  }, 90_000);

  test.each(["%E0%A4%A", "%ZZ", "bad%"])(
    "rejects malformed percent-encoding %s without a server error",
    async (segment) => {
      const { status } = await get("/slug/" + segment);

      expect(status).toBeGreaterThanOrEqual(400);
      expect(status).toBeLessThan(500);
    },
    90_000
  );
});
