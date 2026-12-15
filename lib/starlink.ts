/**
 * Copy for the /starlink page.
 *
 * The pitch Bius settled on (Dec 2026): connect schools outside the counties
 * where Starlink is full, with Code Joy Academy lessons on top, and invite
 * pilot schools, sponsors and setup partners.
 *
 * Kept out on purpose: Starlink prices (they change, and Starlink sets them),
 * a list of open or full counties (it changes; we check each address), and any
 * claim to be an authorised Starlink reseller or partner. Add those only once
 * they are confirmed.
 */

export const starlinkOffers = [
  {
    id: "connect",
    eyebrow: "Get connected",
    title: "Starlink internet where fibre doesn't reach",
    description:
      "We check that Starlink is taking new customers at your address, help you choose the kit and plan, and arrange installation and support so the connection keeps working.",
    points: [
      "Coverage checked at your address before anyone pays",
      "Help choosing the right kit and plan",
      "Installation and setup arranged for you",
      "Someone to call when something stops working",
    ],
  },
  {
    id: "lessons",
    eyebrow: "Learn with it",
    title: "Real digital lessons on top of the connection",
    description:
      "A connection on its own changes little. Through Code Joy Academy, our coding school, learners get coding and digital skills lessons that use the internet you now have.",
    points: [
      "Coding and digital skills lessons from Code Joy Academy",
      "Lessons planned with your teachers and timetable",
      "Online classes a connected school can join",
      "Software from Ivula where the school needs it",
    ],
  },
] as const;

export const starlinkAudiences = [
  {
    title: "Schools",
    description:
      "Schools with no fibre nearby, in counties where Starlink still takes new customers. This is where we're starting.",
  },
  {
    title: "Clinics and small businesses",
    description:
      "Teams outside town that need a dependable connection to run, and want help getting it set up properly.",
  },
  {
    title: "Sponsors and funders",
    description:
      "Organisations that want to put a school online. Covering one school's first year is enough to start.",
  },
] as const;

export const starlinkSteps = [
  {
    title: "Check coverage",
    description:
      "Starlink isn't taking new customers in some counties, including Nairobi, because the network there is full. We confirm your site is open before anything is ordered.",
  },
  {
    title: "Plan and cost it",
    description:
      "We set out the kit, the monthly plan and the lessons, so you or your sponsor know the full cost before you commit.",
  },
  {
    title: "Install and teach",
    description:
      "The connection goes in, and Code Joy lessons start on top of it, with support after that.",
  },
] as const;

export const starlinkAsks = [
  "A school ready to pilot it",
  "Sponsors or funders to cover a school's first year",
  "Partners on the ground for setup and support",
] as const;
