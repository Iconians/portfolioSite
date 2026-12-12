/**
 * Resolves the `/blogs/[slug]` route segment to the stored article slug.
 *
 * Next.js 16 hands dynamic segments to the page still percent-encoded (for example
 * `Not%20Code` or `Don%E2%80%99t`), while article slugs are stored decoded in the
 * database. The segment is decoded exactly once here and the result is never decoded
 * again, so an encoded literal `%` (`%25`) stays a literal `%`.
 *
 * Malformed percent-encoding returns `null` so the route can fall through to its
 * not-found page instead of throwing a `URIError`.
 */
export function decodeArticleSlugParam(rawSlug: string): string | null {
  let slug: string;

  try {
    slug = decodeURIComponent(rawSlug);
  } catch (error) {
    if (error instanceof URIError) {
      return null;
    }
    throw error;
  }

  return slug.length > 0 ? slug : null;
}
