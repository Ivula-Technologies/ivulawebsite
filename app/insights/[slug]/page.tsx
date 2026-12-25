import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { formatInsightDate, getInsight, publishedInsights as insights } from "@/lib/insights";
import { cta, site } from "@/lib/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return insights.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getInsight(slug);
  if (!post) return { title: "Article not found" };
  const url = `/insights/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
      siteName: site.name,
      publishedTime: post.published,
      authors: [site.founder.name],
      tags: post.tags,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ["/opengraph-image"],
    },
  };
}

/** Turns "text [3] more [4][5]" into text with superscript links to the references. */
function Cited({ text }: { text: string }) {
  const parts = text.split(/(\[\d+\])/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[(\d+)\]$/);
        if (!m) return <span key={i}>{part}</span>;
        return (
          <sup key={i} className="ml-0.5">
            <a
              href={`#ref-${m[1]}`}
              aria-label={`Source ${m[1]}`}
              className="font-semibold text-cyan-700 no-underline hover:underline dark:text-cyan-400"
            >
              [{m[1]}]
            </a>
          </sup>
        );
      })}
    </>
  );
}

export default async function InsightPage(props: PageProps) {
  const { slug } = await props.params;
  const post = getInsight(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.published,
    author: { "@type": "Person", name: site.founder.name },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/insights/${post.slug}/`,
    citation: post.references.map((r) => r.url),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHero
        eyebrow="Insights"
        title={post.title}
        description={`By ${site.founder.name} · ${formatInsightDate(post.published)} · ${post.readingMinutes} min read`}
      />
      <article className="py-14 md:py-20">
        <div className="container-wide max-w-3xl text-lg leading-relaxed">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" /> All insights
          </Link>

          <div className="mt-8 space-y-5">
            {post.intro.map((p, i) => (
              <p key={i}>
                <Cited text={p} />
              </p>
            ))}
          </div>

          {post.sections.map((section) => (
            <section key={section.heading} className="mt-12">
              <h2 className="text-balance font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {section.heading}
              </h2>
              <div className="mt-5 space-y-5 text-muted-foreground">
                {section.paragraphs.map((p, i) => (
                  <p key={i}>
                    <Cited text={p} />
                  </p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-5 list-disc space-y-3 pl-6 text-muted-foreground">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {section.take && (
                <p className="mt-6 border-l-4 border-cyan-600 pl-5 dark:border-cyan-400">
                  <span className="font-semibold">Our take: </span>
                  {section.take}
                </p>
              )}
            </section>
          ))}

          <p className="mt-12 font-medium">{post.closing}</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            <a
              href={cta.projectHref}
              className="inline-flex items-center gap-1.5 font-semibold text-cyan-700 underline-offset-4 hover:underline dark:text-cyan-400"
            >
              {cta.projectLabel} <ArrowRight className="size-4" />
            </a>
            <a
              href={cta.bookHref}
              className="inline-flex items-center gap-1.5 font-semibold underline-offset-4 hover:underline"
            >
              Book a call <ArrowRight className="size-4" />
            </a>
          </div>

          <section aria-labelledby="references" className="mt-16 border-t border-border pt-10">
            <h2 id="references" className="font-display text-xl font-bold tracking-tight">
              References
            </h2>
            <ol className="mt-5 space-y-4 text-base text-muted-foreground">
              {post.references.map((ref, i) => (
                <li key={ref.url} id={`ref-${i + 1}`} className="scroll-mt-24">
                  <span className="font-semibold text-foreground">[{i + 1}]</span> {ref.publisher}.{" "}
                  <a href={ref.url} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-foreground">
                    {ref.title}
                  </a>
                  . {ref.date}.
                </li>
              ))}
            </ol>
          </section>
        </div>
      </article>
    </>
  );
}
