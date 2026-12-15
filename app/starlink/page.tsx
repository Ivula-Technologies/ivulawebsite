import type { Metadata } from "next";
import Link from "next/link";
import { withShare } from "@/lib/seo";
import {
  ArrowRight,
  CalendarClock,
  Check,
  GraduationCap,
  Mail,
  Satellite,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppLogo } from "@/components/shared/whatsapp";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { Magnetic } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";
import {
  starlinkAsks,
  starlinkAudiences,
  starlinkOffers,
  starlinkSteps,
} from "@/lib/starlink";
import { cta, site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = withShare({
  title: "Starlink for Schools",
  description:
    "Ivula helps schools, clinics and small businesses in Kenya get online with Starlink where fibre doesn't reach, and puts coding and digital skills lessons from Code Joy Academy on top.",
  alternates: { canonical: "/starlink" },
});

const starlinkMailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(
  "Starlink enquiry"
)}`;

const starlinkWhatsapp = whatsappHref(
  "Hi Ivula, I'd like to talk about getting Starlink for our school or organisation."
);

const offerIcons = {
  connect: Satellite,
  lessons: GraduationCap,
} as const;

export default function StarlinkPage() {
  return (
    <>
      <PageHero
        video="network"
        eyebrow="Starlink"
        title={
          <>
            Starlink for schools, with real lessons{" "}
            <span className="text-gradient">on top.</span>
          </>
        }
        description="We help schools, clinics and small businesses in Kenya get online with Starlink where fibre doesn't reach, then put coding and digital skills lessons from Code Joy Academy on top of the connection."
      >
        <Magnetic>
          <Button asChild variant="gradient" size="xl">
            <a href="#talk">
              Talk to us <ArrowRight className="size-4" />
            </a>
          </Button>
        </Magnetic>
        <Button asChild variant="outline" size="xl">
          <Link href={`${cta.bookHref}?about=starlink`}>
            <CalendarClock className="size-4" /> Book a call
          </Link>
        </Button>
      </PageHero>

      {/* Offers */}
      <section id="offer" className="scroll-mt-20 py-16 md:py-24">
        <div className="container-wide">
          <SectionHeading
            eyebrow="What we do"
            title="A connection, and a reason to use it"
            description="Plenty of schools could get online. Far fewer have the lessons that make the connection worth paying for. We bring both."
          />
          <RevealGroup className="mt-14 grid gap-6 lg:grid-cols-2">
            {starlinkOffers.map((offer) => {
              const Icon = offerIcons[offer.id];
              return (
                <RevealItem key={offer.id} className="h-full">
                  <SpotlightCard className="flex h-full flex-col gap-5 rounded-3xl border border-border bg-card p-8 shadow-soft">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-navy-900 text-white dark:bg-white dark:text-navy-900">
                      <Icon className="size-6" />
                    </span>
                    <div className="flex flex-col gap-2">
                      <span className="text-sm font-semibold uppercase tracking-wide text-cyan-600 dark:text-cyan-400">
                        {offer.eyebrow}
                      </span>
                      <h3 className="font-display text-xl font-bold">{offer.title}</h3>
                      <p className="text-muted-foreground">{offer.description}</p>
                    </div>
                    <ul className="mt-auto flex flex-col gap-2.5">
                      {offer.points.map((point) => (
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
          <Reveal direction="up" className="mt-10 text-center text-sm text-muted-foreground">
            Lessons come from{" "}
            <a
              href="https://codejoyacademy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-cyan-600 underline-offset-4 hover:underline dark:text-cyan-400"
            >
              Code Joy Academy
            </a>
            , the coding school run by Ivula&apos;s founder.
          </Reveal>
        </div>
      </section>

      {/* Who it's for */}
      <section className="border-t border-border bg-secondary/30 py-20 md:py-28">
        <div className="container-wide">
          <SectionHeading eyebrow="Who it's for" title="Starting with schools" />
          <RevealGroup className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
            {starlinkAudiences.map(({ title, description }) => (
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

      {/* How it works */}
      <section className="py-20 md:py-28">
        <div className="container-wide">
          <SectionHeading eyebrow="How it works" title="Coverage first, then the rest" />
          <RevealGroup className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
            {starlinkSteps.map((step, i) => (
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

      {/* Partners */}
      <section className="border-t border-border bg-secondary/30 py-20 md:py-28">
        <div className="container-wide">
          <Reveal direction="up">
            <div className="mx-auto flex max-w-4xl flex-col gap-6 rounded-3xl border border-cyan-500/30 bg-card p-8 shadow-glow sm:p-10">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Help us connect the first school
              </h2>
              <p className="text-muted-foreground">
                We&apos;re looking for the people who can make the first
                connection happen. One school is enough to start.
              </p>
              <ul className="flex flex-col gap-3">
                {starlinkAsks.map((ask) => (
                  <li key={ask} className="flex gap-2.5">
                    <Check className="mt-0.5 size-5 shrink-0 text-cyan-500" />
                    <span>{ask}</span>
                  </li>
                ))}
              </ul>
            </div>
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
                  Want your school or site online?
                </h2>
                <p className="text-pretty text-white/80">
                  Tell us where you are and what you need the connection for.
                  We&apos;ll check coverage first and come back with a plan
                  and the full cost.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Magnetic>
                    <Button asChild variant="accent" size="xl">
                      <Link href={`${cta.bookHref}?about=starlink`}>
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
                    <a href={starlinkWhatsapp} target="_blank" rel="noopener noreferrer">
                      <WhatsAppLogo className="size-4" /> WhatsApp us
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="xl"
                    className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  >
                    <a href={starlinkMailto}>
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
