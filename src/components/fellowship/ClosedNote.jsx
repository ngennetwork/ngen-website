import Image from "next/image";
import PageLink from "@/components/ui/PageLink";
import UniversityLogo from "@/components/brand/UniversityLogo";
import FellowshipLangSwitcher from "@/components/fellowship/FellowshipLangSwitcher";
import InterestForm from "@/components/fellowship/InterestForm";
import { fellowshipClosed, site } from "@/content/site";
import { universities } from "@/data/universities";

const SECTION = "wrap py-[4.25rem] lg:py-[clamp(3.5rem,7vw,5.5rem)]";
const ivySchools = universities.filter((school) => school.ivy);
const HERO = "/home/hero-ngen-new-group.jpg";

const PHOTOS = [
  {
    key: "keynote",
    src: "/startup-challenge/keynote-geoff-ralston.jpg",
    alt: "Geoff Ralston, former President of Y Combinator, in a keynote conversation, with his portrait on the screen",
  },
  {
    key: "workshop",
    src: "/startup-challenge/spacetech-workshop.jpg",
    alt: "Three students with NGEN badges looking at a laptop during a workshop at the NGEN Spacetech Conference",
  },
  {
    key: "pitch",
    src: "/startup-challenge/student-pitch.jpg",
    alt: "A student founder pitching at the NGEN Trailblazers Conference, with his slides on the screen behind him",
  },
  {
    key: "group",
    src: "/startup-challenge/hero-group.jpg",
    alt: "Students standing together in front of a screen with the NGEN name at NGEN’s Lab-to-Startup Conference",
  },
];

const SWITCHER = [
  { id: "en", label: "EN", hrefLang: "en" },
  { id: "zh-Hant", label: "繁體", hrefLang: "zh-Hant" },
  { id: "zh-Hans", label: "简体", hrefLang: "zh-Hans" },
];

function languageHref(path, id, source) {
  const params = new URLSearchParams();
  if (source && source !== "direct") params.set("src", source);
  if (id !== "en") params.set("lang", id);
  const query = params.toString();
  return query ? `${path}?${query}` : path;
}

function splitLead(body) {
  const cjk = body.indexOf("。");
  const en = body.indexOf(". ");
  if (cjk !== -1 && (en === -1 || cjk < en)) {
    return [body.slice(0, cjk + 1), body.slice(cjk + 1).trim()];
  }
  if (en !== -1) return [body.slice(0, en + 1), body.slice(en + 2)];
  return [body, ""];
}

/**
 * The closed note, set in the original Fellowship page: forest hero,
 * cream ground, and the same card for the form.
 */
