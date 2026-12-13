# Global Fellowship New York week — archived copy

The whole page was taken off the site on December 13, 2026. Paths below are where the files lived on December 9. Current locations, and how to put the page back, are in `archive/global-fellowship/README.md`.

Removed on December 9, 2026 from the Global Fellowship page so families do not see or ask about an in-person trip.

The same page is served at `/global-fellowship` and `/startup-challenge`. Both routes render `ChallengeHome` with the copy in `src/components/challenge/locales/`. English strings below are the source text. Where the source used `\u00a0`, that is a non-breaking space between “New” and “York”.

Nothing here is imported by the app. To restore, paste the copy back into the locale files, put the JSX back in `ChallengeHome`, and move `src/archive/challenge/Itinerary.jsx` to `src/components/challenge/Itinerary.jsx` if that component should render again. The page that shipped used `Timeline` for the four days, not `Itinerary`.

## FAQ

The Global Fellowship page has no FAQ section. No FAQ questions or answers were removed.

## Metadata, schema, and SEO

These did not mention the trip, so they were left as written:

- `meta.title` and `meta.description` in `en.js`, `zh-Hans.js`, and `zh-Hant.js`
- Open Graph image `/startup-challenge/og-fellowship.jpg` and its alt, “NGEN Global Fellowship, January to June 2027”, in `src/components/challenge/content.js`
- `src/app/sitemap.js` already omits `/global-fellowship`
- Sitewide JSON-LD in `src/components/StructuredData.jsx` has no fellowship trip fields

## Hero

Lived in `hero.tagline`. English was already “A six-month startup program for students, building alongside Ivy League students.” and was not changed.

Simplified Chinese, `src/components/challenge/locales/zh-Hans.js`:

> 六个月，从 0 到 1 · 走进纽约创业圈

Now: “六个月，从 0 到 1”.

Traditional Chinese, `src/components/challenge/locales/zh-Hant.js`:

> 六個月，從 0 到 1 · 走進紐約創業圈

Now: “六個月，從 0 到 1”.

## Speakers heading

Lived in `mentors.speakersTitle`. The speaker headshots and `speakersNote` stayed. Only the city came off the heading.

English:

> Speakers at NGEN events in New York

Source: `"Speakers at NGEN events in New\u00a0York"`. Now: “Speakers at NGEN events”.

Simplified Chinese:

> 曾在 NGEN 纽约活动演讲的嘉宾

Now: “曾在 NGEN 活动演讲的嘉宾”.

Traditional Chinese:

> 曾在 NGEN 紐約活動演講的嘉賓

Now: “曾在 NGEN 活動演講的嘉賓”.

## New York week

The whole `capstone` object was the section “Four days in New York”. It rendered as `<section id="capstone">` in `src/components/challenge/ChallengeHome.jsx`, between the team and the speakers. The section, its conference link, and the ticket CTA are gone. The six-month timeline (January through June) did not list the trip, so its steps and numbering were not changed. June is still the capstone presentation on Zoom.

### English (`src/components/challenge/locales/en.js`)

Title: Four days in New York · the Ivy League Entrepreneurship Conference

Intro: Fellows can join four days in New York, tied to NGEN’s Ivy League Entrepreneurship Conference on Sunday, April 18, 2027, an invitation-only gathering of top student founders from across the Ivy League. Fellows on the trip attend as NGEN’s guests. They also join NGEN’s Founder Trek on Friday, April 16.

Link label: Ivy League Entrepreneurship Conference

Link: https://ivyleagueconference.org/

Logistics heading: Travel and supervision

Logistics:

- An optional add-on with its own fee, organized and run by NGEN, to meet the Ivy League in person. Open to every Fellow, with no selection.
- Fellows under 18 travel with a parent, or with an adult guardian the parent names in writing.
- Travel and hotels are separate. Families budget them on their own.
- NGEN sets the schedule and stays with the group for the visits and the conference.
- We tell families who is travelling, the daily plan, and how we stay in touch.

