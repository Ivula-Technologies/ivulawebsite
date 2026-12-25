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
    slug: "easter-volunteers-2027",
    title: "More people are coming back. Is your volunteer team ready for Easter?",
    description:
      "Volunteering in America has bounced back, church attendance is rising and pastors are stretched. With Easter on 28 March 2027, here is what the latest data says about getting a volunteer team ready, with every source linked.",
    published: "2027-01-04",
    readingMinutes: 5,
    tags: ["Churches", "Nonprofits", "Volunteers"],
    intro: [
      "Easter falls on 28 March in 2027. For most churches it is the busiest Sunday of the year: extra services, more first-time guests, and more volunteers needed at the door, in the kids' rooms and in the car park than on any ordinary week.",
      "January is when that roster gets built, or does not. So we looked at the most recent research on volunteering and church life to see what churches and nonprofits are working with going into 2027. Every figure links to its source at the bottom of the page.",
    ],
    sections: [
      {
        heading: "Volunteering has bounced back",
        paragraphs: [
          "AmeriCorps and the US Census Bureau found that 75.7 million people, more than 28% of Americans, formally volunteered through an organisation between September 2022 and September 2023. That is about five percentage points above the historic low recorded in 2021 [1].",
          "Those volunteers gave an estimated 4.99 billion hours, worth more than $167.2 billion [1]. More than half of Americans, 54%, also helped neighbours informally [2].",
        ],
        take: "The people are there. The hard part is asking them in a way that is easy to say yes to: a specific slot, a clear time, and a reminder before the day.",
      },
      {
        heading: "Attendance is rising, so Sundays need more hands",
        paragraphs: [
          "Barna and Gloo's State of the Church research estimated weekly church attendance in the United States at 32% in early 2025, up from 28% in 2024 [3].",
          "More people in the building is good news, and it is also more coffee to pour, more children to check in and more seats to find. A roster that just about worked last Easter may come up short this one.",
        ],
      },
      {
        heading: "Pastors are already stretched",
        paragraphs: [
          "In Lifeway Research's 2025 survey of 1,516 evangelical and Black Protestant pastors in the US, 57% said their role is frequently overwhelming, and 47% often feel the demands of ministry are greater than they can handle [4].",
          "Pushpay's 2025 church technology report found that communication is the area leaders most want technology to improve, named by 51% of them [5]. In many churches, filling the Easter roster still means one person sending group texts and keeping track of the replies by hand.",
        ],
        take: "Every hour a pastor or administrator spends chasing volunteers is an hour not spent on people. That is the job we built Ivula Canopy to take off their desk: volunteers pick open slots from a link, get reminders, and the team is told when a spot opens up.",
      },
      {
        heading: "A January checklist for Easter",
        paragraphs: ["Twelve weeks is enough time if the work starts now."],
        bullets: [
          "List every Easter service and event, and every role each one needs, before asking anyone.",
          "Ask for specific slots, not general help. \"Greeter, 9:00 to 10:30 on Easter Sunday\" gets more yeses than \"Can you serve at Easter?\"",
          "Invite last year's volunteers first, then people who have started attending since.",
          "Send reminders a week before and the day before, and give people an easy way to say they can no longer come.",
          "After Easter, thank every volunteer by name. It is the cheapest way to make sure they say yes next year.",
        ],
      },
    ],
    closing:
      "If your Easter roster still lives in a spreadsheet and a group chat, Ivula Canopy can help. Churches can try it free for 14 days with no card, and founding churches get 50% off for their first 12 months.",
    references: [
      {
        title: "Volunteering and Civic Life in America: 2023 headline report",
        publisher: "AmeriCorps",
        date: "December 2024",
        url: "https://americorps.gov/sites/default/files/document/2025-01/CEV2023_HeadlineReport_12192024_508.pdf",
      },
      {
        title: "More than 75.7 million people volunteered in America, AmeriCorps reports",
        publisher: "AmeriCorps",
        date: "19 November 2024",
        url: "https://americorps.gov/newsroom/press-release/more-757-million-people-volunteered-america-americorps-reports",
      },
      {
        title: "New shifts in church engagement trends (State of the Church 2025)",
        publisher: "Barna Group and Gloo",
        date: "13 March 2025",
        url: "https://gloo.com/press/releases/new-shifts-in-church-engagement-trends",
      },
      {
        title: "Pastors remain committed to the pulpit",
        publisher: "Lifeway Research",
        date: "29 May 2025",
        url: "https://news.lifeway.com/2025/05/29/pastors-remain-committed-to-the-pulpit/",
      },
      {
        title: "Pushpay's 2025 State of Church Tech Report reveals digital tools are strengthening faith, fueling connection and shaping the future of ministry",
        publisher: "Pushpay, via GlobeNewswire",
        date: "30 April 2025",
        url: "https://www.globenewswire.com/news-release/2025/04/30/3071371/0/en/Pushpay-s-2025-State-of-Church-Tech-Report-Reveals-Digital-Tools-are-Strengthening-Faith-Fueling-Connection-and-Shaping-the-Future-of-Ministry.html",
      },
    ],
  },
  {
    slug: "freelancers-getting-paid-2027",
    title: "Freelancers are earning more than ever. Getting paid on time is still the hard part.",
    description:
      "Independent work in the US is bigger than ever, yet most freelancers are paid late at least some of the time. Here is what the latest data and the new state laws say, and how a clear proposal and contract up front helps, with every source linked.",
    published: "2027-01-04",
    readingMinutes: 5,
    tags: ["Freelancers", "Consultants", "Small business"],
    intro: [
      "January is when many freelancers and consultants line up the year's work: new clients, new proposals, new rates. It is also when last year's unpaid invoices are still sitting there.",
      "We read the most recent research on independent work in the United States to see where freelancers stand going into 2027, and what helps them get paid. Every figure links to its source at the bottom of the page.",
    ],
    sections: [
      {
        heading: "Independent work is big, and growing",
        paragraphs: [
          "MBO Partners' 2025 State of Independence study counted more than 72 million Americans working independently, and 5.6 million independent professionals earning over $100,000 a year, 19% more than in 2024 [1].",
          "Upwork's 2025 research found that 28% of US skilled knowledge workers, about 20 million people, now freelance, and that they earned a combined $1.5 trillion in 2024. Those who earn only through freelancing reported a median income of $85,000, against $80,000 for full-time employees [2].",
        ],
      },
      {
        heading: "Getting paid on time is not guaranteed",
        paragraphs: [
          "In Remote's 2025 contractor management research, 85% of freelancers said their invoices are paid late at least some of the time, and just over 21% are paid late, or not at all, more than half the time [3].",
          "An analysis of invoices from more than 100,000 freelancers on the Bonsai platform, reported by MediaPost, found that 29% of freelance invoices were paid at least a day late [4].",
        ],
        take: "Late payment usually starts before the invoice. When scope, price, due dates and a deposit are agreed in writing before work begins, there is far less to argue about at the end.",
      },
      {
        heading: "The law is starting to back written agreements",
        paragraphs: [
          "Since 28 August 2024, New York State's Freelance Isn't Free Act has required clients to give freelancers a written contract for work worth $800 or more over 120 days. The contract must set out the scope, the rate, how payment will be made and when it is due. Without a due date, payment is due within 30 days of the work being finished [5].",
          "Illinois' Freelance Worker Protection Act, in force since 1 July 2024, sets the same kind of rules for work worth $500 or more in a 120-day period, with payment due within 30 days if the contract gives no date [6].",
        ],
        take: "Even where the law does not require it, a signed agreement with a clear due date is the strongest thing a freelancer can have when a payment is late.",
      },
      {
        heading: "What helps freelancers get paid",
        paragraphs: ["The same few habits come up again and again."],
        bullets: [
          "Put scope, price and payment terms in writing before any work starts, and get it signed.",
          "Ask for a deposit up front. A client who pays a deposit has already committed.",
          "Set a clear due date on every invoice. In New York and Illinois, 30 days is the fallback when none is agreed.",
          "Follow up politely and early, a few days after sending, rather than waiting until payment is overdue.",
          "Keep every proposal, contract and signature in one place, so the record is easy to find if there is a dispute.",
        ],
      },
    ],
    closing:
      "We built ProposalKit for exactly this: one link where a client reads your proposal, signs the agreement and pays the deposit. If you would rather have something built for the way your business works, tell us about it.",
    references: [
      {
        title: "MBO Partners by Beeline releases 15th annual State of Independence study",
        publisher: "Beeline",
        date: "9 September 2025",
        url: "https://www.beeline.com/news/mbo-partners-by-beeline-releases-15th-annual-state-of-independence-study",
      },
      {
        title: "Upwork study finds 1 in 4 U.S. skilled knowledge workers now work independently, generating $1.5 trillion in earnings",
        publisher: "Upwork",
        date: "23 April 2025",
        url: "https://investors.upwork.com/news-releases/news-release-details/upwork-study-finds-1-4-us-skilled-knowledge-workers-now-work",
      },
      {
        title: "Reversing late payment culture",
        publisher: "Remote",
        date: "19 February 2025",
        url: "https://remote.com/blog/contractor-management/reversing-late-payment-culture",
      },
      {
        title: "Payments to agencies and freelancers increasingly delayed",
        publisher: "MediaPost",
        date: "2 June 2026",
        url: "https://mediapost.com/publications/article/415441/payments-to-agencies-freelancers-increasingly-del.html",
      },
      {
        title: "Sen. Gounardes joins elected officials and advocates to celebrate implementation of his Freelance Isn't Free law",
        publisher: "New York State Senate",
        date: "28 August 2024",
        url: "https://www.nysenate.gov/newsroom/press-releases/2024/andrew-gounardes/sen-gounardes-joins-elected-officials-advocates",
      },
      {
        title: "Freelance Worker Protection Act takes effect",
        publisher: "Illinois Department of Labor",
        date: "9 July 2024",
        url: "https://labor.illinois.gov/news/press-release.30201.html",
      },
    ],
  },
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

/** Today's date in East Africa Time (UTC+3), as YYYY-MM-DD. */
const buildDayEAT = () => new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString().slice(0, 10);

/**
 * Articles whose publish date has arrived, newest first. The site is a static
 * export, so an article dated in the future stays hidden (off the index, the
 * sitemap and its own page) until a build runs on or after that date.
 */
export const publishedInsights = insights
  .filter((i) => i.published <= buildDayEAT())
  .sort((a, b) => b.published.localeCompare(a.published));

export const getInsight = (slug: string) => publishedInsights.find((i) => i.slug === slug);

export const formatInsightDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
