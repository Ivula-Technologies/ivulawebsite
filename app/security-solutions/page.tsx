import type { Metadata } from "next";
import Link from "next/link";
import { withShare } from "@/lib/seo";
import {
  ArrowRight,
  Briefcase,
  CalendarClock,
  Cctv,
  Check,
  Flame,
  KeyRound,
  Mail,
  Radar,
  Wrench,
  Zap,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppLogo } from "@/components/shared/whatsapp";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { Magnetic } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";
import {
  securityAudiences,
  securityLead,
  securityServiceLines,
  securitySteps,
} from "@/lib/security";
import { cta, site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = withShare({
  title: "Software for Security Companies",
  description:
    "Ivula builds software for security companies in Kenya: a service and maintenance system with job cards and M-Pesa billing, plus tools for CCTV, access control, fire alarms, electric fences and guard patrols.",
  alternates: { canonical: "/security-solutions" },
});

const securityMailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(
  "Security software enquiry"
)}`;

const securityWhatsapp = whatsappHref(
  "Hi Ivula, I'd like to see your software for security companies."
);

const lineIcons = {
  cctv: Cctv,
  access: KeyRound,
  fire: Flame,
  fence: Zap,
  monitoring: Radar,
  business: Briefcase,
} as const;

export default function SecuritySolutionsPage() {
  return (
    <>
      <PageHero
        video="servers"
        eyebrow="Security solutions"
        title={
          <>
            Software that runs your security company{" "}
            <span className="text-gradient">site by site.</span>
          </>
        }
        description="Ivula builds software for security companies: job cards and maintenance contracts for your technicians, and a tool for each service you already sell, from CCTV and access control to fire alarms, electric fences and guard patrols."
      >
        <Magnetic>
          <Button asChild variant="gradient" size="xl">
            <Link href={`${cta.bookHref}?about=security`}>
              Book a demo <ArrowRight className="size-4" />
            </Link>
          </Button>
        </Magnetic>
        <Button asChild variant="outline" size="xl">
          <a href="#services">See the solutions</a>
        </Button>
      </PageHero>

      {/* Lead offer */}
      <section className="py-16 md:py-24">
        <div className="container-wide">
          <Reveal direction="up">
            <SpotlightCard className="mx-auto flex max-w-5xl flex-col gap-8 rounded-3xl border border-cyan-500/30 bg-card p-8 shadow-glow sm:p-10 md:flex-row">
              <div className="flex flex-col gap-4 md:w-1/2">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-navy-900 text-white dark:bg-white dark:text-navy-900">
                  <Wrench className="size-6" />
                </span>
                <span className="text-sm font-semibold uppercase tracking-wide text-cyan-600 dark:text-cyan-400">
                  {securityLead.eyebrow}
                </span>
                <h2 className="font-display text-2xl font-bold sm:text-3xl">
                  {securityLead.title}
                </h2>
                <p className="text-muted-foreground">{securityLead.description}</p>
              </div>
              <ul className="flex flex-col justify-center gap-3 md:w-1/2">
                {securityLead.points.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <Check className="mt-0.5 size-5 shrink-0 text-cyan-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      {/* Service lines */}
      <section
        id="services"
        className="scroll-mt-20 border-t border-border bg-secondary/30 py-20 md:py-28"
      >
        <div className="container-wide">
          <SectionHeading
            eyebrow="For every service you sell"
            title="One solution for each line of your business"
            description="Each tool is built around a service security companies already sell, so your team keeps the work it knows and loses the paperwork."
          />
          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {securityServiceLines.map((line) => {
              const Icon = lineIcons[line.id];
              return (
                <RevealItem key={line.id} className="h-full">
                  <SpotlightCard className="flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-7 shadow-soft">
                    <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-navy-900 text-white dark:bg-white dark:text-navy-900">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="font-display text-lg font-bold">{line.title}</h3>
                    <p className="text-sm text-muted-foreground">{line.description}</p>
                  </SpotlightCard>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-20 md:py-28">
        <div className="container-wide">
          <SectionHeading eyebrow="Who it's for" title="Built for the people who keep sites safe" />
          <RevealGroup className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
            {securityAudiences.map(({ title, description }) => (
              <RevealItem key={title} className="h-full">
                <div className="flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-7 shadow-soft">
                  <h3 className="font-display text-lg font-bold">{title}</h3>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* How we work */}
      <section className="border-t border-border bg-secondary/30 py-20 md:py-28">
        <div className="container-wide">
          <SectionHeading eyebrow="How we work" title="From a demo to every site" />
          <RevealGroup className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
            {securitySteps.map((step, i) => (
              <RevealItem key={step.title} className="h-full">
                <div className="flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-7 shadow-soft">
                  <span className="font-display text-sm font-bold text-cyan-600 dark:text-cyan-400">
                    0{i + 1}
                  </span>
                  <h3 className="font-display text-lg font-bold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* CTA */}
      <section id="talk" className="scroll-mt-20 py-20 md:py-28">
        <div className="container-wide">
          <Reveal direction="up">
            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-navy-900 px-8 py-16 text-center text-white shadow-soft-lg md:px-16">
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute -left-20 top-0 size-80 rounded-full bg-cyan-500/30 blur-[120px]" />
                <div className="absolute -right-10 bottom-0 size-80 rounded-full bg-navy-400/40 blur-[120px]" />
              </div>
              <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
                <h2 className="text-balance font-display text-3xl font-bold sm:text-4xl md:text-display-sm">
                  Run a security company?
                </h2>
                <p className="text-pretty text-white/80">
                  Tell us which services you sell and how many sites you look
                  after. We&apos;ll show you a demo built around them and suggest
                  where to start.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Magnetic>
                    <Button asChild variant="accent" size="xl">
                      <Link href={`${cta.bookHref}?about=security`}>
                        <CalendarClock className="size-4" /> Book a demo
                      </Link>
                    </Button>
                  </Magnetic>
                  <Button
                    asChild
                    variant="outline"
                    size="xl"
                    className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  >
                    <a href={securityWhatsapp} target="_blank" rel="noopener noreferrer">
                      <WhatsAppLogo className="size-4" /> WhatsApp us
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="xl"
                    className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  >
                    <a href={securityMailto}>
                      <Mail className="size-4" /> Email us
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
