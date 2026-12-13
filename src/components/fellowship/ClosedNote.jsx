import PageLink from "@/components/ui/PageLink";
import InterestForm from "@/components/fellowship/InterestForm";
import { fellowshipClosed, site } from "@/content/site";

const CJK = {
  "zh-Hans": '"PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif',
  "zh-Hant": '"PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif',
};

function languageHref(path, id, source) {
  const params = new URLSearchParams();
  if (source && source !== "direct") params.set("src", source);
  if (id !== "en") params.set("lang", id);
  const query = params.toString();
  return query ? `${path}?${query}` : path;
}

/**
 * A short closed-program note. The header and footer come from the root
 * layout. This block is only the message, centered on the navy page.
 */
export default function ClosedNote({ path, lang, source }) {
  const copy = fellowshipClosed[lang];
  const privacy = copy.privacy.split(site.email);

  return (
    <section
      lang={lang}
      aria-labelledby="fellowship-closed-title"
      className="mx-auto flex w-full max-w-[40rem] flex-col items-center px-6 pt-32 pb-20 text-center"
      style={CJK[lang] ? { fontFamily: CJK[lang] } : undefined}
    >
      <nav aria-label={copy.switcherLabel} className="mb-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-small">
        {fellowshipClosed.languages.map((language) => {
          const selected = language.id === lang;
          return (
            <PageLink
              key={language.id}
              href={languageHref(path, language.id, source)}
              hrefLang={language.hrefLang}
              aria-current={selected ? "true" : undefined}
              className={selected ? "text-on-dark" : "text-mist hover:text-on-dark"}
            >
              {language.label}
            </PageLink>
          );
        })}
      </nav>
      <h1 id="fellowship-closed-title" className="max-w-[18ch] font-display text-h2 text-on-dark">
        {copy.headline}
      </h1>
      <p className="mt-5 max-w-[38ch] text-lead text-on-dark/75">{copy.body}</p>
      <p className="mt-8 max-w-[38ch] text-lead text-on-dark">{copy.prompt}</p>
      <InterestForm copy={copy} lang={lang} page={path} source={source} />
      <p className="mt-6 max-w-[42ch] text-small text-on-dark/70">
        {privacy[0]}
        <a href={`mailto:${site.email}`} className="link">
          {site.email}
        </a>
        {privacy[1]}
      </p>
      <PageLink href="/" className="btn btn-ghost mt-8">
        {copy.home}
      </PageLink>
    </section>
  );
}