Photo: `/startup-challenge/founder-trek-insight-partners-close.jpg`

Alt: Students around a boardroom table at Insight Partners in New York, with the skyline in the windows and a slide reading Invest in the Future of Technology with Insight Partners

Caption: NGEN Founder Trek at Insight Partners, New York

Itinerary label: Day by day

Place: April 15–18, 2027, New York City

Days:

1. Apr 15 — Columbia — Day 1. Families arrive the day before. A short welcome, then a visit to Columbia University.
2. Apr 16 — Founder Trek — Day 2. A full day of visits to startups and investors in New York.
3. Apr 17 — Princeton and Penn — Day 3. Campus visits at Princeton University and the University of Pennsylvania, by train from New York.
4. Apr 18 — Ivy League Entrepreneurship Conference — Day 4. Fellows attend the conference, then close the trip together. Link: https://ivyleagueconference.org/

Note: The schedule may change, and events may move online if needed. Travel and accommodation are separate.

Ticket:

- Admit one
- Ivy League Entrepreneurship Conference
- Date: April 18, 2027
- Founder Trek: April 16, 2027
- Presented by NGEN
- Link text on the ticket: ivyleagueconference.org

```js
capstone: {
  title: "Four days in New\u00a0York · the Ivy League Entrepreneurship Conference",
  introBefore: "Fellows can join four days in New\u00a0York, tied to NGEN’s",
  conferenceLabel: "Ivy League Entrepreneurship Conference",
  introAfter: "on Sunday, April 18, 2027, an invitation-only gathering of top student founders from across the Ivy League. Fellows on the trip attend as NGEN’s guests. They also join NGEN’s Founder Trek on Friday, April 16.",
  conferenceHref: "https://ivyleagueconference.org/",
  logisticsTitle: "Travel and supervision",
  logistics: [
    "An optional add-on with its own fee, organized and run by NGEN, to meet the Ivy League in person. Open to every Fellow, with no selection.",
    "Fellows under 18 travel with a parent, or with an adult guardian the parent names in writing.",
    "Travel and hotels are separate. Families budget them on their own.",
    "NGEN sets the schedule and stays with the group for the visits and the conference.",
    "We tell families who is travelling, the daily plan, and how we stay in touch.",
  ],
  photo: {
    src: "/startup-challenge/founder-trek-insight-partners-close.jpg",
    alt: "Students around a boardroom table at Insight Partners in New York, with the skyline in the windows and a slide reading Invest in the Future of Technology with Insight Partners",
    caption: "NGEN Founder Trek at Insight Partners, New York",
    position: "center",
  },
  itinerary: {
    label: "Day by day",
    place: "April 15–18, 2027, New\u00a0York City",
    days: [
      { when: "Apr 15", title: "Columbia", body: "Day 1. Families arrive the day before. A short welcome, then a visit to Columbia University." },
      { when: "Apr 16", title: "Founder Trek", body: "Day 2. A full day of visits to startups and investors in New\u00a0York." },
      { when: "Apr 17", title: "Princeton and Penn", body: "Day 3. Campus visits at Princeton University and the University of Pennsylvania, by train from New\u00a0York." },
      {
        when: "Apr 18",
        title: "Ivy League Entrepreneurship Conference",
        body: "Day 4. Fellows attend the conference, then close the trip together.",
        href: "https://ivyleagueconference.org/",
      },
    ],
    note: "The schedule may change, and events may move online if needed. Travel and accommodation are separate.",
  },
  ticket: {
    kicker: "Admit one",
    title: "Ivy League Entrepreneurship Conference",
    dateLabel: "Date",
    date: "April 18, 2027",
    trekLabel: "Founder Trek",
    trek: "April 16, 2027",
    by: "Presented by NGEN",
  },
},
```

### Simplified Chinese (`src/components/challenge/locales/zh-Hans.js`)

Title: 纽约四天 · 常春藤盟校创业会议

