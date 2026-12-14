/**
 * Past speakers at NGEN’s flagship conference in New York (now the Ivy
 * League Entrepreneurship Conference).
 * ----------------------------------------------------------------------
 * Bios: NGEN's own speaker bios, public bios for Howard Morgan, and the
 * team's notes for the last five. Headshots: NGEN's files, or each
 * speaker's firm or alumni page (a16z, General Catalyst, Columbia AAA,
 * 125 Ventures, Techstars), cropped to 4:5.
 *
 * `affiliation` is the school tag shown on the photo: school and degree, no
 * class years (Max Rimpel: Cornell was graduate research, not a degree).
 */

export const speakers = [
  {
    name: "Geoff Ralston",
    roles: ["President Emeritus, Y Combinator"],
    affiliation: "Dartmouth BA",
    bio: "Geoff Ralston served as president of Y Combinator. He created Rocketmail, which became Yahoo! Mail, and at Yahoo! held senior roles including VP of Engineering and Chief Product Officer. He later served as CEO of Lala Media, which was acquired by Apple.",
    headshot: { src: "/speakers/geoff-ralston.jpg", width: 500, height: 500, position: "center 40%" },
  },
  {
    name: "Howard Morgan",
    roles: ["Co-Founder, B Capital", "Founding President, Renaissance Technologies"],
    // The archived program page showed this role alone. Restore notes: archive/global-fellowship/README.md.
    featuredRole: "Founding President, Renaissance Technologies",
    affiliation: "Cornell PhD",
    bio: "Howard Morgan was the first president of Renaissance Technologies, co-founded First Round Capital, and chairs B Capital. Before investing, he taught decision sciences at the Wharton School and computer science at the University of Pennsylvania.",
    headshot: { src: "/speakers/howard-morgan.webp", width: 1080, height: 1350 },
  },
  {
    name: "Tom Gardner",
    roles: ["Co-Founder & CEO, The Motley Fool"],
    affiliation: "Brown BA",
    bio: "Tom Gardner co-founded The Motley Fool, a multimedia financial services company that reaches millions of people each month through its website, books, newspaper column, radio show, television appearances, and subscription newsletters.",
    headshot: { src: "/speakers/tom-gardner.jpg", width: 998, height: 1497, position: "center 10%" },
  },
  {
    name: "Seema Hingorani",
    roles: ["Founder, Girls Who Invest"],
    affiliation: "Yale BA, Wharton MBA",
    bio: "Seema Hingorani is the Founder and Chair of Girls Who Invest, a nonprofit founded in 2015 to increase the number of women in the investment industry. She is also a Managing Director at Morgan Stanley Investment Management.",
    headshot: { src: "/speakers/Copy-of-Seema-Image.jpg", width: 2048, height: 2048, position: "center 2%" },
  },
  {
    name: "Kenan Saleh",
    roles: ["Investment Partner, Andreessen Horowitz"],
    affiliation: "Wharton BS",
    bio: "Kenan Saleh is an Investment Partner at Andreessen Horowitz. He co-founded Halo, which was acquired by Lyft, and then served as GM of Lyft Media.",
    headshot: { src: "/speakers/kenan-saleh.webp", width: 819, height: 1024 },
  },
  {
    name: "Max Rimpel",
    roles: ["Partner, General Catalyst"],
    affiliation: "ESCP MSc",
    bio: "Max Rimpel is a Partner at General Catalyst, where he sits on the board of Mercor.",
    headshot: { src: "/speakers/max-rimpel.webp", width: 480, height: 600 },
  },
  {
    name: "Issam Freiha",
    roles: ["Co-Founder & CEO, Blank Street"],
    affiliation: "Columbia BA",
    bio: "Issam Freiha co-founded Blank Street in 2020 and, as CEO, has built it into a global coffee brand.",
    headshot: { src: "/speakers/issam-freiha.webp", width: 957, height: 1196 },
  },
  {
    name: "Lorine Pendleton",
    roles: ["Founder & Managing Partner, 125 Ventures"],
    affiliation: "Brown BA",
    bio: "Lorine Pendleton is the Founder and Managing Partner of 125 Ventures. She was an early investor in Oura, which grew 50x to an $11B valuation.",
    headshot: { src: "/speakers/lorine-pendleton.webp", width: 1080, height: 1350 },
  },
  {
    name: "Gary Stewart",
    roles: ["Founding Head, Adobe Private Capital Americas"],
    affiliation: "Yale BA, JD",
    bio: "Gary Stewart is the Founding Head of Adobe Private Capital Americas. He was previously a Managing Director at Techstars NYC, where he led the $80M JPMorgan Techstars fund.",
    headshot: { src: "/speakers/gary-stewart.webp", width: 592, height: 740 },
  },
];
