import type { LucideIcon } from "lucide-react";
import { Rocket, ShieldCheck, Server } from "lucide-react";
import type { ProductStatus } from "@/lib/products";

/**
 * The three ways to buy from Ivula besides the products: custom builds,
 * managed care for an existing site, and self-serve hosting.
 */
export interface Offer {
  slug: "studio" | "care-plans" | "hosting";
  icon: LucideIcon;
  name: string;
  status: ProductStatus;
  audience: string;
  price: string;
  priceNote: string;
  description: string;
  points: string[];
  href: string;
  cta: string;
}

export const offers: Offer[] = [
  {
    slug: "studio",
    icon: Rocket,
    name: "Ivula Studio",
    status: "live",
    audience: "Founders and growing businesses",
    price: "From $7,500",
    priceNote: "Fixed price, 50% to start",
    description:
      "The team behind our products builds yours: a SaaS MVP, an AI automation or an internal tool, scoped and priced up front.",
    points: [
      "Free written estimate within one business day",
      "Working software to review every week",
      "You own all the code, designs and accounts",
    ],
    href: "/services",
    cta: "Start a project",
  },
  {
    slug: "care-plans",
    icon: ShieldCheck,
    name: "Ivula Care Plans",
    status: "live",
    audience: "Small businesses with a website",
    price: "From $49/mo",
    priceNote: "Per site, no long-term contract",
    description:
      "Managed hosting, updates, backups, security and a team on call for edits, so your website is never the thing that breaks.",
    points: [
      "Free migration from your current host",
      "Daily off-site backups and uptime monitoring",
      "Monthly edit hours on Growth and Commerce",
    ],
    href: "/care-plans",
    cta: "See care plans",
  },
  {
    slug: "hosting",
    icon: Server,
    name: "Ivula Hosting",
    status: "early-access",
    audience: "Do-it-yourself site owners",
    price: "KES 3,999/yr",
    priceNote: "Hosting and a .co.ke or .com domain, paid by M-Pesa",
    description:
      "Fast cPanel hosting with free SSL, email and one-click WordPress, at the same honest price every year you renew.",
    points: [
      "cPanel, free SSL and business email",
      "One-click WordPress and daily backups",
      "Pay once a year by M-Pesa, same price at renewal",
    ],
    href: "/hosting",
    cta: "See hosting plans",
  },
];

export interface HostingPlan {
  name: string;
  note: string;
  /** Yearly price in KES, VAT included. Renews at the same price. */
  price: string;
  sites: number;
  disk: string;
  email: string;
  /** Domain ending(s) included, if any. */
  domain?: string;
  migration: string;
  support: string;
  featured?: boolean;
}

/**
 * Ivula Hosting plans, exactly as on hosting.ivulatechnologies.com (Boche repo,
 * site/index.html and README). Hosting is sold in KES with M-Pesa only; US
 * visitors are pointed to Care Plans.
 */
export const hostingPlans: HostingPlan[] = [
  {
    name: "Hosting + domain",
    note: "Starter hosting and a new domain",
    price: "KES 3,999",
    sites: 1,
    disk: "5 GB",
    email: "5",
    domain: ".co.ke or .com",
    migration: "1 site",
    support: "Email, 1 business day",
    featured: true,
  },
  {
    name: "Starter",
    note: "For one website, with a domain you already own",
    price: "KES 2,999",
    sites: 1,
    disk: "5 GB",
    email: "5",
    migration: "1 site",
    support: "Email, 1 business day",
  },
  {
    name: "Business",
    note: "For a few sites and a team on email",
    price: "KES 4,999",
    sites: 3,
    disk: "15 GB",
    email: "25",
    migration: "All sites",
    support: "Email, 1 business day",
  },
  {
    name: "Pro",
    note: "For agencies, schools and NGOs",
    price: "KES 9,999",
    sites: 10,
    disk: "30 GB",
    email: "Unlimited",
    migration: "All sites",
    support: "Priority",
  },
];

/** Domain prices on hosting.ivulatechnologies.com, per year. */
export const domainPrices = [
  { ending: ".co.ke", price: "KES 1,200" },
  { ending: ".com", price: "KES 2,100" },
] as const;

export const hostingIncluded = [
  "cPanel control panel",
  "Free SSL certificates",
  "Business email",
  "Daily backups",
  "One-click WordPress",
  "Isolated accounts",
  "Cloudflare in front",
  "99.9% uptime target",
  "Node.js apps",
  "Same price when you renew",
] as const;