Intro: 学员可以参加为期四天的纽约行程，配合 NGEN 的常春藤盟校创业会议（Ivy League Entrepreneurship Conference），于2027年4月18日（星期日）举行。这是仅限受邀者参加的聚会，汇聚常春藤盟校的顶尖学生创业者。参加行程的学员以 NGEN 嘉宾身份出席。学员还会在4月16日（星期五）参加 NGEN 的 Founder Trek。

Logistics heading: 交通与陪同

Logistics:

- 这是另行收费的可选行程，由 NGEN 统筹安排，让学员亲身认识常春藤盟校。所有学员均可参加，无需选拔。
- 未满18岁的学员须由家长陪同，或由家长书面指定的成年监护人陪同。
- 收费不包括机票/交通和酒店住宿饮食，所有其它出行费用由家长自行安排。
- NGEN 负责制定行程，并在参访和会议期间与学员同行。
- 家长或监护人会以邮件得知每天的安排，以及如何保持联系。

Photo caption: NGEN 创业者参访团拜访纽约 Insight Partners

Alt: 学生围坐在纽约 Insight Partners 的会议桌旁，窗外是城市天际线，投影片写着 Invest in the Future of Technology with Insight Partners

Itinerary: 每天安排 / 2027年4月15日至18日，纽约

Days:

1. 4月15日 — 哥伦比亚大学 — 第1天。家庭需于前一天（4月14日）抵达纽约。简短欢迎后，参观哥伦比亚大学。
2. 4月16日 — Founder Trek — 第2天。一整天参访纽约的初创公司和投资机构。
3. 4月17日 — 普林斯顿与宾夕法尼亚大学 — 第3天。从纽约乘火车，参观普林斯顿大学和宾夕法尼亚大学。
4. 4月18日 — 常春藤盟校创业会议 — 第4天。学员参加会议，之后一起为这次行程做总结。

Note: 行程可能会有调整，如有需要，活动或会改为线上进行。交通和住宿另计。

Ticket: 入场券 / 常春藤盟校创业会议 / 日期 2027年4月18日 / Founder Trek 2027年4月16日 / 由 NGEN 主办

```js
capstone: {
  title: "纽约四天 · 常春藤盟校创业会议",
  introBefore: "学员可以参加为期四天的纽约行程，配合 NGEN 的",
  conferenceLabel: "常春藤盟校创业会议（Ivy League Entrepreneurship Conference）",
  introAfter: "，于2027年4月18日（星期日）举行。这是仅限受邀者参加的聚会，汇聚常春藤盟校的顶尖学生创业者。参加行程的学员以 NGEN 嘉宾身份出席。学员还会在4月16日（星期五）参加 NGEN 的 Founder Trek。",
  conferenceHref: "https://ivyleagueconference.org/",
  logisticsTitle: "交通与陪同",
  logistics: [
    "这是另行收费的可选行程，由 NGEN 统筹安排，让学员亲身认识常春藤盟校。所有学员均可参加，无需选拔。",
    "未满18岁的学员须由家长陪同，或由家长书面指定的成年监护人陪同。",
    "收费不包括机票/交通和酒店住宿饮食，所有其它出行费用由家长自行安排。",
    "NGEN 负责制定行程，并在参访和会议期间与学员同行。",
    "家长或监护人会以邮件得知每天的安排，以及如何保持联系。",
  ],
  photo: {
    src: "/startup-challenge/founder-trek-insight-partners-close.jpg",
    alt: "学生围坐在纽约 Insight Partners 的会议桌旁，窗外是城市天际线，投影片写着 Invest in the Future of Technology with Insight Partners",
    caption: "NGEN 创业者参访团拜访纽约 Insight Partners",
    position: "center",
  },
  itinerary: {
    label: "每天安排",
    place: "2027年4月15日至18日，纽约",
    days: [
      { when: "4月15日", title: "哥伦比亚大学", body: "第1天。家庭需于前一天（4月14日）抵达纽约。简短欢迎后，参观哥伦比亚大学。" },
      { when: "4月16日", title: "Founder Trek", body: "第2天。一整天参访纽约的初创公司和投资机构。" },
      { when: "4月17日", title: "普林斯顿与宾夕法尼亚大学", body: "第3天。从纽约乘火车，参观普林斯顿大学和宾夕法尼亚大学。" },
      {
        when: "4月18日",
        title: "常春藤盟校创业会议",
        body: "第4天。学员参加会议，之后一起为这次行程做总结。",
        href: "https://ivyleagueconference.org/",
      },
    ],
    note: "行程可能会有调整，如有需要，活动或会改为线上进行。交通和住宿另计。",
  },
  ticket: {
    kicker: "入场券",
    title: "常春藤盟校创业会议",
    dateLabel: "日期",
    date: "2027年4月18日",
    trekLabel: "Founder Trek",
    trek: "2027年4月16日",
    by: "由 NGEN 主办",
  },
},
```

