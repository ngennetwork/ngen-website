import { SITE_URL } from "@/lib/site";
import { programs } from "@/content/programs";

// /admin/* and /api/* are excluded via robots.js.
// /zoom is a temporary redirect (next.config) and is not indexed.
// /global-fellowship is the closed-program note (noindex).
// /startup-challenge redirects there and is not indexed.
const STATIC_ROUTES = [
  "",
  "/about",
  "/impact",
  "/contact",
  "/programs",
  "/events",
  "/capital-network/investors",
  "/capital-network/founders",
  "/partner",
  "/donate",
];

export default function sitemap() {
  const staticEntries = STATIC_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }));

  const programEntries = programs.map((program) => ({
    url: `${SITE_URL}/programs/${program.slug}`,
    lastModified: new Date(),
  }));

  return [...staticEntries, ...programEntries];
}
