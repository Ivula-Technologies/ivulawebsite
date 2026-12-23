/**
 * Insights: researched articles. Every figure in an article is followed by a
 * marker like [3] that points at the article's numbered reference list, and
 * every reference links to the public source it came from.
 */

export interface InsightReference {
  title: string;
  publisher: string;
  date: string;
  url: string;
}

export interface InsightSection {
  heading: string;
  /** Paragraphs. A marker such as [3] links to reference 3. */
  paragraphs: string[];
  /** Optional bullet list shown after the paragraphs. */
  bullets?: string[];
  /** Ivula's view, shown as a highlighted "Our take" line. */
  take?: string;
}

export interface Insight {
  slug: string;
  title: string;
  description: string;
  /** ISO date, YYYY-MM-DD. */
  published: string;
  readingMinutes: number;
  tags: string[];
  intro: string[];
  sections: InsightSection[];
  closing: string;
  references: InsightReference[];
}

export const insights: Insight[] = [
  {
    slug: "software-for-small-teams-2026",
    title: "Small teams, big paperwork: what the latest data says about software for churches, law firms and small businesses",
    description:
      "We read the newest industry reports on church technology, nonprofits, small law firms, M-Pesa, website security and Kenya's Data Protection Act. Here is what the numbers say, with every source linked.",
    published: "2026-12-23",
    readingMinutes: 7,
    tags: ["Churches", "Nonprofits", "Law firms", "Websites", "Kenya"],
    intro: [
      "Most of the organisations we work with have fewer than twenty people. A church with one administrator and a hundred volunteers. A law firm of six advocates in Nairobi. A shop that takes orders on WhatsApp. They do not need enterprise software. They need the few tools that take paperwork off their desks, and they need those tools to keep working without an IT department.",
      "So we read the most recent industry reports to see where these teams stand at the end of 2026. Here is what the numbers say, and what we take from them. Every figure links to its source at the bottom of the page.",
    ],
    sections: [
      {
        heading: "Churches already use software. Communication is the gap.",
        paragraphs: [
          "Pushpay's 2025 State of Church Technology report surveyed more than 1,700 church leaders in the United States. It found that 86% of churches now use church management software, up 4% in a year, and 67% have a church app [1].",
          "Asked what technology could do better, 51% of leaders named communication, the most common answer [1]. Cost is becoming less of a barrier too: concern about the price of new technology fell 9%, the first fall since the report began, and 52% of leaders said their technology budget went up [1].",
        ],
        take: "Most churches do not need another database. They need the people already in it to hear about the next open serving slot, sign up without a password, and get a reminder the day before. That is the part we built Ivula Canopy around.",
      },
      {
        heading: "Nonprofits: the questions are clear, the tools lag behind",
        paragraphs: [
          "BDO's 2026 Nonprofit Standards benchmarking report, a survey of 250 nonprofit leaders, found that 59% see inadequate technology as a challenge to gathering information about their programmes' impact, and half say they lack the staff to collect it [2].",
          "Half are increasing investment in finance and accounting systems, up from 40% the year before. And while 93% now use AI in some way, only 27% have integrated it across several areas of their work [2].",
        ],
        take: "AI on top of scattered spreadsheets gives fast answers built on shaky numbers. Getting attendance, volunteers and money into one place comes first. Reports, and the AI summaries people now expect, become easy after that.",
      },
      {
        heading: "Law firms: small firms are ahead on the cloud",
        paragraphs: [
          "Clio's 2025 Legal Trends report for solo and small firms found that 79% of solo firms and 81% of small firms use cloud-based practice management software, against 47% of larger firms. E-signatures are used by 72% of solo firms and 78% of small firms [3].",
          "The tools that make a firm easy to hire seem to pay. Solo firms that use e-signatures, online intake forms or schedulers reported 53% higher revenue, and small firms 28% [3]. AI is a different story: only 8% of solo practitioners and 4% of small firms have adopted it widely [3].",
          "Those figures come from Clio's mostly North American customers. Kenyan firms have needs a foreign product rarely covers: the court diary and cause lists, bring-ups, client account records, M-Pesa receipts and KRA eTIMS.",
        ],
        take: "That is why we are building WakiliNivo together with a Kenyan law firm, screen by screen, instead of adapting a tool designed for another country's courts.",
      },
      {
        heading: "In Kenya, getting paid means M-Pesa",
        paragraphs: [
          "The Communications Authority of Kenya reported 53.4 million mobile money subscriptions in the third quarter of the 2025/26 financial year, and Safaricom's M-Pesa held 89.1% of them. Over the financial year, M-Pesa processed about KSh 41.68 trillion in some 46 billion transactions [4].",
        ],
        take: "For a Kenyan customer, a system that only takes cards is a system that waits to be paid. Our Kenyan products take M-Pesa, and WakiliNivo reads a firm's M-Pesa statement and matches each payment to the right fee note.",
      },
      {
        heading: "Websites: having one is normal. Keeping it safe is the work.",
        paragraphs: [
          "A 2025 Clutch survey found that 83% of US small businesses now have a website, up from 64% in 2018, while 17% still have none [5].",
          "Launching a site is no longer the hard part. Looking after it is. Patchstack counted 7,966 new security vulnerabilities in the WordPress ecosystem in 2024, 34% more than in 2023. 96% were in plugins, and 33% were not fixed by the time they were made public [6].",
        ],
        take: "A website is not finished on launch day. Updates, backups and someone watching for problems are what stop it becoming a liability. That is the whole job of our Care Plans.",
      },
      {
        heading: "In Kenya, protecting personal data is the law",
        paragraphs: [
          "Kenya's Data Protection Act, 2019 sets out how personal data must be handled, and requires organisations that process it to register with the Office of the Data Protection Commissioner [7][8].",
          "Very small organisations, with annual turnover below KSh 5 million and fewer than ten employees, are exempt from registering. The exemption does not cover a list of sectors that includes faith-based and religious institutions, health, education, hospitality and financial services, so a church or school must register whatever its size [8].",
        ],
        take: "Software for churches, clinics, schools and law firms holds exactly this kind of data. Access rules, an audit trail and tested backups belong in the first version, not in the fix after a breach.",
      },
      {
        heading: "What we take from all this",
        paragraphs: ["Across these very different organisations, the same few lessons keep coming up."],
        bullets: [
          "Start with the job that eats the most hours, such as the volunteer roster, the court diary or chasing payments, not with a list of features.",
          "Choose tools your team can run without IT: hosted, backed up, and with a person to call when something breaks.",
          "In Kenya, plan for M-Pesa and the Data Protection Act from the first day.",
          "Add AI where the data is already in one place and correct.",
        ],
      },
    ],
    closing:
      "If your team still runs on spreadsheets and WhatsApp groups, tell us which job hurts most. We will tell you honestly whether a tool you can buy today will do, or whether it is worth building something.",
    references: [
      {
        title: "Pushpay's 2025 State of Church Tech Report reveals digital tools are strengthening faith, fueling connection and shaping the future of ministry",
        publisher: "Pushpay, via GlobeNewswire",
        date: "30 April 2025",
        url: "https://www.globenewswire.com/news-release/2025/04/30/3071371/0/en/Pushpay-s-2025-State-of-Church-Tech-Report-Reveals-Digital-Tools-are-Strengthening-Faith-Fueling-Connection-and-Shaping-the-Future-of-Ministry.html",
      },
      {
        title: "Nonprofits build for what's next: 2026 Nonprofit Standards benchmarking report",
        publisher: "BDO USA",
        date: "October 2026",
        url: "https://www.bdo.com/insights/press-releases/nonprofits-build-for-whats-next-2026-nonprofit-standards-a-benchmarking-report",
      },
      {
        title: "Clio releases 2025 Legal Trends for Solo and Small Law Firms report",
        publisher: "Clio",
        date: "8 May 2025",
        url: "https://www.clio.com/about/press/legal-trends-solo-small-law-firms-2025/",
      },
      {
        title: "Mobile money hits 53.4 million accounts (Communications Authority of Kenya sector statistics)",
        publisher: "The Star, Kenya",
        date: "22 June 2026",
        url: "https://www.the-star.co.ke/sasa/technology/2026-06-22-mobile-money-hits-534-million-accounts",
      },
      {
        title: "Clutch report: no-code tools fuel website growth, yet 17% of small businesses are still offline",
        publisher: "Clutch, via Business Wire",
        date: "21 August 2025",
        url: "https://www.businesswire.com/news/home/20250821848152/en/Clutch-Report-No-Code-Tools-Fuel-Website-Growth-Yet-17-of-Small-Businesses-are-Still-Offline",
      },
      {
        title: "State of WordPress Security in 2025",
        publisher: "Patchstack",
        date: "2025",
        url: "https://patchstack.com/whitepaper/state-of-wordpress-security-in-2025/",
      },
      {
        title: "The Data Protection Act, No. 24 of 2019",
        publisher: "Kenya Law",
        date: "2019",
        url: "https://new.kenyalaw.org/akn/ke/act/2019/24",
      },
      {
        title: "Frequently asked questions: registration of data controllers and data processors",
        publisher: "Office of the Data Protection Commissioner, Kenya",
        date: "Accessed 23 December 2026",
        url: "https://www.odpc.go.ke/faqs/",
      },
    ],
  },
];

export const getInsight = (slug: string) => insights.find((i) => i.slug === slug);

export const formatInsightDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