### Traditional Chinese (`src/components/challenge/locales/zh-Hant.js`)

Title: 紐約四天 · 常春藤盟校創業會議

Intro: 學員可以參加為期四天的紐約行程，配合 NGEN 的常春藤盟校創業會議（Ivy League Entrepreneurship Conference），於2027年4月18日（星期日）舉行。這是僅限受邀者參加的聚會，匯聚常春藤盟校的頂尖學生創業者。參加行程的學員以 NGEN 嘉賓身份出席。學員還會在4月16日（星期五）參加 NGEN 的 Founder Trek。

Logistics heading: 交通與陪同

Logistics:

- 這是另行收費的可選行程，由 NGEN 統籌安排，讓學員親身認識常春藤盟校。所有學員均可參加，無需選拔。
- 未滿18歲的學員須由家長陪同，或由家長書面指定的成年監護人陪同。
- 收費不包括機票/交通和酒店住宿飲食，所有其它離港參加費用由家長自行安排。
- NGEN 負責制定行程，並在參訪和會議期間與學員同行。
- 家長或監護人會以電郵得知每天的安排，以及如何保持聯繫。

Photo caption: NGEN 創業者參訪團拜訪紐約 Insight Partners

Alt: 學生圍坐在紐約 Insight Partners 的會議桌旁，窗外是城市天際線，投影片寫著 Invest in the Future of Technology with Insight Partners

Itinerary: 每天安排 / 2027年4月15日至18日，紐約

Days:

1. 4月15日 — 哥倫比亞大學 — 第1天。家庭需於前一天（4月14日）抵達紐約。簡短歡迎後，參觀哥倫比亞大學。
2. 4月16日 — Founder Trek — 第2天。一整天參訪紐約的初創公司和投資機構。
3. 4月17日 — 普林斯頓與賓夕法尼亞大學 — 第3天。從紐約乘火車，參觀普林斯頓大學和賓夕法尼亞大學。
4. 4月18日 — 常春藤盟校創業會議 — 第4天。學員參加會議，之後一起為這次行程做總結。

Note: 行程可能會有調整，如有需要，活動或會改為網上進行。交通和住宿另計。

Ticket: 入場券 / 常春藤盟校創業會議 / 日期 2027年4月18日 / Founder Trek 2027年4月16日 / 由 NGEN 主辦

