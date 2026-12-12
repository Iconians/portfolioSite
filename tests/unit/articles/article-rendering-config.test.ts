import { describe, expect, test } from "vitest";

import { getSiteUrl } from "@/lib/portfolio/public-project";

import nextConfig from "../../../next.config";

describe("article rendering configuration", () => {
  test("bundles next-mdx-remote so MDXRemote shares the app React instance during SSR", () => {
    expect(nextConfig.transpilePackages).toContain("next-mdx-remote");
    expect(nextConfig.serverExternalPackages ?? []).not.toContain("next-mdx-remote");
  });

  test("keeps the accepted image optimization settings alongside the MDX change", () => {
    expect(nextConfig.images?.minimumCacheTTL).toBe(2678400);
  });
});

describe("getSiteUrl fallback", () => {
  test("falls back to the correctly spelled site domain when NEXTAUTH_URL is unset", () => {
    const original = process.env.NEXTAUTH_URL;
    delete process.env.NEXTAUTH_URL;
    try {
      expect(getSiteUrl()).toBe("https://www.claytoncripe.com");
    } finally {
      if (original === undefined) {
        delete process.env.NEXTAUTH_URL;
      } else {
        process.env.NEXTAUTH_URL = original;
      }
    }
  });
});
