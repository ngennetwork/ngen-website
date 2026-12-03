import { pages } from "@/content/site";
import PageHero from "@/components/layout/PageHero";
import PageLink from "@/components/ui/PageLink";

const { notFound: copy } = pages;

export const metadata = {
  title: copy.title,
  description: copy.body,
  robots: { index: false, follow: false },
};

/**
 * Unmatched URLs. The root layout supplies the header and footer, and this
 * hero uses the same navy ground as every other page, so the on-navy mark
 * in the header stays visible. The default Next.js 404 paints the body
 * white, which leaves only the mark's orange nodes showing.
 */
export default function NotFound() {
  return (
    <PageHero
      id="not-found-title"
      title={copy.title}
      intro={copy.body}
      action={
        <div className="flex flex-wrap items-center gap-3">
          <PageLink href={copy.home.href} className="btn btn-ink">
            {copy.home.label}
          </PageLink>
          <PageLink href={copy.events.href} className="btn btn-ghost">
            {copy.events.label}
          </PageLink>
        </div>
      }
    />
  );
}
