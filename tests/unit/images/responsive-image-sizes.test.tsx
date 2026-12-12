import * as bunTest from "bun:test";
import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";

import type { ReactElement } from "react";

// PortfolioList imports server actions (server-only); stub them so the list renders in isolation.
// The repo's bun:test type shim omits `mock`, so read it from the runtime module namespace.
const { mock } = bunTest as unknown as {
  mock: { module: (specifier: string, factory: () => Record<string, unknown>) => void };
};
mock.module("@/lib/actions/portfolio", () => ({
  deletePortfolioAction: async () => ({ success: true }),
}));
mock.module("@/lib/actions/portfolio-lifecycle", () => ({
  archivePortfolioProjectAction: async () => ({ success: true }),
}));

const { PortfolioList } = await import("@/components/Admin/PortfolioList");
const { ArticleCard } = await import("@/components/patterns/ArticleCard");
const { GalleryThumbnailGrid } = await import("@/components/patterns/GalleryThumbnailGrid");
const { ProjectDetailHero } = await import("@/components/Portfolio/ProjectDetailHero");

type Img = { sizes: string; widths: number[]; alt: string };

function decode(value: string): string {
  return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"');
}

function renderImages(element: ReactElement): Img[] {
  const html = renderToStaticMarkup(element);
  return [...html.matchAll(/<img\b[^>]*>/g)].map(([tag]) => {
    const attr = (name: string) => decode(tag.match(new RegExp(" " + name + '="([^"]*)"'))?.[1] ?? "");
    const widths = attr("srcSet")
      .split(", ")
      .filter(Boolean)
      .map((candidate) => Number((candidate.trim().split(" ").pop() ?? "").replace("w", "")));
    return { sizes: attr("sizes"), widths, alt: attr("alt") };
  });
}

// Minimal evaluator for the sizes grammar used by these components.
function slotWidth(sizes: string, viewport: number): number {
  for (const entry of sizes.split(/,\s*(?![^()]*\))/)) {
    const match = entry.trim().match(/^\(min-width:\s*(\d+)px\)\s+(.+)$/);
    if (match && viewport < Number(match[1])) {
      continue;
    }
    const length = (match ? match[2] : entry).trim();
    const expr = length
      .replace(/^calc/, "")
      .replace(/(\d+(?:\.\d+)?)vw/g, (_, n) => String((Number(n) * viewport) / 100))
      .replace(/(\d+(?:\.\d+)?)px/g, "$1");
    if (!/^[\d\s.+\-*/()]+$/.test(expr)) {
      throw new Error("Unsupported sizes length: " + length);
    }
    return Function("return (" + expr + ")")() as number;
  }
  throw new Error("No sizes entry matched");
}

function selectCandidate(widths: number[], slot: number, dpr: number): number {
  const sorted = [...widths].sort((a, b) => a - b);
  return sorted.find((w) => w >= slot * dpr) ?? sorted[sorted.length - 1];
}

// Rendered layout widths derived from the actual container CSS (border-box, Tailwind v4 spacing 0.25rem).
const layout = {
  // Container: max-w-7xl (1280) + px-4; gallery grid sm:grid-cols-2 sm:gap-5; Surface 1px border.
  gallery: (vw: number) => {
    const content = Math.min(vw, 1280) - 32;
    return vw >= 640 ? (content - 20) / 2 - 2 : content - 2;
  },
  // Container content width; hero Surface 1px border.
  hero: (vw: number) => Math.min(vw, 1280) - 32 - 2,
  // Container content; grid gap-6, md:2 cols, lg:3 cols; Card 1px border.
  article: (vw: number) => {
    const content = Math.min(vw, 1280) - 32;
    if (vw >= 1024) {return (content - 48) / 3 - 2;}
    if (vw >= 768) {return (content - 24) / 2 - 2;}
    return content - 2;
  },
  // Admin main: max-w-6xl (1152), px-3 / sm:px-4 / lg:px-8, lg:w-64 sidebar; grid md:2 cols gap-4; Card p-6 + 1px border.
  admin: (vw: number) => {
    const main = vw >= 1024 ? Math.min(vw - 256, 1152) : vw;
    const pad = vw >= 1024 ? 64 : vw >= 640 ? 32 : 24;
    const content = main - pad;
    return (vw >= 768 ? (content - 16) / 2 : content) - 50;
  },
};

const VIEWPORTS = [375, 390, 640, 768, 1024, 1280, 1440, 1920];
const DPRS = [1, 2];

const project = {
  id: "p1",
  img: "/images/project-hero.png",
  caption: "Project hero",
  description: "Description",
  category: ["web"],
} as unknown as Parameters<typeof ProjectDetailHero>[0]["project"];

const surfaces: Record<keyof typeof layout, () => Img> = {
  gallery: () =>
    renderImages(
      <GalleryThumbnailGrid images={[{ url: "/images/shot.png", alt: "Shot" }]} onSelect={() => {}} />
    )[0],
  hero: () => renderImages(<ProjectDetailHero project={project} />)[0],
  article: () =>
    renderImages(<ArticleCard title="Article" coverImageUrl="/images/cover.png" coverImageAlt="Cover" />)[0],
  admin: () => renderImages(<PortfolioList portfolio={[project]} />)[0],
};

describe("responsive image sizes", () => {
  for (const [name, render] of Object.entries(surfaces) as [keyof typeof layout, () => Img][]) {
    describe(name, () => {
      const image = render();

      test("renders a sizes attribute with a width-descriptor srcset", () => {
        expect(image.sizes.length).toBeGreaterThan(0);
        expect(image.widths.length).toBeGreaterThan(1);
        expect(image.alt.length).toBeGreaterThan(0);
      });

      test("sizes slot matches the derived layout width at every viewport", () => {
        for (const vw of VIEWPORTS) {
          expect(Math.abs(slotWidth(image.sizes, vw) - layout[name](vw))).toBeLessThan(1.01);
        }
      });

      test("selected candidate covers the slot and avoids 3840w unless 2x needs > 2048px", () => {
        for (const vw of VIEWPORTS) {
          for (const dpr of DPRS) {
            const needed = slotWidth(image.sizes, vw) * dpr;
            const chosen = selectCandidate(image.widths, slotWidth(image.sizes, vw), dpr);
            expect(chosen >= Math.min(needed, Math.max(...image.widths))).toBe(true);
            if (needed <= 2048) {
              expect(chosen).toBeLessThan(3840);
            }
          }
        }
      });
    });
  }

  test("constrained slots select expected candidates", () => {
    const pick = (name: keyof typeof layout, vw: number, dpr: number) => {
      const image = surfaces[name]();
      return selectCandidate(image.widths, slotWidth(image.sizes, vw), dpr);
    };
    expect(pick("gallery", 1440, 2)).toBe(1920);
    expect(pick("gallery", 375, 1)).toBe(384);
    expect(pick("article", 1440, 1)).toBe(640);
    expect(pick("article", 390, 2)).toBe(750);
    expect(pick("admin", 1440, 2)).toBe(1080);
    expect(pick("hero", 390, 2)).toBe(750);
    expect(pick("hero", 1440, 1)).toBe(1920);
  });
});
