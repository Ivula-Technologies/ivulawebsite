/**
 * Copy for the /security-solutions page.
 *
 * Software Ivula builds for security companies, one solution per service line
 * they already sell (from the security firm pitch, Nov 2026). It names no
 * client and gives no prices: there's no published price list yet.
 */

export const securityLead = {
  eyebrow: "Start here",
  title: "A service and maintenance system",
  description:
    "Technicians get a job-card app on their phones. You get maintenance contracts with reminders before anything falls due, M-Pesa billing and a monthly report that goes to each client automatically.",
  points: [
    "Job cards with checklists, photos and the client's signature",
    "Maintenance contracts with reminders before visits fall due",
    "M-Pesa payment requests and paid status in one place",
    "A monthly report sent to each client automatically",
  ],
} as const;

export const securityServiceLines = [
  {
    id: "cctv",
    title: "IP CCTV",
    description:
      "A register of every camera, recorder and IP address, install job cards with a photo of each camera view, and a way for clients to report faults or request footage from their phone.",
  },
  {
    id: "access",
    title: "Access control",
    description:
      "A visitor and gate-pass app with QR codes, staff attendance reports from fingerprint and face readers, and a register of every card and tag issued, so a lost card is blocked in seconds.",
  },
  {
    id: "fire",
    title: "Fire alarms",
    description:
      "Service schedules, digital inspection checklists, signed service certificates emailed to the client, and reminders before anything falls due.",
  },
  {
    id: "fence",
    title: "Electric fences",
    description:
      "Inspection checklists for voltage, earthing and vegetation, reminders to replace energisers and batteries, and fault call-outs logged with photos and location.",
  },
  {
    id: "monitoring",
    title: "Monitoring and guard patrols",
    description:
      "A control room log with response times, a guard patrol app with QR checkpoints, incident photos and an SOS button, and a monthly report for each client.",
  },
  {
    id: "business",
    title: "Quotes, website and client portal",
    description:
      "A website that brings in jobs, quotes clients approve and sign online, maintenance contracts paid by M-Pesa, and a portal where clients see their own sites.",
  },
] as const;

export const securityAudiences = [
  {
    title: "Security installers",
    description:
      "CCTV, access control, fire alarm and electric fence companies that service the systems they install.",
  },
  {
    title: "Guarding companies",
    description:
      "Firms that run guards across many client sites and still rely on paper occurrence books.",
  },
  {
    title: "Monitoring centres",
    description:
      "Control rooms that need a clear record of every alarm, every response and how long it took.",
  },
] as const;

export const securitySteps = [
  {
    title: "See it working",
    description:
      "We walk you through a clickable demo built for the services you already sell.",
  },
  {
    title: "Pilot on your sites",
    description:
      "We set up the system on a few of your current client sites, so your team uses it on real jobs.",
  },
  {
    title: "Roll out and support",
    description:
      "Once it works for you, we add the rest of your sites and your team, with training and support.",
  },
] as const;