```js
capstone: {
  title: "紐約四天 · 常春藤盟校創業會議",
  introBefore: "學員可以參加為期四天的紐約行程，配合 NGEN 的",
  conferenceLabel: "常春藤盟校創業會議（Ivy League Entrepreneurship Conference）",
  introAfter: "，於2027年4月18日（星期日）舉行。這是僅限受邀者參加的聚會，匯聚常春藤盟校的頂尖學生創業者。參加行程的學員以 NGEN 嘉賓身份出席。學員還會在4月16日（星期五）參加 NGEN 的 Founder Trek。",
  conferenceHref: "https://ivyleagueconference.org/",
  logisticsTitle: "交通與陪同",
  logistics: [
    "這是另行收費的可選行程，由 NGEN 統籌安排，讓學員親身認識常春藤盟校。所有學員均可參加，無需選拔。",
    "未滿18歲的學員須由家長陪同，或由家長書面指定的成年監護人陪同。",
    "收費不包括機票/交通和酒店住宿飲食，所有其它離港參加費用由家長自行安排。",
    "NGEN 負責制定行程，並在參訪和會議期間與學員同行。",
    "家長或監護人會以電郵得知每天的安排，以及如何保持聯繫。",
  ],
  photo: {
    src: "/startup-challenge/founder-trek-insight-partners-close.jpg",
    alt: "學生圍坐在紐約 Insight Partners 的會議桌旁，窗外是城市天際線，投影片寫著 Invest in the Future of Technology with Insight Partners",
    caption: "NGEN 創業者參訪團拜訪紐約 Insight Partners",
    position: "center",
  },
  itinerary: {
    label: "每天安排",
    place: "2027年4月15日至18日，紐約",
    days: [
      { when: "4月15日", title: "哥倫比亞大學", body: "第1天。家庭需於前一天（4月14日）抵達紐約。簡短歡迎後，參觀哥倫比亞大學。" },
      { when: "4月16日", title: "Founder Trek", body: "第2天。一整天參訪紐約的初創公司和投資機構。" },
      { when: "4月17日", title: "普林斯頓與賓夕法尼亞大學", body: "第3天。從紐約乘火車，參觀普林斯頓大學和賓夕法尼亞大學。" },
      {
        when: "4月18日",
        title: "常春藤盟校創業會議",
        body: "第4天。學員參加會議，之後一起為這次行程做總結。",
        href: "https://ivyleagueconference.org/",
      },
    ],
    note: "行程可能會有調整，如有需要，活動或會改為網上進行。交通和住宿另計。",
  },
  ticket: {
    kicker: "入場券",
    title: "常春藤盟校創業會議",
    dateLabel: "日期",
    date: "2027年4月18日",
    trekLabel: "Founder Trek",
    trek: "2027年4月16日",
    by: "由 NGEN 主辦",
  },
},
```

## Pricing notes

There was no separate price table. Travel cost lived in the logistics list above and in one “Who can join” bullet. The consultation lines that share program fees on the call were kept. They do not mention travel.

Who can join, `join.points`, English:

> Online from January to June 2027, with an optional in-person trip to New York, April 15 to 18, at a separate fee.

Source: `"Online from January to June 2027, with an optional in-person trip to New\u00a0York, April 15 to 18, at a separate fee."`

Now: “Online from January to June 2027.”

Simplified Chinese:

> 2027年1月至6月在线进行，另设4月15日至18日可选的纽约线下行程（另行收费）。

Now: “2027年1月至6月在线进行。”

Traditional Chinese:

> 2027年1月至6月網上進行，另設4月15日至18日可選的紐約實體行程（另行收費）。

Now: “2027年1月至6月網上進行。”

The other join bullets are unchanged. The list did not need a comma fix.

## Gallery

Lived in `gallery` in the three locale files, rendered in `ChallengeHome`.

Intro, English: “Conferences, workshops, and visits.” Now: “Conferences and workshops.”

Simplified Chinese: “会议、工作坊和参访。” Now: “会议和工作坊。”

Traditional Chinese: “會議、工作坊和參訪。” Now: “會議和工作坊。”

The Founder Trek photo was removed from `gallery.photos` in all three locales. The file is still in `public/` and is not referenced.

English:

> Alt: Students listening to the team at Laconia Capital Group during an NGEN Founder Trek visit
> Caption: NGEN Founder Trek visit to Laconia Capital Group
> Src: /startup-challenge/founder-trek-laconia-close.jpg

Simplified Chinese:

> Alt: NGEN Founder Trek 参访 Laconia Capital Group 时，学生聆听团队分享
> Caption: NGEN Founder Trek 参访 Laconia Capital Group

