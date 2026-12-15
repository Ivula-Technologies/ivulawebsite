import type { Metadata } from "next";
import Link from "next/link";
import { withShare } from "@/lib/seo";
import {
  ArrowRight,
  CalendarClock,
  Check,
  ClipboardList,
  Mail,
  PlayCircle,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppLogo } from "@/components/shared/whatsapp";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { Magnetic } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";
import {
  healthAudiences,
  healthPrinciples,
  healthSolutions,
  healthSteps,
} from "@/lib/digital-health";
import { cta, site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = withShare({
  title: "Digital Health Solutions",
  description:
    "Ivula builds digital health software for clinics, hospitals and health NGOs: shared patient records with medicine tracking, and health education videos that providers send to patients by WhatsApp or email.",
  alternates: { canonical: "/digital-health" },
});

const healthMailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(
  "Digital health enquiry"
)}`;

const healthWhatsapp = whatsappHref(
  "Hi Ivula, I'd like to talk about digital health solutions for our organisation."
);

const solutionIcons = {
  records: ClipboardList,
  education: PlayCircle,
} as const;

export default function DigitalHealthPage() {
  return (
    <>
      <PageHero
        video="network"
        eyebrow="Digital health"
        title={
          <>
            Health software that keeps patients and providers{" "}
            <span className="text-gradient">on the same page.</span>
          </>
        }
        description="Ivula builds digital health tools for clinics, hospitals and health NGOs in Kenya and across Africa: shared patient records with medicine tracking, and health education that reaches patients on WhatsApp and email."
      >
        <Magnetic>
          <Button asChild variant="gradient" size="xl">
            <a href="#talk">
              Talk to us <ArrowRight className="size-4" />
            </a>
          </Button>
        </Magnetic>
        <Button asChild variant="outline" size="xl">
          <Link href={`${cta.bookHref}?about=health`}>
            <CalendarClock className="size-4" /> Book a call
          </Link>
        </Button>
      </PageHero>

      {/* Solutions */}
      <section id="solutions" className="scroll-mt-20 py-16 md:py-24">
        <div className="container-wide">
          <SectionHeading
            eyebrow="What we build"
            title="Two problems we help health teams solve"
            description="Patients lose track of their medicines between visits, and advice given in a rushed consultation is quickly forgotten. We build software for both."
          />
          <RevealGroup className="mt-14 grid gap-6 lg:grid-cols-2">
            {healthSolutions.map((solution) => {
              const Icon = solutionIcons[solution.id];
              return (
                <RevealItem key={solution.id} className="h-full">
                  <SpotlightCard className="flex h-full flex-col gap-5 rounded-3xl border border-border bg-card p-8 shadow-soft">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-navy-900 text-white dark:bg-white dark:text-navy-900">
                      <Icon className="size-6" />
                    </span>
                    <div className="flex flex-col gap-2">
                      <span className="text-sm font-semibold uppercase tracking-wide text-cyan-600 dark:text-cyan-400">
                        {solution.eyebrow}
                      </span>
                      <h3 className="font-display text-xl font-bold">{solution.title}</h3>
                      <p className="text-muted-foreground">{solution.description}</p>
                    </div>
                    <ul className="mt-auto flex flex-col gap-2.5">
                      {solution.points.map((point) => (
                        <li key={point} className="flex gap-2.5 text-sm">
                          <Check className="mt-0.5 size-4 shrink-0 text-cyan-500" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      {/* Who it's for */}
      <section className="border-t border-border bg-secondary/30 py-20 md:py-28">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Who it's for"
            title="For the people who deliver care"
          />
          <RevealGroup className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
            {healthAudiences.map(({ title, description }) => (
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

      {/* Principles */}
      <section className="py-20 md:py-28">
        <div className="container-wide">
          <SectionHeading
            eyebrow="How we handle health data"
            title="Built with the care patient information deserves"
          />
          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {healthPrinciples.map(({ title, description }) => (
              <RevealItem key={title} className="h-full">
                <div className="flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-6 shadow-soft">
                  <h3 className="font-display text-base font-bold">{title}</h3>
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
          <SectionHeading eyebrow="How we work" title="From one clinic to many" />
          <RevealGroup className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
            {healthSteps.map((step, i) => (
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
          <Reveal direction="up" className="mt-10 text-center text-sm text-muted-foreground">
            We&apos;ve already built health software: see the Kisumu Mental Health
            Linkage referral prototype in{" "}
            <Link
              href="/work"
              className="font-medium text-cyan-600 underline-offset-4 hover:underline dark:text-cyan-400"
            >
              our work
            </Link>
            .
          </Reveal>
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
                  Running a clinic, hospital or health programme?
                </h2>
                <p className="text-pretty text-white/80">
                  Tell us where patient information gets lost or advice gets
                  forgotten. We&apos;ll come back with a practical first step,
                  whether that&apos;s a pilot for one team or a plan for many sites.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Magnetic>
                    <Button asChild variant="accent" size="xl">
                      <Link href={`${cta.bookHref}?about=health`}>
                        <CalendarClock className="size-4" /> Book a call
                      </Link>
                    </Button>
                  </Magnetic>
                  <Button
                    asChild
                    variant="outline"
                    size="xl"
                    className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  >
                    <a href={healthWhatsapp} target="_blank" rel="noopener noreferrer">
                      <WhatsAppLogo className="size-4" /> WhatsApp us
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="xl"
                    className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  >
                    <a href={healthMailto}>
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
