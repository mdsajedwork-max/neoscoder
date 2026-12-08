import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { newsEventsData, findNewsEvent, getNeighbours, getRelated, NewsEventItem } from "@/data/newsEventsData";
import NewsEventDetailClient from "./NewsEventDetailClient";

const SITE = "https://neoscoder.com";

export function generateStaticParams() {
  return newsEventsData.items.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = findNewsEvent(slug);
  if (!item) return { title: "Not Found", robots: { index: false, follow: false } };

  const url = `/news-events/${item.slug}`;
  return {
    title: item.title,
    description: item.excerpt,
    alternates: { canonical: url },
    openGraph: { title: `${item.title} | NeosCoder Limited`, description: item.excerpt, url, images: [{ url: item.image }] },
  };
}

function jsonLd(item: NewsEventItem) {
  const base = { image: [item.image], url: `${SITE}/news-events/${item.slug}` };
  const org = { "@type": "Organization", name: "NeosCoder Limited", url: SITE };
  return item.type === "event"
    ? {
        "@context": "https://schema.org",
        "@type": "Event",
        ...base,
        name: item.title,
        description: item.excerpt,
        startDate: item.date,
        location: { "@type": "Place", name: item.location ?? "Bangladesh" },
        organizer: org,
      }
    : {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        ...base,
        headline: item.title,
        description: item.excerpt,
        datePublished: item.date,
        publisher: org,
      };
}

export default async function NewsEventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = findNewsEvent(slug);
  if (!item) notFound();

  const { newer, older } = getNeighbours(slug);
  // Escape "<" so the JSON can never close the script tag.
  const ld = JSON.stringify(jsonLd(item)).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <NewsEventDetailClient item={item} newer={newer} older={older} related={getRelated(slug)} />
    </>
  );
}