Traditional Chinese:

> Alt: NGEN Founder Trek 參訪 Laconia Capital Group 時，學生聆聽團隊分享
> Caption: NGEN Founder Trek 參訪 Laconia Capital Group

“New York” was removed from two remaining captions and alt texts. The photos stayed.

English, Spacetech:

> Alt: Three students with NGEN badges looking at a laptop during a workshop at the NGEN Spacetech Conference in New York
> Caption: Workshop at the NGEN Spacetech Conference, New York

Now the alt ends at “Conference” and the caption is “Workshop at the NGEN Spacetech Conference”.

English, Trailblazers pitch (file was `public/startup-challenge/student-pitch-nyc.jpg`, renamed to `public/startup-challenge/student-pitch.jpg` so the page URL does not contain “nyc”):

> Alt: A student founder pitching at the NGEN Trailblazers Conference in New York, with his slides on the screen behind him
> Caption: A student founder pitches at the NGEN Trailblazers Conference, New York

Now the alt has no “in New York” and the caption is “A student founder pitches at the NGEN Trailblazers Conference”.

Simplified Chinese, Spacetech:

> Alt: 三名佩戴 NGEN 名牌的学生在纽约 NGEN 太空科技会议工作坊中一起看笔记本电脑
> Caption: NGEN 太空科技会议工作坊，纽约

Now the alt drops “纽约 ” and the caption is “NGEN 太空科技会议工作坊”.

Simplified Chinese, pitch:

> Alt: 一名学生创业者在纽约 NGEN Trailblazers 会议上拿着麦克风路演，身后屏幕显示简报
> Caption: 学生创业者在纽约 NGEN Trailblazers 会议上路演

Now the alt and caption drop “纽约 ”.

Traditional Chinese, Spacetech:

> Alt: 三名佩戴 NGEN 名牌的學生在紐約 NGEN 太空科技會議工作坊中一起看手提電腦
> Caption: NGEN 太空科技會議工作坊，紐約

Now the alt drops “紐約 ” and the caption is “NGEN 太空科技會議工作坊”.

Traditional Chinese, pitch:

> Alt: 一名學生創業者在紐約 NGEN Trailblazers 會議上拿著麥克風路演，身後螢幕顯示簡報
> Caption: 學生創業者在紐約 NGEN Trailblazers 會議上路演

Now the alt and caption drop “紐約 ”.

The Geoff Ralston keynote photo did not mention New York and was not changed. `gallery.lead` was unused by the page and was not changed.

## About NGEN

Lived in `ngen.body` and `ngen.events`. “Treks” and “company visits” came out so the sentences name conferences only. Two-item lists did not need an Oxford comma.

English body, before:

> NGEN is the Ivy League entrepreneurship network, founded by students at Princeton, Penn, and Brown. Ivy League students and alumni run its conferences, treks, and company visits. NGEN is a 501(c)(3) nonprofit, independent of the universities.

English body, now: the second sentence is “Ivy League students and alumni run its conferences.”

English stat label, before: “conferences, treks, and company visits in three years”

Now: “conferences in three years”. The “20+” figure still comes from `site.figures.events`.

Simplified Chinese body, before:

> NGEN 是常春藤盟校的创业网络，由普林斯顿、宾夕法尼亚大学和布朗的学生创立。会议、参访团和公司参访都由常春藤盟校的学生和校友主持。NGEN 是 501(c)(3) 非营利组织，独立于这些大学。

Now the middle sentence is “会议由常春藤盟校的学生和校友主持。”

Stat label, before: “三年内的会议、参访团和公司参访”. Now: “三年内的会议”.

Traditional Chinese body, before:

> NGEN 是常春藤盟校的創業網絡，由普林斯頓、賓夕法尼亞大學和布朗的學生創立。會議、參訪團和公司參訪都由常春藤盟校的學生和校友主持。NGEN 是 501(c)(3) 非牟利組織，獨立於這些大學。