export default function ClosedNote({ path, lang, source }) {
  const copy = fellowshipClosed[lang];
  const privacy = copy.privacy.split(site.email);
  const [lead, rest] = splitLead(copy.body);
  const switcher = SWITCHER.map((option) => ({
    ...option,
    href: languageHref(path, option.id, source),
  }));

  return (
    <div lang={lang} className="challenge-pages challenge-i18n relative max-nav:pt-[calc(3.5rem+env(safe-area-inset-top))]">
      <div className="max-nav:sticky max-nav:top-[calc(3.5rem+env(safe-area-inset-top))] max-nav:z-40">
        <FellowshipLangSwitcher lang={lang} label={copy.switcherLabel} options={switcher} />
      </div>

      <header className="bg-[#1c3a2a] text-[#fbfaf7] lg:grid lg:min-h-[44rem] lg:grid-cols-[minmax(0,45%)_minmax(0,55%)] lg:pt-28">
        <div className="relative h-60 max-md:aspect-[6000/2180] max-md:h-auto lg:col-start-2 lg:row-start-1 lg:h-full lg:min-h-[36rem]">
          <div className="absolute inset-0 overflow-hidden lg:top-[var(--gutter)] lg:right-[var(--gutter)] lg:bottom-[var(--gutter)] lg:rounded-2xl lg:shadow-[0_24px_48px_-28px_rgb(0_0_0/0.55)] lg:ring-1 lg:ring-[#fbfaf7]/30">
            <Image
              src={HERO}
              alt="A large group of students at an NGEN gathering"
              fill
              sizes="100vw"
              priority
              className="object-cover md:hidden"
              style={{ objectPosition: "50% 63.74%" }}
            />
            <Image
              src={HERO}
              alt="A large group of students at an NGEN gathering"
              fill
              sizes="100vw"
              priority
              className="hidden origin-bottom scale-[1.32] object-cover md:block lg:hidden"
              style={{ objectPosition: "center bottom" }}
            />
            <Image
              src={HERO}
              alt="A large group of students at an NGEN gathering"
              fill
              sizes="80vw"
              priority
              className="hidden origin-bottom scale-[1.41] object-cover lg:block"
              style={{ objectPosition: "center bottom" }}
            />
          </div>
        </div>
        <div className="flex flex-col justify-center py-10 pr-[max(var(--gutter),env(safe-area-inset-right))] pl-wrap max-md:py-5 lg:col-start-1 lg:row-start-1 lg:py-20 lg:pr-16">
          <div className="flex max-w-[34rem] flex-col gap-6 max-md:gap-3.5 lg:gap-8">
            <div className="flex flex-col gap-4 max-md:gap-2.5 lg:gap-5">
              <h1 id="fellowship-closed-title" className="font-display text-[clamp(2.75rem,1.5rem+2.2vw,4.4rem)] leading-[1.02] max-md:text-[2.375rem] max-md:leading-[1.05]">
                {copy.headline}
              </h1>
              <div aria-hidden="true" className="h-px w-10 bg-[#fbfaf7]/40" />
            </div>
            <div className="flex flex-col gap-4">
              <p className="max-w-[34ch] text-lead leading-relaxed text-[#fbfaf7]/92 max-md:max-w-none max-md:text-base max-md:leading-snug">{lead}</p>
              {rest ? <p className="max-w-[38ch] text-base leading-relaxed text-[#fbfaf7]/72 max-md:max-w-none">{rest}</p> : null}
            </div>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <a href="#interest" className="btn btn-on-dark whitespace-normal text-center">
                {copy.joinList}
              </a>
              <PageLink href="/" className="btn btn-ghost whitespace-normal text-center text-[#fbfaf7]">
                {copy.home}
              </PageLink>
            </div>
          </div>
        </div>
      </header>

      <section aria-labelledby="schools-label" className="school-band border-y border-ink/10 bg-snow">
        <div className="wrap py-8 lg:py-10">
          <p id="schools-label" className="text-center text-small text-slate">
            {copy.schoolsLabel}
          </p>
          <ul className="mt-4 grid grid-cols-4 items-center justify-items-center gap-x-2 gap-y-4 [--logo-scale:0.48] sm:gap-x-4 sm:[--logo-scale:0.7] lg:flex lg:flex-wrap lg:justify-center lg:gap-x-8 lg:[--logo-scale:0.84]">
            {ivySchools.map((school) => (
              <li key={school.name} className="flex h-10 items-center justify-center sm:h-11">
                <UniversityLogo university={school} />
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-4 max-w-[36rem] text-center text-small leading-relaxed text-slate">{copy.schoolsNote}</p>
        </div>
      </section>

      <section id="interest" aria-labelledby="interest-title" className="scroll-mt-28 bg-snow nav:scroll-mt-36">
        <div className={SECTION}>
          <div className="mx-auto max-w-[40rem]">
            <h2 id="interest-title" className="font-display text-h2">
              {copy.formTitle}
            </h2>
            <p className="mt-3 text-lead text-slate">{copy.prompt}</p>
            <div className="mt-8 rounded-xl bg-[#1c3a2a] p-6 text-[#fbfaf7] shadow-[0_24px_50px_-32px_rgb(21_24_21/0.45)] lg:p-8">
              <InterestForm copy={copy} lang={lang} page={path} source={source} />
            </div>
            <p className="mt-6 text-small leading-relaxed text-slate">
              {privacy[0]}
              <a href={`mailto:${site.email}`} className="link">
                {site.email}
              </a>
              {privacy[1]}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="gallery-title" className="bg-fog">
        <div className={SECTION}>
          <h2 id="gallery-title" className="font-display text-h2">
            {copy.galleryTitle}
          </h2>
          <p className="mt-3 max-w-[36rem] text-lead text-slate">{copy.galleryIntro}</p>
          <ul className="mt-8 grid gap-8 md:grid-cols-2 md:gap-x-8 md:gap-y-10">
            {PHOTOS.map((photo) => (
              <li key={photo.src}>
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-3 text-small leading-relaxed text-slate">{copy.captions[photo.key]}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
