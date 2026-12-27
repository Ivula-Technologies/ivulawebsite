/**
 * Central site configuration.
 * Swap brand details, contact info, and navigation here.
 */
export const site = {
  name: "Ivula Technologies",
  shortName: "Ivula",
  tagline: "Building Solutions. Solving Problems.",
  description:
    "Ivula Technologies builds and runs its own SaaS products (Canopy, ShelfKeeper, ProposalKit, WakiliNivo and ChatDuka) and designs, builds and hosts custom software for startups and growing businesses.",
  url: "https://www.ivulatechnologies.com",
  origin: "Founded in Nairobi in 2022 · Building for the world",
  contact: {
    email: "info@ivulatechnologies.com",
    /** Bius's WhatsApp, shown as +254 743 761 460. */
    whatsapp: "254743761460",
    whatsappLabel: "+254 743 761 460",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/ivula-technologies-ltd",
  },
  /**
   * Lead capture. The site is a static export, so the project brief form
   * posts to a third-party form endpoint (e.g. Formspree, Web3Forms, Basin).
   * Set NEXT_PUBLIC_LEAD_FORM_ENDPOINT at build time to enable it; without
   * it the form falls back to opening a pre-filled email.
   */
  leadFormEndpoint: process.env.NEXT_PUBLIC_LEAD_FORM_ENDPOINT ?? "",
  /**
   * Bius's Google Calendar booking page (an appointment schedule, which adds
   * a Google Meet link to every booking). Every Ivula app links to /book on
   * this site, and /book embeds this page. Without it, /book falls back to
   * an email request. Set it at build time:
   *   NEXT_PUBLIC_BOOKING_URL=https://calendar.app.google/... npm run build
   */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
  /** Founder profile, shown in the homepage founder section. */
  founder: {
    name: "Bius Michael Joseph",
    firstName: "Bius",
    role: "Founder & CEO",
    photo: "/team/bius-portrait-4x5.webp",
    linkedin: "",
  },
  hosting: "https://hosting.ivulatechnologies.com",
  canopy: {
    home: "https://canopy.ivulatechnologies.com",
    signup: "https://canopy.ivulatechnologies.com/signup",
    login: "https://canopy.ivulatechnologies.com/login",
  },
} as const;

export const mainNav = [
  { title: "Products", href: "/products" },
  { title: "Work", href: "/work" },
  { title: "Services", href: "/services" },
  { title: "Hosting", href: "/hosting" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
] as const;

export const footerNav = {
  Products: [
    { title: "Ivula Canopy", href: "/products/canopy" },
    { title: "ShelfKeeper", href: "/products/shelfkeeper" },
    { title: "ProposalKit", href: "/products/proposalkit" },
    { title: "WakiliNivo", href: "/products/wakilinivo" },
    { title: "ChatDuka", href: "/products/chatduka" },
  ],
  Services: [
    { title: "Ivula Studio", href: "/services" },
    { title: "Small business websites", href: "/websites" },
    { title: "Digital Health", href: "/digital-health" },
    { title: "Starlink for schools", href: "/starlink" },
    { title: "Security solutions", href: "/security-solutions" },
    { title: "Care Plans", href: "/care-plans" },
    { title: "Ivula Hosting", href: "/hosting" },
    { title: "All pricing", href: "/pricing" },
    { title: "Order hosting", href: "https://hosting.ivulatechnologies.com" },
  ],
  Company: [
    { title: "About Ivula", href: "/about" },
    { title: "Our work", href: "/work" },
    { title: "Insights", href: "/insights" },
    { title: "Roadmap", href: "/roadmap" },
    { title: "Meet the founder", href: "/about#founder" },
    { title: "FAQ", href: "/contact#faq" },
    { title: "Contact", href: "/contact" },
    { title: "Book a call", href: "/book/" },
    { title: "LinkedIn", href: site.social.linkedin },
  ],
} as const;

/** wa.me link with an optional pre-typed message. */
export const whatsappHref = (message = "Hi Ivula, I'd like to talk about a project.") =>
  `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;

/** Convenience helpers for CTA links used across the site. */
export const cta = {
  projectHref: "/contact#brief",
  projectLabel: "Get a free estimate",
  workHref: "/work",
  workLabel: "View selected work",
  canopyHref: site.canopy.home,
  canopyLabel: "Explore Canopy",
  trialHref: site.canopy.signup,
  trialLabel: "Start Canopy free",
  signInHref: site.canopy.login,
  demoHref: `mailto:${site.contact.email}?subject=${encodeURIComponent(
    "Ivula Canopy demo request"
  )}`,
  demoLabel: "Request a Canopy demo",
  bookHref: "/book/",
  bookLabel: "Book a call",
  mailto: `mailto:${site.contact.email}`,
  projectMailto: `mailto:${site.contact.email}?subject=${encodeURIComponent(
    "Custom software project enquiry"
  )}`,
  partnershipMailto: `mailto:${site.contact.email}?subject=${encodeURIComponent(
    "Partnership conversation"
  )}`,
} as const;
