import type { Metadata } from "next";
import { withShare } from "@/lib/seo";
import { ArrowRight, CalendarCheck, Check, Plus } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { WebsiteStartForm } from "@/components/website-package/website-start-form";
import {
  websiteAddOns,
  websiteFaqs,
  websiteFor,
  websiteIncluded,
  websitePackage,
  websiteSteps,
} from "@/lib/website-package";
import { cta, site, whatsappHref } from "@/lib/site";
import { WhatsAppLogo } from "@/components/shared/whatsapp";

export const metadata: Metadata = withShare({
  title: "Small Business Websites",
  description: `A professional website for your small business for $${websitePackage.price}, one fixed price. Up to ${websitePackage.pages} pages, mobile-friendly, written for you and live in ${websitePackage.businessDays} business days.`,
  alternates: { canonical: "/websites" },
});

export default function WebsitesPage() {
  const deposit = Math.round((websitePackage.price * websitePackage.depositPercent) / 100);
  const callHref = `${cta.bookHref}?about=websites`;
  const chatHref = whatsappHref("Hi Ivula, I'd like a website for my business.");

  return (
    <>
      <PageHero
        video="code"
        eyebrow="Websites for US small businesses"
        title={
          <>
            Customers are searching for you.{" "}
            <span className="text-gradient">Give them a website to find.</span>
          </>
        }
        description={`A professional website for your business, designed, written and live in ${websitePackage.businessDays} business days. One fixed price of $${websitePackage.price}, and you own everything.`}
      >
        <Magnetic>
          <Button asChild variant="gradient" size="xl">
            <a href="#start">
              Get my website <ArrowRight className="size-4" />
            </a>
          </Button>
        </Magnetic>
        <Button asChild variant="outline" size="xl">
          <a href={chatHref} target="_blank" rel="noreferrer">
            <WhatsAppLogo className="size-4 text-[#25D366]" /> WhatsApp {site.contact.whatsappLabel}
          </a>
        </Button>
      </PageHero>

      <section id="package" className="scroll-mt-20 pb-16 pt-8 md:pb-24">
        <div className="container-wide">
          <RevealGroup className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <RevealItem className="h-full">
              <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-cyan-500/40 bg-card p-8 shadow-glow sm:p-10">
                <div className="absolute -right-24 -top-24 size-64 rounded-full bg-cyan-500/15 blur-3xl" />
                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-400">
                    {websitePackage.name}
                  </p>
                  <div className="mt-4 flex items-end gap-3">
                    <span className="font-display text-6xl font-bold tracking-tight">
                      ${websitePackage.price}
                    </span>
                    <span className="pb-2 text-sm text-muted-foreground">one time, in US dollars</span>
                  </div>
                  <p className="mt-3 text-muted-foreground">
                    ${deposit} to start, ${websitePackage.price - deposit} when your site goes live.
                  </p>
                  <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                    {websitePackage.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm">
                        <Check className="mt-0.5 size-4 shrink-0 text-cyan-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <Button asChild variant="gradient" size="lg">
                      <a href="#start">
                        Get my website <ArrowRight className="size-4" />
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="lg">
                      <a href={callHref}>
                        <CalendarCheck className="size-4" /> Book a free call
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </RevealItem>

            <RevealItem className="h-full">
              <div className="flex h-full flex-col gap-6 rounded-3xl border border-border bg-secondary/35 p-8 shadow-soft sm:p-10">
                <div>
                  <h2 className="font-display text-xl font-bold">Add when you need them</h2>
                  <ul className="mt-5 divide-y divide-border">
                    {websiteAddOns.map((addOn) => (
                      <li key={addOn.name} className="flex items-center justify-between gap-4 py-3 text-sm">
                        <span className="inline-flex items-center gap-2">
                          <Plus className="size-4 text-cyan-500" /> {addOn.name}
                        </span>
                        <span className="font-semibold">{addOn.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-auto rounded-2xl border border-border bg-card p-5">
                  <h3 className="font-display text-base font-bold">Hosting after launch</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Keep your site fast, backed up and updated on a{" "}
                    <a href="/care-plans" className="font-semibold text-foreground underline underline-offset-4">
                      Care Plan from ${websitePackage.hostingFrom} a month
                    </a>
                    , or{" "}
                    <a href="/hosting" className="font-semibold text-foreground underline underline-offset-4">
                      Ivula Hosting
                    </a>{" "}
                    from $59 a year, or take the files and host them anywhere.
                  </p>
                </div>
              </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/30 py-20 md:py-28">
        <div className="container-wide">
          <SectionHeading
            eyebrow="What you get"
            title="Everything a local business site needs"
            description="No templates to fight with and no hours lost on a site builder. We do the work, you approve it."
          />
          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {websiteIncluded.map(({ icon: Icon, title, description }) => (
              <RevealItem key={title} className="h-full">
                <div className="flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-6 shadow-soft">
                  <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="font-display text-base font-bold">{title}</h3>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Made for"
            title="Owners who are busy running the business"
          />
          <Reveal direction="up" className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
            {websiteFor.map((kind) => (
              <span
                key={kind}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium shadow-soft"
              >
                {kind}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border py-20 md:py-28">
        <div className="container-wide">
          <SectionHeading eyebrow="How it works" title="Live in three steps" />
          <RevealGroup className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
            {websiteSteps.map((step, i) => (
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

      <section
        id="start"
        className="relative scroll-mt-20 border-t border-border bg-secondary/30 py-20 md:py-28"
      >
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <Reveal direction="right" className="flex flex-col items-start gap-5">
              <h2 className="text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Tell us about your business.{" "}
                <span className="text-gradient">We&apos;ll build the rest.</span>
              </h2>
              <p className="max-w-lg text-lg text-muted-foreground">
                Send the form and we reply within one business day with a few
                questions and times for a free call. Prefer to chat? Message us
                on WhatsApp.
              </p>
              <Button asChild variant="outline" size="lg">
                <a href={chatHref} target="_blank" rel="noreferrer">
                  <WhatsAppLogo className="size-4 text-[#25D366]" /> WhatsApp {site.contact.whatsappLabel}
                </a>
              </Button>
            </Reveal>
            <Reveal direction="left" delay={0.1}>
              <WebsiteStartForm />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-wide max-w-3xl">
          <SectionHeading eyebrow="Website FAQ" title="Straight answers" />
          <Reveal direction="up" className="mt-12">
            <Accordion items={websiteFaqs} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