Now the middle sentence is “會議由常春藤盟校的學生和校友主持。”

Stat label, before: “三年內的會議、參訪團和公司參訪”. Now: “三年內的會議”.

The “About NGEN” link still goes to `/`. That page is the public site, not a trip page, and was not edited.

## Removed JSX

Lived in `src/components/challenge/ChallengeHome.jsx`. `capstone` was removed from the destructure, the `ExternalLink` import was removed with it, and `AdmitTicket` was deleted. `Timeline` still renders the six months.

```jsx
<section id="capstone" aria-labelledby="capstone-title" className="challenge-dark bg-[#1c3a2a] text-[#fbfaf7]">
  <div className={SECTION}>
    <div className="grid items-start gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 id="capstone-title" className="font-display text-h2">
          {capstone.title}
        </h2>
        <p className="mt-3 text-lead text-[#fbfaf7]/85">
          {capstone.introBefore}{" "}
          <ExternalLink href={capstone.conferenceHref} className="link">
            {capstone.conferenceLabel}
          </ExternalLink>{" "}
          {capstone.introAfter}
        </p>
        <h3 className="mt-6 font-display text-h3">{capstone.logisticsTitle}</h3>
        <ul className="mt-3 flex flex-col gap-3">
          {capstone.logistics.map((item) => (
            <li key={item} className="flex gap-3 text-base leading-relaxed text-[#fbfaf7]/85">
              <Icon name="shield" className="mt-1 size-6 shrink-0 text-[#fbfaf7]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Photo src={capstone.photo.src} alt={capstone.photo.alt} caption={capstone.photo.caption} position={capstone.photo.position} ratio="aspect-[4/3]" />
        </div>
      </div>
      <div className="flex flex-col gap-4 lg:col-span-7">
        <div className={CARD}>
          <p className="text-small font-medium text-[#1c3a2a]">{capstone.itinerary.label}</p>
          <p className="mt-1 font-display text-[1.5rem] text-ink">{capstone.itinerary.place}</p>
          <div className="mt-6">
            <Timeline
              items={capstone.itinerary.days.map((day) => ({
                label: day.when,
                title: day.title,
                body: day.body,
                href: day.href,
              }))}
            />
          </div>
          <p className={`mt-4 ${MUTED}`}>{capstone.itinerary.note}</p>
        </div>
        <AdmitTicket ticket={capstone.ticket} href={capstone.conferenceHref} />
      </div>
    </div>
  </div>
</section>
```

```jsx
function AdmitTicket({ ticket, href }) {
  return (
    <article aria-label={ticket.title} className="relative rounded-xl bg-paper text-ink shadow-[0_30px_60px_-24px_rgb(0_0_0/0.45)]">
      <div className="flex items-start justify-between gap-4 p-6 pb-5">
        <div>
          <p className="text-small text-slate">{ticket.kicker}</p>
          <p className="mt-1 font-display text-[1.35rem] leading-tight">{ticket.title}</p>
        </div>
        <span aria-hidden="true" className="mt-1 size-2.5 shrink-0 rounded-full bg-[#1c3a2a]" />
      </div>
      <dl className="grid grid-cols-2 gap-4 border-t border-ink/10 px-6 py-5 text-small">
        <div>
          <dt className="text-slate">{ticket.dateLabel}</dt>
          <dd className="mt-1 font-medium">{ticket.date}</dd>
        </div>
        <div>
          <dt className="text-slate">{ticket.trekLabel}</dt>
          <dd className="mt-1 font-medium">{ticket.trek}</dd>
        </div>
      </dl>
      <div className="relative flex items-center justify-between gap-4 border-t border-dashed border-ink/25 px-6 py-4">
        <span aria-hidden="true" className="absolute -top-2.5 -left-2.5 size-5 rounded-full bg-[#1c3a2a]" />
        <span aria-hidden="true" className="absolute -top-2.5 -right-2.5 size-5 rounded-full bg-[#1c3a2a]" />
        <span className="text-small text-slate">{ticket.by}</span>
        <ExternalLink href={href} className="link text-small">
          ivyleagueconference.org
        </ExternalLink>
      </div>
    </article>
  );
}
```

