import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  FileText,
  MapPin,
  MessageSquare,
  PenLine,
  Search,
  Smartphone,
  KeyRound,
} from "lucide-react";

/**
 * Small Business Website package for US owners.
 * All offer details live here so the price and terms can be changed in one place.
 */
export const websitePackage = {
  name: "Small Business Website",
  /** One-time build price in USD. */
  price: 799,
  /** Share of the price paid up front; the rest is due at launch. */
  depositPercent: 50,
  pages: 5,
  businessDays: 10,
  revisionRounds: 2,
  /** Lowest Care Plan price for hosting after launch (see lib/care-plans.ts). */
  hostingFrom: 49,
  features: [
    "Up to 5 pages, designed around your brand",
    "Looks right on phones, tablets and desktops",
    "Quote or contact form sent straight to your inbox",
    "Tap-to-call and tap-to-text buttons",
    "Google Business Profile and Maps connected",
    "On-page SEO for your town and services",
    "We write the words from a short questionnaire",
    "Live in 10 business days, with 2 rounds of changes",
  ],
} as const;

/** WhatsApp line for US owners who prefer to chat. International format. */
export const whatsapp = {
  display: "+254 743 761 460",
  href: "https://wa.me/254743761460",
} as const;

export const websiteIncluded: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Smartphone,
    title: "Built for phones first",
    description:
      "Most of your customers find you on their phone. Every page is designed for a small screen, then scaled up.",
  },
  {
    icon: PenLine,
    title: "We write it for you",
    description:
      "Answer a short questionnaire and send a few photos. We turn it into clear, friendly copy you approve.",
  },
  {
    icon: MessageSquare,
    title: "Leads in your inbox",
    description:
      "A quote or contact form that emails you every enquiry, plus buttons to call or text you in one tap.",
  },
  {
    icon: MapPin,
    title: "Found on Google Maps",
    description:
      "We connect your Google Business Profile so your site, hours and reviews show up together.",
  },
  {
    icon: Search,
    title: "Local SEO basics",
    description:
      "Page titles, descriptions and headings written for the services you offer and the towns you serve.",
  },
  {
    icon: BarChart3,
    title: "Visitor stats",
    description:
      "Google Analytics set up from day one, so you can see how many people visit and where they come from.",
  },
  {
    icon: KeyRound,
    title: "You own it",
    description:
      "Your domain, your content and your site files are yours. Host with us or take everything elsewhere.",
  },
  {
    icon: FileText,
    title: "Fixed price, in writing",
    description:
      "One price agreed before we start. No hourly billing and no surprise invoices.",
  },
];

export const websiteFor = [
  "Contractors and trades",
  "Cleaning services",
  "Salons and barbers",
  "Restaurants and cafés",
  "Landscapers",
  "Auto shops",
  "Fitness coaches",
  "Local retailers",
] as const;

export const websiteAddOns = [
  { name: "Extra page", price: "$79 each" },
  { name: "Online booking set-up", price: "$149" },
  { name: "Small online store, up to 20 products", price: "from $399" },
] as const;

export const websiteSteps = [
  {
    title: "Book a free call",
    description:
      "Tell us about your business on a 20-minute call, WhatsApp or the form below. We reply within one business day.",
  },
  {
    title: "We design and write",
    description:
      "After the deposit, we send a questionnaire, then a first version of your site to review within a week.",
  },
  {
    title: "Launch",
    description:
      "Two rounds of changes, then your site goes live on your domain and the balance is due.",
  },
] as const;

export const websiteFaqs = [
  {
    question: "What do I need to give you?",
    answer:
      "Your logo if you have one, a few photos of your work, and about 15 minutes to answer our questionnaire. We write the rest and you approve every page.",
  },
  {
    question: "How does payment work?",
    answer:
      "Half to start and half at launch, by secure card payment link. The price is fixed and agreed in writing before we begin.",
  },
  {
    question: "Do I need a domain name?",
    answer:
      "If you already have one, we use it. If not, we help you register one in your own name, so it always belongs to you.",
  },
  {
    question: "Where is my site hosted?",
    answer:
      "You choose. Our Care Plans host and look after your site from $49 a month, or we hand you the files to host anywhere you like.",
  },
  {
    question: "What if I want changes after launch?",
    answer:
      "Small edits are included in the Growth Care Plan each month. Bigger changes, like new pages or features, are quoted before we start.",
  },
  {
    question: "I only have a Facebook page. Is that enough to start?",
    answer:
      "Yes. Many of our clients start with just a Facebook page or a Google listing. We use what you have and build from there.",
  },
  {
    question: "Where are you based?",
    answer:
      "Ivula is a software studio in Nairobi, Kenya. We work with US clients by email, WhatsApp and video call, and reply within one business day.",
  },
] as const;
