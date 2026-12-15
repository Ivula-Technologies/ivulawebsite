/**
 * Copy for the /digital-health page.
 *
 * Describes the kinds of health software Ivula builds. It names no partner
 * products and claims no deployments: add partner names and results here once
 * a partnership is agreed.
 */

export const healthSolutions = [
  {
    id: "records",
    eyebrow: "Shared patient records",
    title: "One record the care team and the patient can both follow",
    description:
      "Every visit, test result and medicine change sits on one timeline. The next doctor sees what changed and why, and the patient can check their own treatment plan between visits.",
    points: [
      "Medicine history with every start, stop and dose change",
      "Patients see their own record and current medicines",
      "Access by role for doctors, nurses and community health workers",
      "Built for phones and patchy connections",
    ],
  },
  {
    id: "education",
    eyebrow: "Health education videos",
    title: "The right video, sent to the right patient on WhatsApp",
    description:
      "A library of short videos on conditions, medicines and aftercare, reviewed by clinicians. A doctor or nurse picks what a patient needs and sends it by WhatsApp or email in a few taps.",
    points: [
      "Videos sorted by condition, medicine and language",
      "Send from the clinic dashboard by WhatsApp or email",
      "See which videos each patient has opened",
      "Set up so the provider covers the cost, not the patient",
    ],
  },
] as const;

export const healthAudiences = [
  {
    title: "Clinics and medical centres",
    description:
      "Keep patient histories in one place and send aftercare advice that patients actually watch.",
  },
  {
    title: "Hospitals",
    description:
      "Give departments one view of a patient's medicines, and cut repeat explanations at discharge.",
  },
  {
    title: "Health NGOs and programmes",
    description:
      "Follow people across community health workers and facilities, and reach them with education at scale.",
  },
] as const;

export const healthPrinciples = [
  {
    title: "Privacy first",
    description:
      "Access by role, consent recorded with the patient, and a log of who opened each record.",
  },
  {
    title: "Kenya's data rules from day one",
    description:
      "We plan each system around the Data Protection Act and your facility's own policies before we write code.",
  },
  {
    title: "Works with what you have",
    description:
      "Where your current system offers a way in, we connect to it rather than asking staff to type things twice.",
  },
  {
    title: "Pilot before rollout",
    description:
      "We start with one team or one clinic, measure what changes, and only then grow.",
  },
] as const;

export const healthSteps = [
  {
    title: "Map the care journey",
    description:
      "We sit with your clinicians and patients to see where information gets lost between visits.",
  },
  {
    title: "Pilot with one team",
    description:
      "A working version for one clinic or programme, with real feedback in weeks, not months.",
  },
  {
    title: "Roll out and support",
    description:
      "Training, hosting and ongoing support as more teams and facilities come on board.",
  },
] as const;
