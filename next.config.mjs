import { site } from "./src/content/site.js";

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // No dev badge parked in the corner while reviewing.
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // The fellowship hero zooms into the full group file, so it needs a larger source than the default 3840.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840, 6000],
  },
  experimental: {
    // Page changes cross-fade (see ::view-transition rules in globals.css).
    viewTransition: true,
  },
  async redirects() {
    return [
      // Branded short links. Temporary so the targets in site.shortLinks can move.
      {
        source: "/zoom",
        destination: site.shortLinks.zoom,
        permanent: false,
      },
      {
        source: "/intro",
        destination: site.shortLinks.intro,
        permanent: false,
      },
      {
        source: "/directory",
        destination: "/impact",
        permanent: true,
      },
      {
        source: "/startups",
        destination: "/impact",
        permanent: true,
      },
      {
        source: "/ecosystem",
        destination: "/impact",
        permanent: true,
      },
      {
        source: "/partners",
        destination: "/partner",
        permanent: true,
      },
      {
        source: "/partners/:path*",
        destination: "/partner",
        permanent: true,
      },
      {
        source: "/sponsors",
        destination: "/partner",
        permanent: true,
      },
      // The flagship program is listed as Conferences (Trailblazers became
      // the Ivy League Entrepreneurship Conference, which leads it).
      {
        source: "/programs/trailblazers",
        destination: "/programs/conferences",
        permanent: true,
      },
      {
        source: "/programs/ivy-league-entrepreneurship-conference",
        destination: "/programs/conferences",
        permanent: true,
      },
      // The research program is called Lab-2-Startup.
      {
        source: "/programs/research-conferences",
        destination: "/programs/lab-2-startup",
        permanent: true,
      },
      {
        source: "/programs/lab-to-startup",
        destination: "/programs/lab-2-startup",
        permanent: true,
      },
      {
        source: "/events/research-conferences",
        destination: "/programs/lab-2-startup",
        permanent: true,
      },
      // The evergreen program pages moved from /events/[slug] to
      // /programs/[slug]; /events is the calendar. A dot in the slug is a
      // file under public/events, not a program page.
      {
        source: "/events/:slug([^.]*)",
        destination: "/programs/:slug",
        permanent: true,
      },
      {
        source: "/apply",
        destination: "/events",
        permanent: true,
      },
      // Mission and story are one page now.
      {
        source: "/about/mission-story",
        destination: "/about",
        permanent: true,
      },
      // Team page is archived in src/_archive/team. Temporary so it can return.
      {
        source: "/about/team",
        destination: "/about",
        permanent: false,
      },
      // The fellowship moved from /startup-challenge to /global-fellowship.
      // Old links (emails, shared links) still land on it, ?lang= kept.
      {
        source: "/startup-challenge/apply",
        destination: "/global-fellowship#request",
        permanent: true,
      },
      // Fees are shared on the consultation call, not on a public page.
      // Query string (?lang=) is passed through.
      {
        source: "/global-fellowship/policies",
        destination: "/global-fellowship",
        permanent: true,
      },
      // /startup-challenge itself is the flyer's QR landing page (same content,
      // counted on its own in analytics). It is a page, not a redirect.
      {
        source: "/capital-network",
        destination: "/capital-network/founders",
        permanent: false,
      },
      // Dash90 lives at /dash90-incubator; keep the short links working.
      { source: "/dash90", destination: "/dash90-incubator", permanent: false },
      { source: "/dash90/campus", destination: "/dash90-incubator/campus", permanent: false },
      // The old NGEN Incubator page moved to Dash90 Incubator.
      { source: "/incubator", destination: "/dash90-incubator", permanent: true },
      { source: "/incubator/:path*", destination: "/dash90-incubator", permanent: true },
      { source: "/incubatorterms", destination: "/dash90-incubator/terms", permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: "/dash90-incubator", destination: "/dash90/index.html" },
      // Unlisted campus version (noindex, not linked from the online page).
      { source: "/dash90-incubator/campus", destination: "/dash90/campus/index.html" },
      { source: "/dash90-incubator/terms", destination: "/dash90/terms/index.html" },
      // Saved copy of the current Dash90 design (unlisted, noindex).
      { source: "/dash90/v1", destination: "/dash90/v1/index.html" },
      { source: "/dash90/v1/campus", destination: "/dash90/v1/campus/index.html" },
      { source: "/dash90/v2", destination: "/dash90/v2/index.html" },
      { source: "/dash90/v2/campus", destination: "/dash90/v2/campus/index.html" },
    ];
  },
};

export default nextConfig;