`Icon` name `shield` in `src/components/challenge/Icons.jsx` was only used by the logistics list. The icon map is still used by “What Fellows get”, so the file stayed. The `shield` path is still in that map and is not shown.

## Itinerary component

`src/components/challenge/Itinerary.jsx` was already unused. The page rendered the four days with `Timeline`. The file described the New York week, so it moved to `src/archive/challenge/Itinerary.jsx` and is not imported. A two-line archive note was added at the top. The component source, without that note:

```jsx
/**
 * The capstone week as the thing a school would actually receive: a
 * printed itinerary on paper. Four days, one line each, and the travel
 * note where a real itinerary keeps it. It stretches to the height of
 * the column beside it, so its top meets the headline and its foot
 * meets the photo's caption.
 */
export default function Itinerary({ label, place, days, note, className = "" }) {
  return (
    <div className={className}>
      <article
        aria-label={`${label}: ${place}`}
        className="flex h-full flex-col rounded-lg bg-paper text-ink ring-1 ring-ink/10"
      >
        <header className="flex items-start justify-between gap-6 px-6 pt-6 pb-2 sm:px-8 sm:pt-8">
          <div className="flex flex-col gap-1">
            <p className="text-small text-slate">{label}</p>
            <p className="font-display text-h3">{place}</p>
          </div>
          <span aria-hidden="true" className="node mt-2" />
        </header>

        <ol className="flex flex-1 flex-col justify-around gap-2 px-6 py-4 sm:px-8">
          {days.map((day, i) => (
            <li key={day.title} className="grid grid-cols-[3.75rem_minmax(0,1fr)] gap-x-4 py-3">
              <span className="pt-[0.3em] text-small text-slate tabular">Day {i + 1}</span>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-[1.375rem] leading-[1.2]">{day.title}</h3>
                <p className="text-base text-slate">{day.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="rounded-b-lg bg-fog/70 px-6 py-4 text-small text-slate sm:px-8">{note}</p>
      </article>
    </div>
  );
}
```

## Image files left on disk

These files are no longer referenced by the fellowship page. They were not deleted, so a restore can point at them again.

- `public/startup-challenge/founder-trek-insight-partners-close.jpg` (was the week photo)
- `public/startup-challenge/founder-trek-insight-partners.jpg` (was not referenced)
- `public/startup-challenge/founder-trek-laconia-close.jpg` (was in the gallery)
- `public/startup-challenge/founder-trek-laconia.jpg` (was not referenced)
- `public/startup-challenge/student-pitch-nyc.jpg` was renamed to `public/startup-challenge/student-pitch.jpg` and is still shown. The caption no longer says New York.
- `public/startup-challenge/trailblazers-group-nyc.jpg` (was not referenced)

## Reviewed and left in place

These say “New York” or “trek” and are not the fellowship trip.

- `src/components/challenge/sessions.js` gives past online info-session times as “7:00 am New York” (and 纽约时间 / 紐約時間). That copy is a clock timezone. It is not rendered on the page. The apply API still forwards it to Apps Script.
- The site footer and phone menu show the mailing address in New York. That is the nonprofit’s address on every page.
- `src/content/site.js`, `src/content/programs.js`, `src/data/events.json`, the homepage, `/programs/founder-treks`, and `/events` describe NGEN’s own conferences and Founder Treks. The fellowship page does not link to the Founder Treks program. The shared nav still links to Programs and Events, as it does on the rest of the site.
- `public/dash90/` is a different program.
- The six-month photo caption “NGEN Student Founder Summit, San Francisco.” is a past summit, not the New York week.
- June in the six-month timeline is still “Capstone presentation” on Zoom. That word is the end-of-program presentation, not the New York week.
