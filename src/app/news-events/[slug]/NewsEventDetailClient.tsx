"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Link2, MapPin } from "lucide-react";
import { NewsEventItem } from "@/data/newsEventsData";
import NewsCard from "../NewsCard";
import NewsletterFooter from "../NewsletterFooter";
import { GUTTER_L, GUTTER_R, GUTTER_X } from "../gutter";
import { PixelBuild, seedFrom } from "../PixelFill";

interface Props {
  item: NewsEventItem;
  newer?: NewsEventItem;
  older?: NewsEventItem;
  related: NewsEventItem[];
}

// Same language as the list page: full-bleed, square corners, edge-to-edge divider lines, content
// aligned to the header via the gutter classes (each section is an `@container`).
const shareBox =
  "h-full flex items-center justify-center gap-2 border-l border-gray-200 first:border-l-0 text-[#080B10] hover:bg-[#f9fafb] transition-colors cursor-pointer";

export default function NewsEventDetailClient({ item, newer, older, related }: Props) {
  const d = new Date(item.date + "T00:00:00");
  const [copied, setCopied] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null); // watched by the newsletter footer's scroll pin

  // Read the URL at click time (client only), so server and client markup match.
  const pageUrl = () => window.location.href;
  const openShare = (base: string) =>
    window.open(base + encodeURIComponent(pageUrl()), "_blank", "noopener,noreferrer");
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl());
    } catch {
      // Fallback for browsers without the async clipboard API.
      const t = document.createElement("textarea");
      t.value = pageUrl();
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Some source articles open by repeating their summary; only show it as a lead when it adds something.
  const showLead = !item.body[0]?.startsWith(item.excerpt.slice(0, 40));

  return (
    <div className="w-full min-h-screen bg-white text-black font-sans pl-0 md:pl-20 overflow-x-hidden">
      <div ref={contentRef}>
        <article>
          {/* 1. Full-bleed image directly under the fixed header (no margin, square corners) */}
          <div className="w-full pt-16 md:pt-24">
            <div className="relative w-full aspect-[16/9] md:aspect-[21/9] md:max-h-[70vh] bg-gray-100 overflow-hidden">
              <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </div>

          {/* 2. Title band: black date block (flush left, inner padding = gutter) + brand/location, title */}
          <header className="@container w-full flex items-stretch border-b border-gray-200">
            <time
              dateTime={item.date}
              className={`relative shrink-0 text-black flex flex-col justify-center leading-none py-8 md:py-10 pr-6 md:pr-10 ${GUTTER_L}`}
            >
              {/* Black block builds from sliding squares when it scrolls into view (same as the hero marker) */}
              <PixelBuild seed={seedFrom(item.slug)} />
              <span className="relative z-10 text-4xl md:text-6xl font-black tracking-tight">{String(d.getDate()).padStart(2, "0")}</span>
              <span className="relative z-10 text-[11px] md:text-sm font-bold uppercase tracking-wider opacity-60 mt-2">
                {d.toLocaleDateString("en-GB", { month: "short" })} {d.getFullYear()}
              </span>
            </time>

            <div className={`flex-1 min-w-0 flex flex-col justify-center gap-3 md:gap-4 py-8 md:py-10 pl-6 md:pl-10 ${GUTTER_R}`}>
              {(item.brand || item.location) && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs md:text-sm font-semibold text-gray-500">
                {item.brand && <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400">{item.brand}</span>}
                {item.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} /> {item.location}
                  </span>
                )}
              </div>
              )}

              <h1 className="text-2xl md:text-5xl font-black tracking-tight leading-tight text-[#080B10]">{item.title}</h1>
            </div>
          </header>

          {/* 3. Body: readable column, aligned to the header's left edge */}
          {/* (gutter on the inner div: cqw resolves against an ANCESTOR container, not the element itself) */}
          <section className="@container w-full py-12 md:py-16">
            <div className={GUTTER_X}>
            <div className="max-w-[720px] flex flex-col gap-5">
              {showLead && (
                <p className="text-lg md:text-xl font-semibold leading-relaxed text-[#080B10]">{item.excerpt}</p>
              )}
              {item.body.map((p, i) => (
                <p key={i} className="text-gray-800 text-base md:text-lg leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            </div>
          </section>

        </article>

        {/* 4. One edge-to-edge strip: Older | share boxes | Newer */}
        <nav aria-label="More stories and sharing" className="@container w-full grid grid-cols-[1fr_auto_1fr] items-stretch border-y border-gray-200">
          {older ? (
            <Link
              href={`/news-events/${older.slug}`}
              className={`group min-w-0 flex flex-col justify-center gap-1.5 py-5 md:py-6 pr-4 md:pr-6 hover:bg-[#f9fafb] transition-colors ${GUTTER_L}`}
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-400 group-hover:text-black transition-colors">
                <ArrowLeft size={14} /> Older
              </span>
              <span className="font-black tracking-tight leading-snug text-sm md:text-base text-[#080B10] line-clamp-2">{older.title}</span>
            </Link>
          ) : (
            <span />
          )}

          <div className="flex items-stretch border-x border-gray-200">
            <button type="button" onClick={copyLink} className={`${shareBox} px-4 md:px-6 text-xs md:text-sm font-bold uppercase tracking-wider`} aria-label="Copy link">
              {copied ? <Check size={16} /> : <Link2 size={16} />}
              <span className="hidden lg:inline">{copied ? "Link copied" : "Copy link"}</span>
            </button>
            <button type="button" onClick={() => openShare("https://www.facebook.com/sharer/sharer.php?u=")} className={`${shareBox} w-12 md:w-16`} aria-label="Share on Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.5c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.5V14h2.7v8h3.3z" />
              </svg>
            </button>
            <button type="button" onClick={() => openShare("https://www.linkedin.com/sharing/share-offsite/?url=")} className={`${shareBox} w-12 md:w-16`} aria-label="Share on LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6.1V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5z" />
              </svg>
            </button>
            <span className="sr-only" role="status">
              {copied ? "Link copied" : ""}
            </span>
          </div>

          {newer ? (
            <Link
              href={`/news-events/${newer.slug}`}
              className={`group min-w-0 flex flex-col items-end justify-center text-right gap-1.5 py-5 md:py-6 pl-4 md:pl-6 hover:bg-[#f9fafb] transition-colors ${GUTTER_R}`}
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-400 group-hover:text-black transition-colors">
                Newer <ArrowRight size={14} />
              </span>
              <span className="font-black tracking-tight leading-snug text-sm md:text-base text-[#080B10] line-clamp-2">{newer.title}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>

        {/* 6. Related stories: edge-to-edge heading line, same cards as "Latest news" */}
        {related.length > 0 && (
          <section className="@container w-full pt-12 md:pt-16 pb-16 md:pb-24" aria-labelledby="related-heading">
            <div className="border-b border-gray-200">
              <div className={`flex items-end justify-between gap-4 pb-6 ${GUTTER_X}`}>
                <h2 id="related-heading" className="text-3xl md:text-4xl font-extrabold tracking-tight text-black uppercase">
                  Related stories
                </h2>
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400 pb-1">
                  {related.length} {related.length === 1 ? "story" : "stories"}
                </span>
              </div>
            </div>
            <div className={`pt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${GUTTER_X}`}>
              {related.map((r) => (
                <NewsCard key={r.slug} item={r} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* 7. Newsletter -> footer (shared with the list page) */}
      <NewsletterFooter watch={contentRef} />
    </div>
  );
}
