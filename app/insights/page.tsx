import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { withShare } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { formatInsightDate, publishedInsights as insights } from "@/lib/insights";

export const metadata: Metadata = withShare({
  title: "Insights",
  description:
    "Researched articles from Ivula Technologies on software for churches, nonprofits, law firms and small businesses, with every figure linked to its source.",
  alternates: { canonical: "/insights" },
});

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="What we are learning about software for small teams."
        description="Researched articles on the industries we build for. Every figure links to its source."
      />
      <section className="py-16 md:py-24">
        <div className="container-wide max-w-3xl">
          <ul className="divide-y divide-border">
            {insights.map((post) => (
              <li key={post.slug} className="py-8 first:pt-0">
                <Link href={`/insights/${post.slug}`} className="group block">
                  <p className="text-sm text-muted-foreground">
                    {formatInsightDate(post.published)} · {post.readingMinutes} min read
                  </p>
                  <h2 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight group-hover:underline sm:text-3xl">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{post.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-cyan-700 dark:text-cyan-400">
                    Read the article <ArrowRight className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
