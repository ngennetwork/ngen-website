import { site } from "./src/content/site.js";

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // No dev badge parked in the corner while reviewing.
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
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
      // The closed note lives only at /global-fellowship. The flyer QR
      // code (/startup-challenge) and its old subpaths, including /apply,
      // come here with src=flyer. Incoming ?lang= is kept. 302, so it can move.
      {
        source: "/startup-challenge",
        destination: "/global-fellowship?src=flyer",
        statusCode: 302,
      },
      // A dot is a file under public/startup-challenge (the gallery photos).
      // Redirecting those paths makes /_next/image fetch HTML instead of the JPEG.
      {
        source: "/startup-challenge/:path((?!.*\\.).+)",
        destination: "/global-fellowship?src=flyer",
        statusCode: 302,
      },
      // Old subpaths of the canonical page, such as /policies.
      {
        source: "/global-fellowship/:path+",
        destination: "/global-fellowship",
        permanent: false,
      },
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
      // Unlisted hero previews (noindex, not linked). The live page stays /dash90-incubator.
      { source: "/dash90-incubator/option-a", destination: "/dash90/options/a.html" },
      { source: "/dash90-incubator/option-b", destination: "/dash90/options/b.html" },
      { source: "/dash90-incubator/option-c", destination: "/dash90/options/c.html" },
      { source: "/dash90-incubator/option-d", destination: "/dash90/options/d.html" },
      { source: "/dash90-incubator/option-e", destination: "/dash90/options/e.html" },
      { source: "/dash90-incubator/option-f", destination: "/dash90/options/f.html" },
      { source: "/dash90-incubator/option-g", destination: "/dash90/options/g.html" },
      { source: "/dash90-incubator/option-h", destination: "/dash90/options/h.html" },
      { source: "/dash90-incubator/option-i", destination: "/dash90/options/i.html" },
      { source: "/dash90-incubator/option-j", destination: "/dash90/options/j.html" },
      { source: "/dash90-incubator/option-k", destination: "/dash90/options/k.html" },
      { source: "/dash90-incubator/option-l", destination: "/dash90/options/l.html" },
      { source: "/dash90-incubator/option-m", destination: "/dash90/options/m.html" },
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
