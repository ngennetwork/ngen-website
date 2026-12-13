# Global Fellowship — archived December 13, 2026

The Global Fellowship was a six-month startup program for students, January to June 2027, mentored by Ivy League students. Families could read it in English (“NGEN Global Fellowship”), Simplified Chinese (“NGEN 创业实战营”), and Traditional Chinese (“NGEN 創業實戰營”). The same page was served at `/global-fellowship` and at `/startup-challenge`. The second URL was the QR code on the printed Hong Kong flyer: same content, its own analytics path, `noindex`, and a canonical URL of `/global-fellowship`.

NGEN is not running the program for now, so the page was taken off the live site on December 13, 2026. Nothing here was deleted. `/global-fellowship`, `/startup-challenge`, `/startup-challenge/apply`, `/global-fellowship/policies`, and `/intro` are not routes anymore, so they use the site’s normal 404 (`src/app/not-found.js`). There is no redirect. Retired pages that have a parent, such as `/about/team` to `/about`, do redirect. This program was its own page, not a child of `/programs` or any other page.

The branch `archive/global-fellowship-2026-12` points at commit `215e3eb` (“Remove the New York week from Global Fellowship”), the last commit before this takedown. That branch is the full working site, with the page still routed.

Nothing in this folder is imported by the app. ESLint ignores `archive/**`, and `src/app/globals.css` excludes `/archive` from Tailwind’s source scan, so the Next.js build does not compile or serve these files.

## Where each file came from

| Archived path | Original path |
| --- | --- |
| `src/app/(fellowship)/` | `src/app/(fellowship)/` |
| `src/app/api/startup-challenge/` | `src/app/api/startup-challenge/` |
| `src/components/challenge/` | `src/components/challenge/` |
| `src/lib/challengeApplication.js` | `src/lib/challengeApplication.js` |
| `src/lib/challengeLead.js` | `src/lib/challengeLead.js` |
| `public/startup-challenge/` | `public/startup-challenge/` |
| `public/icon-fellowship.ico` | `public/icon-fellowship.ico` |
| `public/icon-fellowship.png` | `public/icon-fellowship.png` |
| `public/icon-fellowship-apple.png` | `public/icon-fellowship-apple.png` |
| `src/archive/challenge/Itinerary.jsx` | `src/archive/challenge/Itinerary.jsx` |
| `docs/global-fellowship-nyc-trip.md` | `docs/archive/global-fellowship-nyc-trip.md` |
| `styles/challenge.css` | The `.challenge-pages`, language-switcher, and ivy header rules that lived in `src/app/globals.css` after `@theme inline` |
| `backend/Code.gs` | A full copy of `backend/Code.gs` on the day of the takedown, including the fellowship handlers |

`docs/global-fellowship-nyc-trip.md` is the December 9, 2026 note that removed the New York week from the page. Its internal paths are the December 9 locations.

## Restore

Use the snapshot branch if `main` has not moved in a way you need to keep. Otherwise put the files back on the current `main`:

1. Move every row in the table above back to its original path. Leave this README where it is, or delete it once the page is live again.
2. Paste `styles/challenge.css` (skip the comment at the top) back into `src/app/globals.css`, immediately after the `@theme inline` block and before `@layer base`.
3. In `src/content/site.js`, put the consultation short link back on `site.shortLinks`, next to `zoom`:

   ```js
   intro: "https://calendly.com/ngen-network/global-fellowship",
   ```

4. In `next.config.mjs`, restore the image size the hero used, the `/intro` redirect, and the two old-path redirects. `deviceSizes` belongs on `images`, beside `formats`:

   ```js
   deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840, 6000],
   ```

   ```js
   {
     source: "/intro",
     destination: site.shortLinks.intro,
     permanent: false,
   },
   ```

   ```js
   {
     source: "/startup-challenge/apply",
     destination: "/global-fellowship#request",
     permanent: true,
   },
   {
     source: "/global-fellowship/policies",
     destination: "/global-fellowship",
     permanent: true,
   },
   ```

   `/startup-challenge` itself was a page, not a redirect. Moving `src/app/(fellowship)/startup-challenge/page.js` back is what publishes it.

5. In `src/components/layout/SiteNav.jsx`, restore the ivy header that ran only on `/global-fellowship` and `/startup-challenge`. The classes are in `styles/challenge.css`. The simplest source is `src/components/layout/SiteNav.jsx` on `archive/global-fellowship-2026-12`. Other pages use the non-ivy header, which is what `main` has now.
6. In `src/app/sitemap.js`, the page was already omitted on purpose. No route needs to be added for the old behavior. The comment on that branch explains the omission.
7. In `backend/Code.gs`, put the fellowship handlers back. If newsletter, contact, and investor handling have not changed, replace the live file with `backend/Code.gs` from this folder. If they have changed, copy the fellowship functions out of the archived file instead of replacing the whole script: `handleStartupChallenge`, `handleStartupChallengeLead`, `handleStartupChallengeSession`, `ensureTrailingHeaders`, `isEmailAddress`, `oneLine`, and the block from `DEFAULT_SESSIONS` through `applicationCopy`. Restore the three `formType` branches in `doPost`, and the three calls in `test_verifySetup`. Redeploy the Apps Script web app. The website and the deployed script are separate. Removing the handlers from this repo does not change a script that was already deployed.
8. `src/data/speakers.js` still has Howard Morgan’s `featuredRole`. The page read that field. Leave it.
9. Run `npm run lint` and `npm run build`. Open `/global-fellowship` and `/startup-challenge` and confirm both render the program, in English, Simplified Chinese, and Traditional Chinese.

## Left on the live site on purpose

These are shared. They were not moved.

- `/home/hero-ngen-new-group.jpg` and `/about/events/conferences.jpg`. The page used both. The home page and the about page still use them.
- Speaker records in `src/data/speakers.js`, including `featuredRole`.
- `.ivy-range` in `src/app/globals.css`. The homepage range uses it. The name is the Ivy League range, not this page’s header.
- `site.shortLinks.zoom` and the `/zoom` redirect.
- Newsletter, contact, and investor handlers in `backend/Code.gs`.
- The Wharton press URL in `src/content/startups.js` and `src/data/startups.json`. It is a news story about Cloak and the Venture Lab Startup Challenge, not this page.
- `docs/superpowers/specs/2026-10-06-ngen-redesign-design.md`. It is the October 2026 design spec. It names `/startup-challenge` as a planned route.
