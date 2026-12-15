"use client";

import * as React from "react";
import { ArrowRight, CheckCircle2, Loader2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { websitePackage } from "@/lib/website-package";
import { cn } from "@/lib/utils";

const presenceOptions = [
  "No website or page yet",
  "Facebook or Instagram page only",
  "Google Business listing only",
  "An old website I want replaced",
] as const;

type Status = "idle" | "submitting" | "sent" | "mailto" | "error";

const fieldClass =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground shadow-sm transition-colors placeholder:text-muted-foreground/70 hover:border-cyan-500/40 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30";

/**
 * Website package enquiry. Posts to `site.leadFormEndpoint` when configured
 * and otherwise opens a pre-filled email, matching the other lead forms.
 */
export function WebsiteStartForm({ className }: { className?: string }) {
  const [status, setStatus] = React.useState<Status>("idle");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (data.get("company_site")) {
      setStatus("sent");
      return;
    }

    const fields = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      business: String(data.get("business") ?? ""),
      location: String(data.get("location") ?? ""),
      presence: String(data.get("presence") ?? ""),
      message: String(data.get("message") ?? ""),
      package: `${websitePackage.name} · $${websitePackage.price}`,
    };
    const subject = `Website enquiry: ${fields.business || fields.name}`;

    if (!site.leadFormEndpoint) {
      const body = [
        `Name: ${fields.name}`,
        `Email: ${fields.email}`,
        `Phone: ${fields.phone}`,
        `Business: ${fields.business}`,
        `City and state: ${fields.location}`,
        `Online today: ${fields.presence}`,
        `Package: ${fields.package}`,
        "",
        fields.message,
      ].join("\n");
      window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(site.leadFormEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...fields, _subject: subject, source: window.location.pathname }),
      });
      if (!res.ok) throw new Error(`Form endpoint returned ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent" || status === "mailto") {
    return (
      <div
        role="status"
        className={cn(
          "flex flex-col items-center gap-4 rounded-3xl border border-border bg-card p-10 text-center shadow-soft-lg",
          className
        )}
      >
        <CheckCircle2 className="size-12 text-emerald-500" />
        <h3 className="font-display text-2xl font-bold">
          {status === "sent" ? "Thanks, we have your details." : "Almost there."}
        </h3>
        <p className="max-w-md text-muted-foreground">
          {status === "sent"
            ? "We will reply within one business day with a few questions and times for a free call."
            : `Your email app should have opened with your details filled in. Just press send. If nothing opened, email us at ${site.contact.email}.`}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        "relative grid gap-5 rounded-3xl border border-border bg-card p-6 text-left shadow-soft-lg sm:grid-cols-2 sm:p-8",
        className
      )}
    >
      <div>
        <label htmlFor="web-name" className="mb-2 block text-sm font-semibold">
          Name
        </label>
        <input id="web-name" name="name" required autoComplete="name" placeholder="Jane Smith" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="web-email" className="mb-2 block text-sm font-semibold">
          Email
        </label>
        <input
          id="web-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="jane@business.com"
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="web-business" className="mb-2 block text-sm font-semibold">
          Business name
        </label>
        <input id="web-business" name="business" required placeholder="Smith Plumbing" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="web-phone" className="mb-2 block text-sm font-semibold">
          Phone <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <input
          id="web-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="(555) 123-4567"
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="web-location" className="mb-2 block text-sm font-semibold">
          City and state
        </label>
        <input id="web-location" name="location" placeholder="Austin, TX" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="web-presence" className="mb-2 block text-sm font-semibold">
          Online today
        </label>
        <select id="web-presence" name="presence" defaultValue={presenceOptions[0]} className={fieldClass}>
          {presenceOptions.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="web-message" className="mb-2 block text-sm font-semibold">
          What does your business do?{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <textarea
          id="web-message"
          name="message"
          rows={4}
          placeholder="Services you offer, the area you cover, any sites you like."
          className={cn(fieldClass, "resize-y")}
        />
      </div>

      {/* Honeypot field for bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="web-company-site">Company site</label>
        <input id="web-company-site" name="company_site" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="inline-flex items-center gap-2 text-xs text-muted-foreground">
          <Lock className="size-3.5" />
          No payment now. We reply within one business day.
        </p>
        <Button
          type="submit"
          variant="gradient"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Get my website <ArrowRight className="size-4" />
            </>
          )}
        </Button>
      </div>
      {status === "error" && (
        <p className="text-sm text-destructive sm:col-span-2" role="alert">
          Something went wrong. Please email{" "}
          <a href={`mailto:${site.contact.email}`} className="font-semibold underline">
            {site.contact.email}
          </a>{" "}
          and we&apos;ll take it from there.
        </p>
      )}
    </form>
  );
}
