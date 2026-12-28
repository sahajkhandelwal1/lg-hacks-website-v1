// Everything the site says lives in this file.
//
// Nothing about LG Hacks 3.0 is final yet, so most fields are empty.
// An empty value (null or []) shows a "To be announced" stamp on the page.
// Fill a field in and the stamp is replaced by the real thing.

export type Person = {
  name: string;
  role: string;
  /** Path under /public, e.g. "/people/ada.webp" */
  photo?: string;
  link?: string;
};

export type Sponsor = {
  name: string;
  /** Path under /public, e.g. "/sponsors/acme.svg". Without one, the name is set as a wordmark. */
  logo?: string;
  featured?: boolean;
  /** Set the name beside the logo, for marks that don't include it. */
  showName?: boolean;
  link?: string;
};

export type Prize = {
  place: string;
  /** What the winners get. Leave empty until it is confirmed. */
  rewards: string[];
};

export type ScheduleItem = {
  /** null shows "TBA" */
  time: string | null;
  title: string;
  /** true for the stretch of the day when teams are building */
  hacking?: boolean;
};

export type Photo = {
  slug: string;
  width: number;
  height: number;
  alt: string;
};

export const site = {
  name: "LG Hacks 3.0",
  description:
    "LG Hacks is a free, one-day hackathon for high school students in the Bay Area. Date and location for 3.0 are coming soon.",

  // ---- The basics -------------------------------------------------
  /** e.g. "Saturday, March 28, 2027". null = to be announced */
  date: null as string | null,
  /** e.g. "Leigh High School, San Jose". null = to be announced */
  location: null as string | null,
  /** Sign-up form link. While null, the main button points to Discord. */
  registrationUrl: null as string | null,

  links: {
    discord: "https://discord.gg/kGDMaY3vSE",
    instagram: "https://www.instagram.com/lghacks/",
    linkedin: "https://www.linkedin.com/company/lg-hacks",
    /** Projects from the previous edition */
    devpost: "https://lg-hacks-2-0.devpost.com/",
  },

  // ---- About ------------------------------------------------------
  about: [
    {
      title: "Free, food included",
      body: "No entry fee. Breakfast, lunch and snacks are on us, so all you pay for is the ride over.",
    },
    {
      title: "Built for first-timers",
      body: "Never written a line of code? Come anyway. Past hackers have finished projects with almost no experience, and the idea counts as much as the code.",
    },
    {
      title: "More than one way to win",
      body: "Prizes are split across several tracks, so the most polished project isn't the only one that gets noticed.",
    },
  ],

  /** Totals from the editions that have already happened. */
  record: {
    editions: "Two hackathons so far.",
    hackers: "200+",
    projects: "60",
    prizes: "$7K+",
  },

  // ---- Schedule (draft, carried over from the previous plan) --------
  scheduleIsDraft: true,
  schedule: [
    { time: "7:30 AM", title: "Check-in" },
    { time: "8:00 AM", title: "Opening ceremony" },
    { time: "8:30 AM", title: "Hacking begins", hacking: true },
    { time: null, title: "Workshop or game", hacking: true },
    { time: "12:30 PM", title: "Lunch", hacking: true },
    { time: null, title: "Keynote speaker", hacking: true },
    { time: "6:00 PM", title: "Hacking ends, judging starts" },
    { time: "7:25 PM", title: "Prizes and closing ceremony" },
  ] as ScheduleItem[],

  // ---- To be announced --------------------------------------------
  prizes: [
    { place: "First place", rewards: [] },
    { place: "Second place", rewards: [] },
    { place: "Third place", rewards: [] },
  ] as Prize[],
  aiMlTrack: {
    title: "AI/ML Track",
    description: "Build a project that puts artificial intelligence or machine learning to work. The winning project in this track will receive a separate award from the track sponsor.",
    announcement: "Sponsor and prize details are coming soon.",
  },
  raffle: {
    title: "AirPods raffle",
    description: "We’ll raffle off Apple AirPods at LG Hacks 3.0. Entry details are coming soon.",
  },

  judges: [] as Person[],
  team: [] as Person[],
  sponsors: [
    { name: "Citadel", logo: "/sponsors/citadel-blue.svg", link: "https://www.citadel.com", featured: true },
    { name: "Crackd", logo: "/sponsors/crackd.png", link: "https://crackd.it" },
    { name: "SendCutSend", logo: "/sponsors/sendcutsend.jpg", link: "https://sendcutsend.com/" },
  ] as Sponsor[],

  /** How many empty slots to draw while the lists above are empty. */
  placeholderSlots: { judges: 4, team: 4, sponsors: 6 },

  sponsorship: {
    email: "codecraftacademy981@gmail.com",
    /** Put the PDF in /public and set e.g. "/sponsorship-prospectus.pdf" */
    prospectusUrl: null as string | null,
  },

  // ---- FAQ ----------------------------------------------------------
  faq: [
    {
      q: "What is a hackathon?",
      a: "A coding event where teams build a project from scratch in a short, fixed amount of time, then show it to judges.",
    },
    {
      q: "Who can take part?",
      a: "Any current high school student. Graduates can't enter.",
    },
    {
      q: "How do teams work?",
      a: "Teams have up to four people. If you don't have one, come to the team mixer before the event and find one there. You can also hack solo.",
    },
    {
      q: "What should I bring?",
      a: "A student ID, a laptop and its charger. Breakfast, lunch and snacks are provided.",
    },
    {
      q: "I have dietary restrictions. What do I do?",
      a: "Tell us on the sign-up form and we'll plan around them.",
    },
    {
      q: "I can't code. Can I still come?",
      a: "Yes. Plenty of past hackers arrived with little or no coding experience and still finished a project.",
    },
  ],

  // ---- Footer -------------------------------------------------------
  organizer:
    "LG Hacks is organized by CodeCraft Academy, a student-run nonprofit, and fiscally sponsored by The Hack Foundation (d.b.a. Hack Club), a 501(c)(3) nonprofit. EIN 81-2908499.",

  // ---- Photos from LG Hacks 1 and 2.0 --------------------------------
  // Files live in /public/photos as <slug>-800.webp and <slug>-1600.webp.
  heroPhoto: "heads-down",
  /** Wide shot shown beside the totals in the About panel. */
  roomPhoto: "cafeteria",
  photos: [
    {
      slug: "heads-down",
      width: 1600,
      height: 1200,
      alt: "Three hackers working on laptops at a cafeteria table covered in snacks and drinks, with more teams behind them.",
    },
    {
      slug: "hall",
      width: 1600,
      height: 1200,
      alt: "Hackers standing around a round table in the school hall, a timer on the projector screen behind them.",
    },
    {
      slug: "red-hoodie",
      width: 1600,
      height: 1200,
      alt: "A hacker in a red hoodie typing on a laptop, two teammates working beside him.",
    },
    {
      slug: "long-table",
      width: 1600,
      height: 1066,
      alt: "A row of hackers on laptops at a long table scattered with soda cans and chips.",
    },
    {
      slug: "three-laptops",
      width: 1600,
      height: 1200,
      alt: "Three hackers side by side at their laptops next to a box of hardware parts.",
    },
    {
      slug: "standing",
      width: 1536,
      height: 2048,
      alt: "A hacker standing beside an open laptop at a round table while teammates sit in front.",
    },
    {
      slug: "cafeteria",
      width: 1600,
      height: 1200,
      alt: "A wide view of the cafeteria with teams spread across long tables.",
    },
    {
      slug: "two-laptops",
      width: 1600,
      height: 1066,
      alt: "Two hackers concentrating on their laptops, one with headphones around his neck.",
    },
    {
      slug: "window-table",
      width: 1600,
      height: 1200,
      alt: "A team around a table by the windows, one laptop showing a terminal.",
    },
    {
      slug: "can-tower",
      width: 1600,
      height: 1066,
      alt: "A team at a round table behind a tower of stacked soda cans.",
    },
    {
      slug: "final-words",
      width: 1600,
      height: 1200,
      alt: "A speaker presenting slides from the stage while teams keep working at their tables.",
    },
    {
      slug: "headphones",
      width: 1600,
      height: 1066,
      alt: "Hackers wearing headphones at a table stacked with lunch bags.",
    },
    {
      slug: "pairing",
      width: 1600,
      height: 1066,
      alt: "Two hackers laughing at something on a laptop screen.",
    },
  ] as Photo[],
};

export type Site = typeof site;
