import Link from "next/link";
import { Check } from "lucide-react";
import { domainPrices, hostingPlans } from "@/lib/offers";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Ivula Hosting plans in KES, matching hosting.ivulatechnologies.com. */
export function HostingPlans() {
  return (
    <div className="mx-auto max-w-6xl">
      <p className="mx-auto max-w-2xl text-center text-sm text-muted-foreground">
        Every price is for a full year, includes VAT, and stays the same when you renew. No
        setup fees. You pay once a year by M-Pesa.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {hostingPlans.map((plan) => (
          <div
            key={plan.name}
            className={cn(
              "flex flex-col rounded-3xl border bg-card p-7 shadow-soft",
              plan.featured ? "border-cyan-500/40 shadow-glow" : "border-border"
            )}
          >
            {plan.featured && (
              <span className="mb-3 w-fit rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                Best for a new website
              </span>
            )}
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {plan.name}
            </p>
            <p className="mt-1 min-h-10 text-sm text-muted-foreground">{plan.note}</p>
            <p className="mt-4 font-display text-3xl font-bold tracking-tight">
              {plan.price}
              <span className="text-base font-medium text-muted-foreground">/yr</span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Renews at {plan.price}.
              {plan.domain ? " Cheaper than Starter plus a domain." : ""}
            </p>
            <ul className="mt-6 flex flex-1 flex-col gap-3 text-sm">
              {plan.domain && (
                <li className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-cyan-500" />
                  {plan.domain} domain in your name
                </li>
              )}
              <li className="flex gap-2.5">
                <Check className="mt-0.5 size-4 shrink-0 text-cyan-500" />
                {plan.sites === 1 ? "1 website" : `${plan.sites} websites`}
              </li>
              <li className="flex gap-2.5">
                <Check className="mt-0.5 size-4 shrink-0 text-cyan-500" />
                {plan.disk} SSD storage
              </li>
              <li className="flex gap-2.5">
                <Check className="mt-0.5 size-4 shrink-0 text-cyan-500" />
                {plan.email} email accounts
              </li>
              <li className="flex gap-2.5">
                <Check className="mt-0.5 size-4 shrink-0 text-cyan-500" />
                Free move from your old host: {plan.migration.toLowerCase()}
              </li>
              {plan.support === "Priority" && (
                <li className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-cyan-500" />
                  Priority support
                </li>
              )}
            </ul>
            <a
              href={`${site.hosting}/#order`}
              className={cn(
                "mt-8 inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors",
                plan.featured
                  ? "bg-brand-gradient text-white"
                  : "border border-border hover:bg-secondary"
              )}
            >
              Order {plan.name === "Hosting + domain" ? "hosting + domain" : plan.name}
            </a>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-2 text-center text-sm text-muted-foreground">
        <p>
          Domains on their own:{" "}
          {domainPrices.map((d, i) => (
            <span key={d.ending}>
              {i > 0 && ", "}
              <code className="font-semibold text-foreground">{d.ending}</code> {d.price} a year
            </span>
          ))}
          . Already have a domain? Point it to any plan.
        </p>
        <p>
          Outside Kenya? Hosting is paid in KES by M-Pesa. US businesses can have us host and
          look after their site on a{" "}
          <Link href="/care-plans" className="font-semibold text-foreground underline underline-offset-4">
            Care Plan
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
