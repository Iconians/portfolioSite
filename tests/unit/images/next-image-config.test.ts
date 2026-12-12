import { describe, expect, test } from "bun:test";
import { imageConfigDefault } from "next/dist/shared/lib/image-config";

import nextConfig from "../../../next.config";

describe("next.config images", () => {
  const images = nextConfig.images ?? {};

  test("sets a 31-day minimumCacheTTL", () => {
    expect(images.minimumCacheTTL).toBe(2678400);
    expect(imageConfigDefault.minimumCacheTTL).toBe(14400);
  });

  test("preserves remotePatterns including img.shields.io", () => {
    expect(
      (images.remotePatterns ?? []).some(
        (pattern) =>
          !(pattern instanceof URL) &&
          pattern.protocol === "https" &&
          pattern.hostname === "img.shields.io"
      )
    ).toBe(true);
  });

  test("leaves formats, qualities, deviceSizes, and imageSizes at framework defaults", () => {
    expect(images.formats).toBeUndefined();
    expect(images.qualities).toBeUndefined();
    expect(images.deviceSizes).toBeUndefined();
    expect(images.imageSizes).toBeUndefined();
    expect(images.unoptimized).toBeUndefined();
    expect(imageConfigDefault.formats).toEqual(["image/webp"]);
    expect(imageConfigDefault.qualities).toEqual([75]);
    expect(imageConfigDefault.deviceSizes).toEqual([640, 750, 828, 1080, 1200, 1920, 2048, 3840]);
    expect(imageConfigDefault.imageSizes).toEqual([32, 48, 64, 96, 128, 256, 384]);
  });
});
