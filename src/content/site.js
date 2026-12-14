/**
 * Site copy: the single source of truth for words.
 * ======================================================================
 * Every headline, label and line of copy on the site lives here, so a
 * wording change is one edit. Program and startup records live next door
 * (programs.js, startups.js); people and logos in src/data.
 *
 * Facts: figures come from NGEN's own bio (October 2026). Don't add a
 * figure without a source, and don't repeat one across sections of a page.
 */

/** The flagship NGEN presents. Its own site carries the details. */
export const conference = {
  name: "Ivy League Entrepreneurship Conference",
  // Noon keeps the date right in any time zone; the start time is TBD.
  startsAt: "2027-04-18T12:00:00-04:00",
  dateLabel: "April 18, 2027",
  city: "New York City",
  format: "Invite-only",
  // The conference's fixed motto, verbatim.
  motto: "Connecting world-class student entrepreneurs with today’s most influential leaders.",
  // The conference site's custom domain.
  url: "https://ivyleagueconference.org",
  // The conference's official wordmark (set in white on the site).
  wordmark: { src: "/logos/conference/ilec-wordmark.png", width: 2000, height: 548 },
};

export const site = {
  name: "NGEN",
  fullName: "NextGen Entrepreneurship Network",
  tagline: "The Ivy League entrepreneurship network",
  mission: "Connecting the next generation of founders across the Ivy League.",
  // The core positioning (October 2026).
  description:
    "NGEN brings together the brightest student innovators and founders across universities and gives them new connections and opportunities. It’s the center of gravity for student innovation.",
  email: "info@ngennetwork.org",
  ein: "93-2106846",
  // Mailing address. Footer, contact, the phone menu, and JSON-LD read this.
  address: {
    street: "169 Madison Ave STE 30444",
    city: "New York",
    region: "NY",
    postalCode: "10016",
    country: "US",
  },

  links: {
    luma: "https://luma.com/ngen",
    lumaEmbed: "https://luma.com/embed/calendar/cal-WtngTovCXlKVWHM/events?lt=light",
    linkedin: "https://www.linkedin.com/company/ngen-network/",
    instagram: "https://www.instagram.com/ngennetwork/",
    donateZeffy: "https://www.zeffy.com/en-US/donation-form/donate-to-empower-entrepreneurs",
    donateEmbed: "https://www.zeffy.com/embed/donation-form/donate-to-empower-entrepreneurs",
    giftZeffy: "https://www.zeffy.com/en-US/donation-form/power-the-intercollegiate-founder-ecosystem",
  },

  // Branded short links. next.config redirects these with a temporary 307.
  shortLinks: {
    zoom: "https://us06web.zoom.us/j/7659999275?pwd=1XrmP1IG5Qp5qdK00jP94Htl38csvO.1",
  },

  labels: {
    skipToContent: "Skip to content",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    newTab: "(opens in a new tab)",
    daysAway: (days) => (days === 1 ? "Tomorrow" : days === 0 ? "Today" : `In ${days} days`),
  },

  nav: {
    links: [
      { label: "Programs", href: "/programs" },
      { label: "Events", href: "/events" },
      { label: "Capital", href: "/capital-network/founders", match: "/capital-network" },
      { label: "Impact", href: "/impact" },
      { label: "About", href: "/about" },
    ],
    cta: { label: "Upcoming events", href: "/events" },
  },

  /** Figures from NGEN's bio. Each appears once per page at most. */
  figures: {
    // $30M+ and $1M+ confirmed by Jackson (November 2026), replacing $25M+ and $500K+.
    // Every page reads this one value.
    raised: { value: "$30M+", label: "raised by NGEN founders" },
    reach: { value: "20,000", label: "students reached across the network" },
    universities: { value: "15", label: "universities across the\u00a0network" },
    partners: { value: "$1M+", label: "deployed into student founders and startups through NGEN" },
    events: { value: "20+", label: "conferences, treks, and pitch competitions in three years" },
  },

  footer: {
    columns: { pages: "Pages", involved: "Get involved", follow: "Follow" },
    involved: [
      { label: "Partner with us", href: "/partner" },
      { label: "Donate", href: "/donate" },
      { label: "Contact", href: "/contact" },
    ],
    follow: [
      { label: "Luma", href: "https://luma.com/ngen" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/ngen-network/" },
      { label: "Instagram", href: "https://www.instagram.com/ngennetwork/" },
    ],
    legal:
      "NextGen Entrepreneurship Network (operating as NGEN) is a registered 501(c)(3) tax-exempt organization (EIN: 93-2106846). Contributions are tax-deductible to the extent allowed by law.",
    copyright: "NextGen Entrepreneurship Network",
  },
};

// The raised figure as prose uses it ("more than $30M"), from the one source above.
const RAISED = site.figures.raised.value.replace("+", "");

/* ---------------------------------------------------------------------------
   Home
   ------------------------------------------------------------------------ */

export const home = {
  hero: {
    kicker: "The Ivy League entrepreneurship network",
    title: "Where students meet, build, and raise capital.",
    // The positioning's first sentence; its second is the next section's headline.
    intro:
      "NGEN brings together the brightest student innovators and founders across universities and gives them new connections and opportunities.",
    primary: { label: "Upcoming events", href: "/events" },
    secondary: { label: "Partner with us", href: "/partner" },
  },

  mission: {
    title: "The center of gravity for student\u00a0innovation.",
    body: "NGEN builds the spaces where students meet in person, find co-founders, and test ideas, long before they call themselves founders.",
    line: "Our mission: connecting the next generation of founders across the Ivy League.",
    cta: { label: "Our story", href: "/about" },
  },

  programs: {
    title: "From first idea to funded\u00a0startup.",
    more: { label: "All programs", href: "/programs" },
    // TODO(photo): generic stand-in for the Capital Network; replace with a
    // photo of a founder meeting investors.
    capitalPhoto: {
      src: "/about/events/workshops.jpg",
      alt: "Student founders talking in a small group at an NGEN event",
    },
  },

  // The founding, as a story. Facts from the founders' letter (About); the
  // numbers that came after belong to the timeline, so they aren't repeated here.
  story: {
    title: "How NGEN began",
    lead: "It started in a group chat for student entrepreneurship leaders across top\u00a0universities.",
    founders: [
      { name: "Harsha", led: "Wharton Undergraduate Entrepreneurship Club,\u00a0Penn" },
      { name: "Jackson", led: "Princeton Entrepreneurship\u00a0Club" },
      { name: "Will", led: "Brown Entrepreneurship\u00a0Program" },
    ],
    body: [
      "Each ran a campus ecosystem, and each kept seeing the same gap: students everywhere were building, but school lines kept them apart, with no way to meet peers with complementary skills on other campuses.",
      "So they hosted a trial run in New\u00a0York: a first conference, to see whether student founders would actually build across campus lines. Students came from across the Ivy+, and the momentum in that room made the next step\u00a0clear.",
    ],
    signature: "Harsha, Jackson & Will",
    caption: "NGEN’s first conference, in New\u00a0York.",
    more: { label: "Read the founders’ letter", href: "/about" },
  },

  // What came after the founding, one milestone per step.
  // TODO(confirm): the 501(c)(3) year. 2023 is the founding year on the
  // conference site's team page; confirm it's also the incorporation year.
  timeline: {
    title: "From a trial run to a bigger\u00a0stage.",
    steps: [
      {
        label: "The trial run",
        title: "100+ students at the first\u00a0conference",
        body: "Founders from Ivy+ universities, in one room in New\u00a0York.",
        // TODO(photo): replace with a first-conference photo without the old Trailblazers banner.
        photo: { src: "/about/events/Copy of DSC06488.jpg", alt: "A panel on stage at NGEN’s first conference in New York", position: "50% 55%" },
      },
      {
        label: "2023",
        title: "A 501(c)(3) nonprofit",
        body: "NGEN incorporated so the programs would outlast any one\u00a0class.",
        // TODO(photo): stand-in (also the About header); replace with a photo of the team.
        photo: { src: "/about/events/A78A2335.JPG", alt: "A speaker on stage in front of NGEN’s slide: building the Ivy+ intercollegiate entrepreneurship ecosystem", position: "50% 38%" },
      },
      {
        label: "Three years",
        title: `${site.figures.events.value} conferences, treks, and pitch\u00a0competitions`,
        body: "The network grew event by event, from Lab-2-Startup to Founder\u00a0Treks.",
        // TODO(photo): stand-in (also the Programs header); replace with a recent event photo.
        photo: { src: "/about/events/Copy of DSC06558.jpg", alt: "A founder and investor panel on stage at an NGEN event", position: "50% 45%" },
      },
      {
        label: "April 2027",
        title: "The Ivy League Entrepreneurship\u00a0Conference",
        body: "NGEN’s flagship, invite-only, in New\u00a0York\u00a0City on April\u00a018,\u00a02027.",
        // No photo of it exists yet, so it shows the conference's own wordmark.
        // TODO(photo): swap for a photo once the conference has one.
        mark: conference.wordmark,
      },
    ],
  },

  startups: {
    title: "What NGEN founders went on to\u00a0raise.",
    more: { label: "The full record", href: "/impact" },
  },

  speakers: {
    title: "Past speakers",
    subtitle: "At NGEN’s flagship conference in New\u00a0York",
    more: { label: "All speakers", href: "/programs/conferences#speakers" },
    previous: "Previous speakers",
    next: "More speakers",
  },

  // From the conference site's sponsors page, Juan's own wording.
  partners: {
    title: "Meet the next generation of founders before anyone else\u00a0does.",
    intro: "Put your brand in front of Ivy League student founders and the investors and operators who show up for them.",
    more: { label: "Partner with us", href: "/partner" },
  },

  calendar: {
    title: "Upcoming events",
    body: "Every NGEN event is on the calendar. Follow it on Luma to hear about new ones, no account needed.",
    follow: "Follow the calendar on Luma",
    card: {
      kicker: "Admit one",
      dateLabel: "Date",
      cityLabel: "Location",
      cta: "The conference site",
    },
  },

  closing: {
    title: "Come to an\u00a0event.",
    body: "NGEN programs are for student founders and builders at partner universities. The next one is on the calendar.",
    primary: { label: "Upcoming events", href: "/events" },
    secondary: { label: "Partner with us", href: "/partner" },
    backers: "Partners, investors, and donors make NGEN’s programs possible. Write\u00a0to",
    caption: "Student founders at an NGEN event in New\u00a0York.",
  },
};

/* ---------------------------------------------------------------------------
   Inner pages
   ------------------------------------------------------------------------ */

export const pages = {
  programs: {
    title: "Conferences, treks, and pitch competitions.",
    intro:
      "NGEN’s programs connect student founders with each other and with the operators and investors who back them, from a first idea to a funded startup.",
    action: { label: "Upcoming events", href: "/events" },
    caption: "A panel at an NGEN conference.",
    listTitle: "Programs",
    // TODO(copy): confirm SpaceTech's line. Lab-2-Startup's application also
    // points at space.ngennetwork.org; confirm whether SpaceTech is its own
    // program or this cycle of Lab-2-Startup.
    spaceTech: {
      kicker: "New program",
      name: "SpaceTech",
      body: "NGEN’s program for student founders and researchers building in space, and the investors backing the new space\u00a0economy.",
      cta: { label: "Learn more", href: "https://space.ngennetwork.org" },
    },
    capitalTitle: "For founders who are raising",
    applyNote: "Applications open by cycle. Dates are announced on the calendar.",
    more: "About this program",
  },

  program: {
    audienceLabel: "Who it’s for",
    applyLabel: "How to apply",
    applyNote: "Applications open by cycle; new dates go on the calendar first.",
    calendar: { label: "See the calendar", href: "/events" },
    speakersTitle: "Past speakers",
    speakersSubtitle: "At NGEN’s flagship conference in New\u00a0York",
    filmTitle: "On film",
    otherTitle: "Other programs",
    back: { label: "All programs", href: "/programs" },
  },

  events: {
    title: "Come to the next one.",
    intro:
      "Every NGEN event is on the calendar below. Register on Luma, or leave your email to hear when applications open.",
    caption: "Student founders at an NGEN event.",
    calendarTitle: "Calendar",
    calendarCta: "See the calendar",
    calendarNote: "Follow the calendar on Luma",
    applyTitle: "Where to apply",
    applyIntro: "Each program applies through its own portal.",
    alertsTitle: "Hear when applications open",
    alertsBody: "One email when a cycle opens. Nothing else.",
    faqTitle: "How it works",
  },

  capitalFounders: {
    title: "Capital and connections for student\u00a0founders.",
    intro:
      "Get hand-curated warm intros to angels, operators, and early capital, from $5K micro-checks and grants to $500K+ rounds. Every submission stays confidential.",
    switchLabel: "For investors",
    switchHref: "/capital-network/investors",
    tiersTitle: "What we match",
    tiers: [
      {
        name: "Micro-grants and prototype",
        range: "Under $10K",
        body: "Grants, hackathons, first prototype capital, and campus grant matching. Mostly non-dilutive.",
      },
      {
        name: "Early pre-seed",
        range: "$10K to $50K",
        body: "First angel SAFEs or convertible notes to build your MVP.",
      },
      {
        name: "Seed and beyond",
        range: "$50K to $500K+",
        body: "Priced rounds and lead investor matching for scaling startups.",
      },
    ],
    formTitle: "Submit your startup",
  },

  capitalInvestors: {
    title: "Meet vetted student founders, matched to your\u00a0thesis.",
    intro:
      "The NGEN Capital Network connects accredited angels and VCs with hand-curated student founders across top university ecosystems.",
    switchLabel: "For founders",
    switchHref: "/capital-network/founders",
    howTitle: "How deal flow works",
    howNote:
      "No public pitch database and no cold blasts. The team reviews every submission and sends you curated roundups matched to your check size and sector.",
    steps: [
      { title: "Vetting", body: "Founders submit pitch materials for review by the NGEN team." },
      { title: "Matching", body: "Curated deals are paired with your check size and sector." },
      { title: "Double opt-in intro", body: "A warm email intro, only when both sides confirm interest." },
    ],
    formTitle: "Request deal flow access",
    formIntro: "Join the angels, VC partners, and alumni operators supporting student founders.",
    giveTitle: "Support the network\u00a0itself",
    giveBody:
      "NGEN is a 501(c)(3). A tax-deductible gift funds the programs these founders come through.",
    giveCta: "Make a tax-deductible gift",
  },

  // The homepage carries the headline figures; Impact goes underneath them.
  impact: {
    title: "The record, three years in.",
    intro:
      "The startups on the record, the schools their founders come from, and the firms behind the people who spoke and backed\u00a0them.",
    action: "See every startup",
    startupsLabel: "startups on the record",
    startupsTitle: "Founders who came\u00a0through",
    startupsIntro: "Public raises, largest first. Where no public amount exists, the card names the backer, with the press that covered the company or, before there is any, the company’s own\u00a0site.",
    universitiesTitle: "Where founders come\u00a0from",
    universitiesIntro: "Student founders across the network come from these\u00a0schools.",
  },

  about: {
    title: "We kept seeing the same gap.",
    intro: "Connecting the next generation of founders across Ivy+ universities.",
    // The header shows NGEN's own slide; the only founders photo carries the
    // old Trailblazers banner, so it stays off the site until a new one exists.
    caption: "NGEN on stage: building the Ivy+ intercollegiate entrepreneurship ecosystem.",
    // Juan's conference description (October 2026), with the site's one raised
    // figure (site.figures.raised; the old bio's $20M is outdated) and grammar fixed.
    conferenceTitle: "The conference",
    conference: [
      "NGEN, the Ivy League entrepreneurship network, presents the inaugural Ivy League Entrepreneurship Conference. The mission is clear: an invite-only conference that connects world-class student entrepreneurs face to face with today’s most influential leaders.",
      `What began as an intimate New York gathering has been reborn on a larger stage to expand its impact. Its alumni have gone on to earn backing from Y Combinator, a16z, and Techstars, raise over ${RAISED}, and lead their startups to acquisition.`,
      "Past speakers include Geoff Ralston (President Emeritus, Y Combinator), Tom Gardner (Co-Founder & CEO, The Motley Fool), and Seema Hingorani (Founder, Girls Who Invest).",
    ],
    letterTitle: "The founders’ letter",
    letter: [
      "NGEN’s story began with the three of us meeting in a group chat for student entrepreneurship leaders across top universities. As we led our respective campus ecosystems, with Will leading the Brown Medical Entrepreneurship Society and the Brown Entrepreneurship Program, Harsha leading the Wharton Undergraduate Entrepreneurship Club at UPenn, and Jackson leading the Princeton Entrepreneurship Club, we kept seeing the same gap. Ambitious students were building incredible things, but our communities were isolated by school boundaries, leaving innovative students with no real way to meet peers with complementary skills or shared interests across campuses.",
      "We decided to host a trial run: our first conference, in NYC. We wanted to test if student founders actually cared about collaborating across campus lines. Over 100 students from Ivy+ universities attended, and the momentum in that room made our next step clear.",
      "We incorporated NGEN as a 501(c)(3) nonprofit to create the cross-university ecosystem we wished had existed when we started. A core goal for us is long-term sustainability, ensuring these intercollegiate programs and events endure as permanent infrastructure rather than one-off gatherings or spotty collaborations.",
      "Our focus goes beyond supporting existing student startups. We build spaces for entrepreneurial students to meet through in-person programming, test out new projects, find co-founders, and experiment with ideas well before they even consider themselves a founder. From these gatherings, an entire ecosystem of ongoing support and resources has naturally grown, connecting builders through flagship conferences, investor office visits, pitch competitions, and skillbuilding workshops. We hope you’ll join us and find your place in the NGEN community!",
    ],
    signoff: "Warmly,",
    signature: "Harsha, Jackson & Will",
    roomCaption: "Students at NGEN’s first conference in New\u00a0York.",
  },

  team: {
    title: "The people behind\u00a0NGEN.",
    intro: "Students and alumni across campuses who run NGEN’s conferences, Founder Treks, and pitch\u00a0competitions.",
    caption: "On stage at NGEN’s first conference.",
    leadershipTitle: "Leadership",
  },

  partner: {
    title: "Put your organization in\u00a0front of the next generation of\u00a0founders.",
    intro:
      "NGEN works with corporations, foundations, family offices, and tech platforms to power student founders across top university ecosystems.",
    caption: "A fireside chat at an NGEN event.",
    // The conference site's diagram and its three groups, in Juan's words.
    roomTitle: "Talk to the next great founder before they’re too big to\u00a0reach.",
    roomNote: "At the Ivy League Entrepreneurship Conference, three groups meet in one room.",
    roomCenter: "Face to face",
    room: [
      {
        name: "Student founders",
        body: "World-class student entrepreneurs from across the Ivy League, by invitation only.",
        points: ["Face time with the investors and operators they want to learn from", "Join alumni backed by Y\u00a0Combinator, a16z, and Techstars"],
      },
      {
        name: "Influential leaders",
        body: "Investors, founders, and operators, from the President Emeritus of Y\u00a0Combinator down.",
        points: ["Meet the next generation of founders before they’re too big to reach", "A small, curated room instead of a crowded expo"],
      },
      {
        name: "Sponsors",
        body: "Firms that want to back the next generation early.",
        points: ["Your brand in the room with Ivy League founders", `Founders who came through have raised more than\u00a0${RAISED}`],
      },
    ],
    waysTitle: "Ways to partner",
    waysNote: "Each one opens an email to the team.",
    ways: [
      {
        title: "Conference partner",
        body: "Presence across the flagship event, the Ivy League Entrepreneurship Conference in New\u00a0York\u00a0City.",
      },
      {
        title: "Pitch competition",
        body: "Back the prize and meet the finalists.",
      },
      {
        title: "Foundations and family offices",
        body: "Grant funding for intercollegiate conferences, pitch prize pools, and diversity initiatives.",
      },
      {
        title: "Corporations and tech\u00a0platforms",
        body: "API credits, cloud infrastructure, masterclasses, and campus recruiting access.",
      },
      {
        title: "Venues and hospitality",
        body: "Hosting founder treks, regional summits, and investor dinners.",
      },
    ],
    supportersTitle: "Past supporters",
    supportersNote: "Companies that have supported NGEN events.",
    firmsLabel: "Past speakers and alumni backers from",
    ctaTitle: "Start a conversation",
    ctaBody: "Tell us what you’re looking for, and we’ll put together a partnership that fits.",
  },

  donate: {
    title: "Give students what they need to build.",
    intro:
      "NGEN is a 501(c)(3) nonprofit. Every gift goes directly toward the resources, mentorship, and community student founders need.",
    whereTitle: "Where your gift goes",
    where: [
      {
        title: "Travel grants",
        body: "Stipends that make the Ivy League Entrepreneurship Conference reachable for founders who couldn’t otherwise attend.",
      },
      {
        title: "Mentorship and\u00a0programming",
        body: "Connecting student founders with the operators and investors who have done it before.",
      },
      {
        title: "The network itself",
        body: "The day-to-day work that keeps conferences, treks, and pitch competitions running.",
      },
    ],
    formTitle: "Make a gift",
    formFallback: "Trouble with the form? Open it on Zeffy",
  },

  contact: {
    title: "Write to the team.",
    intro: "Questions about a program, a partnership, the Capital Network, or press all reach the NGEN team.",
    emailCta: "Write an email",
    draft: { label: "New message", to: "To", subject: "Subject", body: "Hello, I’m writing about" },
    topicsTitle: "Or pick a topic, and it reaches the right person",
    topics: [
      { title: "Programs and events", body: "Applying, attending, and the calendar.", subject: "NGEN: programs and events" },
      { title: "Capital Network", body: "Founders raising, and investors.", subject: "NGEN: Capital Network" },
      { title: "Partnerships", body: "Sponsoring, hosting, and supporting.", subject: "NGEN: partnership" },
      { title: "Press", body: "Media and interview requests.", subject: "NGEN: press" },
    ],
  },

  notFound: {
    title: "Page not found",
    body: "We couldn’t find that page. It may have moved, been renamed, or never existed.",
    home: { label: "Back to home", href: "/" },
    events: { label: "See events", href: "/events" },
  },
};

/**
 * The Global Fellowship is closed. One note, in the three languages the
 * program used. /global-fellowship is the only page. /startup-challenge,
 * the flyer QR code, redirects here with src=flyer.
 */
export const fellowshipClosed = {
  title: "Global Fellowship",
  canonical: "/global-fellowship",
  languages: [
    { id: "en", label: "English", hrefLang: "en" },
    { id: "zh-Hant", label: "繁體", hrefLang: "zh-Hant" },
    { id: "zh-Hans", label: "简体", hrefLang: "zh-Hans" },
  ],
  en: {
    switcherLabel: "Language",
    headline: "The NGEN Global Fellowship's inaugural cohort is full.",
    body: "Thank you for your interest. We aren't accepting new applications or consultations right now.",
    prompt: "Leave your details, and we'll reach out first if we offer the Fellowship again.",
    formTitle: "Stay in touch",
    joinList: "Join the interest list",
    schoolsLabel: "Founded and run by students and alumni of",
    schoolsNote: "Where our mentors study. NGEN is an independent nonprofit and is not part of these universities.",
    galleryTitle: "Past NGEN events",
    galleryIntro: "Conferences and workshops.",
    grades: [
      { value: "Grade 9", label: "Grade 9" },
      { value: "Grade 10", label: "Grade 10" },
      { value: "Grade 11", label: "Grade 11" },
      { value: "Grade 12", label: "Grade 12" },
      { value: "Other", label: "Other" },
    ],
    captions: {
      keynote: "Keynote with Geoff Ralston, former President of Y Combinator",
      workshop: "Workshop at the NGEN Spacetech Conference",
      pitch: "A student founder pitches at the NGEN Trailblazers Conference",
      group: "Students at NGEN’s Lab-to-Startup Conference",
    },
    parentName: "Parent name",
    parentEmail: "Parent email",
    grade: "Child's grade",
    school: "Child's school",
    message: "Message",
    optional: "optional",
    submit: "Send",
    sending: "Sending…",
    thanks: "Thank you. We have your note, and we'll reach out first if we offer the Fellowship again.",
    unavailable: "We couldn't save that just now. Email info@ngennetwork.org and we'll keep your note.",
    errors: {
      parentName: "Enter the parent's name.",
      parentEmail: "Enter a valid email address.",
      grade: "Enter the child's grade.",
      school: "That school name is too long.",
      message: "That message is too long.",
    },
    privacy: "We'll only use your details to contact you about NGEN programs. To have them removed, email info@ngennetwork.org.",
    home: "Visit the NGEN homepage",
  },
  "zh-Hans": {
    switcherLabel: "语言",
    headline: "NGEN 创业实战营的首期名额已满。",
    body: "感谢您的关注。我们目前不接受新的申请和咨询。",
    prompt: "留下您的联系方式。如果再次开设创业实战营，我们会优先联系您。",
    formTitle: "保持联系",
    joinList: "加入意向名单",
    schoolsLabel: "由以下大学的学生与校友创立及运营",
    schoolsNote: "导师就读的大学。NGEN 是独立的非营利组织，与这些大学并无隶属关系。",
    galleryTitle: "NGEN 过往活动",
    galleryIntro: "会议和工作坊。",
    grades: [
      { value: "Grade 9", label: "九年级" },
      { value: "Grade 10", label: "十年级" },
      { value: "Grade 11", label: "十一年级" },
      { value: "Grade 12", label: "十二年级" },
      { value: "Other", label: "其他" },
    ],
    captions: {
      keynote: "主题演讲：Y Combinator 前总裁 Geoff Ralston",
      workshop: "NGEN 太空科技会议工作坊",
      pitch: "学生创业者在 NGEN Trailblazers 会议上路演",
      group: "学生在 NGEN 实验室到创业大会上合影",
    },
    parentName: "家长姓名",
    parentEmail: "家长邮箱",
    grade: "孩子的年级",
    school: "孩子的学校",
    message: "留言",
    optional: "选填",
    submit: "发送",
    sending: "正在发送…",
    thanks: "谢谢。我们已记下您的信息。如果再次开设创业实战营，我们会优先联系您。",
    unavailable: "暂时无法保存。请发邮件至 info@ngennetwork.org，我们会记下您的信息。",
    errors: {
      parentName: "请填写家长姓名。",
      parentEmail: "请填写有效的邮箱。",
      grade: "请填写孩子的年级。",
      school: "学校名称过长。",
      message: "留言过长。",
    },
    privacy: "我们只会用您的资料联系您，介绍 NGEN 的项目。如需删除，请发邮件至 info@ngennetwork.org。",
    home: "前往 NGEN 首页",
  },
  "zh-Hant": {
    switcherLabel: "語言",
    headline: "NGEN 創業實戰營的首期名額已滿。",
    body: "感謝您的關注。我們目前不接受新的申請和諮詢。",
    prompt: "留下您的聯絡方式。如果再次開設創業實戰營，我們會優先聯絡您。",
    formTitle: "保持聯絡",
    joinList: "加入意向名單",
    schoolsLabel: "由以下大學的學生與校友創立及營運",
    schoolsNote: "導師就讀的大學。NGEN 是獨立的非牟利組織，與這些大學並無隸屬關係。",
    galleryTitle: "NGEN 過往活動",
    galleryIntro: "會議和工作坊。",
    grades: [
      { value: "Grade 9", label: "九年級" },
      { value: "Grade 10", label: "十年級" },
      { value: "Grade 11", label: "十一年級" },
      { value: "Grade 12", label: "十二年級" },
      { value: "Other", label: "其他" },
    ],
    captions: {
      keynote: "主題演講：Y Combinator 前總裁 Geoff Ralston",
      workshop: "NGEN 太空科技會議工作坊",
      pitch: "學生創業者在 NGEN Trailblazers 會議上路演",
      group: "學生在 NGEN 實驗室到創業大會上合影",
    },
    parentName: "家長姓名",
    parentEmail: "家長電郵",
    grade: "孩子的年級",
    school: "孩子的學校",
    message: "留言",
    optional: "選填",
    submit: "傳送",
    sending: "正在傳送…",
    thanks: "謝謝。我們已記下您的資料。如果再次開設創業實戰營，我們會優先聯絡您。",
    unavailable: "暫時無法儲存。請電郵 info@ngennetwork.org，我們會記下您的資料。",
    errors: {
      parentName: "請填寫家長姓名。",
      parentEmail: "請填寫有效的電郵。",
      grade: "請填寫孩子的年級。",
      school: "學校名稱過長。",
      message: "留言過長。",
    },
    privacy: "我們只會用您的資料聯絡您，介紹 NGEN 的項目。如需刪除，請電郵 info@ngennetwork.org。",
    home: "前往 NGEN 首頁",
  },
};

export function normalizeFellowshipLang(value) {
  if (value === "zh-Hant" || value === "zh-TW" || value === "zh-HK") return "zh-Hant";
  if (value === "zh-Hans" || value === "zh-CN" || value === "zh") return "zh-Hans";
  return "en";
}

export function fellowshipClosedMeta() {
  const { en } = fellowshipClosed;
  return {
    title: fellowshipClosed.title,
    description: en.body,
    robots: { index: false, follow: false },
    alternates: { canonical: fellowshipClosed.canonical },
    openGraph: {
      title: `${fellowshipClosed.title} | NGEN`,
      description: en.body,
    },
  };
}
