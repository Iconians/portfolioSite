import { describe, expect, test } from "vitest";

import { decodeArticleSlugParam } from "@/lib/articles/article-slug";

describe("decodeArticleSlugParam", () => {
  test("leaves plain ASCII slugs unchanged", () => {
    expect(decodeArticleSlugParam("The-Hidden-Cost-of-Solving-the-Wrong-Problem")).toBe(
      "The-Hidden-Cost-of-Solving-the-Wrong-Problem"
    );
  });

  test("decodes a percent-encoded space", () => {
    expect(
      decodeArticleSlugParam("Why-Every-Software-Project-Should-Start-With-Questions-Not%20Code")
    ).toBe("Why-Every-Software-Project-Should-Start-With-Questions-Not Code");
  });

  test("decodes a percent-encoded curly apostrophe", () => {
    expect(
      decodeArticleSlugParam(
        "Why-Most-Small-Businesses-Don%E2%80%99t-Need-Another-Website-They-Need-Better-Systems"
      )
    ).toBe("Why-Most-Small-Businesses-Don\u2019t-Need-Another-Website-They-Need-Better-Systems");
  });

  test("keeps already-decoded special characters intact", () => {
    expect(decodeArticleSlugParam("Questions-Not Code")).toBe("Questions-Not Code");
    expect(decodeArticleSlugParam("Don\u2019t")).toBe("Don\u2019t");
  });

  test("decodes exactly once (no double decoding)", () => {
    expect(decodeArticleSlugParam("abc%2525def")).toBe("abc%25def");
    expect(decodeArticleSlugParam("abc%25def")).toBe("abc%def");
    expect(decodeArticleSlugParam("Not%2520Code")).toBe("Not%20Code");
  });

  test.each(["%E0%A4%A", "%ZZ", "bad%", "abc%", "%"])(
    "returns null for malformed percent-encoding %s instead of throwing",
    (malformed) => {
      expect(() => decodeArticleSlugParam(malformed)).not.toThrow();
      expect(decodeArticleSlugParam(malformed)).toBeNull();
    }
  );

  test("returns null for an empty segment", () => {
    expect(decodeArticleSlugParam("")).toBeNull();
  });
});
