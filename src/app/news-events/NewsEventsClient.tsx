"use client";

import React, { useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, MapPin, Search } from "lucide-react";
import { newsEventsData, sortedByDate, NewsEventItem } from "@/data/newsEventsData";
import NewsCard from "./NewsCard";
import FeaturedHero from "./FeaturedHero";
import Pagination, { usePageParam } from "./Pagination";
import { GUTTER_X } from "./gutter";
import NewsletterFooter from "./NewsletterFooter";

const PAGE_SIZE = 9; // 3 x 3 grid per page
const EVENTS_PAGE_SIZE = 6; // 3 rows x 2 columns per page
const MAX_FEATURED = 4; // featured posts that cycle in the hero
const noopSubscribe = () => () => {};
// Local calendar date (not UTC) as yyyy-mm-dd, to compare with event dates.
const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

// Shared filter logic for news and events: brand + year + case-insensitive text search.
type Filters = { q: string; brand: string; year: string };
const filterItems = (items: NewsEventItem[], f: Filters) => {
  const query = f.q.trim().toLowerCase();
  return items.filter(
    (i) =>
      (f.brand === "all" || i.brand === f.brand) &&
      (f.year === "all" || i.date.startsWith(f.year)) &&
      (!query || i.title.toLowerCase().includes(query) || i.excerpt.toLowerCase().includes(query))
  );
};
const brandsOf = (items: NewsEventItem[]) => [...new Set(items.flatMap((i) => (i.brand ? [i.brand] : [])))].sort();
const yearsOf = (items: NewsEventItem[]) => [...new Set(items.map((i) => i.date.slice(0, 4)))].sort().reverse();

function SearchBox({ value, onChange, label, placeholder }: { value: string; onChange: (v: string) => void; label: string; placeholder: string }) {
  return (
    <div className="relative w-full md:w-72">
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className="w-full bg-gray-100 border border-transparent rounded-full py-2.5 pl-4 pr-10 text-sm text-black focus:outline-none focus:bg-white focus:border-black transition-all"
      />
      <Search size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
    </div>
  );
}

function EmptyState({ title }: { title: string }) {
  return (
    <div className="py-12 flex flex-col items-center justify-center gap-2 text-gray-500 border border-dashed border-gray-200 rounded-xl p-8 bg-gray-50/50">
      <Search size={32} className="text-gray-400 mb-1" />
      <span className="text-base font-bold text-gray-800">{title}</span>
      <span className="text-xs text-gray-500 text-center max-w-sm">Try another search term or filter.</span>
    </div>
  );
}

// Native <select> filter (keyboard, mobile picker and screen readers for free), styled like the
// search box. Only rendered when there are 2+ real choices.
function FilterSelect<T extends string>({
  label,
  allLabel,
  options,
  value,
  onChange,
}: {
  label: string;
  allLabel: string;
  options: T[];
  value: T | "all";
  onChange: (v: T | "all") => void;
}) {
  if (options.length < 2) return null;
  return (
    <div className="relative">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value as T | "all")}
        className={`appearance-none w-full rounded-full py-2.5 pl-4 pr-10 text-sm font-bold cursor-pointer border transition-all focus:outline-none focus:border-black [&_option]:bg-white [&_option]:text-black ${value === "all" ? "bg-gray-100 border-transparent text-gray-700" : "bg-black border-black text-white"
          }`}
      >
        <option value="all">{allLabel}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        className={`absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${value === "all" ? "text-gray-500" : "text-white"}`}
      />
    </div>
  );
}

export default function NewsEventsClient() {
  const { hero } = newsEventsData;

  // Every item renders exactly once: hero (cycling lead + index) | events | latest news.
  // Hero = up to 4 items flagged `featured` (newest first); with none flagged, the newest news item.
  // Featured items beyond 4 fall back into the regular lists.
  const { heroItems, events, latest } = useMemo(() => {
    const all = sortedByDate();
    const flagged = all.filter((i) => i.featured);
    const heroItems = flagged.length ? flagged.slice(0, MAX_FEATURED) : all.filter((i) => i.type === "news").slice(0, 1);
    const rest = all.filter((i) => !heroItems.includes(i));
    return {
      heroItems,
      events: rest.filter((i) => i.type === "event"),
      latest: rest.filter((i) => i.type === "news"),
    };
  }, []);

  // Event status needs the real "today", so compute it after mount (page is prerendered).
  const today = useSyncExternalStore(noopSubscribe, todayISO, () => null);
  const isUpcoming = (i: NewsEventItem) => today !== null && i.date >= today;
  // Upcoming first (soonest first), then past (already newest first).
  const orderedEvents = [
    ...events.filter(isUpcoming).sort((a, b) => a.date.localeCompare(b.date)),
    ...events.filter((i) => !isUpcoming(i)),
  ];
  const hasUpcoming = orderedEvents.some(isUpcoming);

  // Events filters (same as the news list) + pagination (own URL key, independent of the news list)
  const [eq, setEq] = useState("");
  const [eBrand, setEBrand] = useState<string>("all");
  const [eYear, setEYear] = useState<string>("all");
  const [eventsPageParam, setEventsPageParam] = usePageParam("events");
  const eventBrands = brandsOf(orderedEvents);
  const eventYears = yearsOf(orderedEvents);
  const resetEvents = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setEventsPageParam(1, "replace");
  };
  const eventMatches = filterItems(orderedEvents, { q: eq, brand: eBrand, year: eYear });
  const eventsTotalPages = Math.max(1, Math.ceil(eventMatches.length / EVENTS_PAGE_SIZE));
  const eventsPage = Math.min(eventsPageParam, eventsTotalPages);
  const eventsOnPage = eventMatches.slice((eventsPage - 1) * EVENTS_PAGE_SIZE, eventsPage * EVENTS_PAGE_SIZE);
  const eventsRef = useRef<HTMLElement>(null);
  const goToEventsPage = (p: number) => {
    setEventsPageParam(p);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    eventsRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  // Latest news filters
  const [q, setQ] = useState("");
  const [brand, setBrand] = useState<string>("all");
  const [year, setYear] = useState<string>("all");
  const [pageParam, setPageParam] = usePageParam(); // ?page=N, shareable + back button
  const brands = brandsOf(latest);
  const years = yearsOf(latest);
  // Any filter change starts again from page 1 (replace, so Back doesn't step through filters).
  const reset = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setPageParam(1, "replace");
  };
  const matches = filterItems(latest, { q, brand, year });
  const totalPages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const page = Math.min(pageParam, totalPages); // clamp e.g. ?page=99
  const pageItems = matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const latestRef = useRef<HTMLElement>(null);
  const goToPage = (p: number) => {
    setPageParam(p);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    latestRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  // Content above the newsletter footer; watched so the footer's scroll pin re-measures.
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full min-h-screen bg-white text-black font-sans pl-0 md:pl-20 overflow-x-hidden">
      {/* Page title for screen readers and search; the active menu item already shows it visually. */}
      <h1 className="sr-only">{hero.title}</h1>

      {/* Everything above the newsletter; observed so the newsletter pin re-measures (see contentRef) */}
      <div ref={contentRef}>
      {/* 1. HERO: featured stories, lead cycles (top padding clears the fixed header) */}
      <FeaturedHero items={heroItems} />

      {/* 2. EVENTS: event rows (same language as the hero list) in 2 columns on md+, aligned to the header */}
      {orderedEvents.length > 0 && (
        <section ref={eventsRef} className="@container w-full pt-16 md:pt-24 scroll-mt-16 md:scroll-mt-24" aria-labelledby="events-heading">
          <div className="border-b border-gray-200">
          <div className={`flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 ${GUTTER_X}`}>
            <div>
              <h2 id="events-heading" className="text-3xl md:text-4xl font-extrabold tracking-tight text-black uppercase">
                {hasUpcoming ? "Upcoming events" : "Recent events"}
              </h2>
              <p className="text-gray-500 text-sm md:text-base mt-1">
                {eventMatches.length} {eventMatches.length === 1 ? "event" : "events"}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <FilterSelect label="Filter events by brand" allLabel="All brands" options={eventBrands} value={eBrand} onChange={resetEvents(setEBrand)} />
              <FilterSelect label="Filter events by year" allLabel="All years" options={eventYears} value={eYear} onChange={resetEvents(setEYear)} />
              <SearchBox value={eq} onChange={resetEvents(setEq)} label="Search events" placeholder="Search events..." />
            </div>
          </div>
          </div>
          {eventMatches.length === 0 && (
            <div className={`pt-8 ${GUTTER_X}`}>
              <EmptyState title="No events found" />
            </div>
          )}
          <ul className="grid grid-cols-1 md:grid-cols-2">
            {eventsOnPage.map((e, i) => {
              const d = new Date(e.date + "T00:00:00");
              const upcoming = isUpcoming(e);
              return (
                // Left column: header gutter on the left, half the column gap on the right; right column mirrored.
                // Each row's border then runs to the page edge, and the two halves join into one line.
                <li
                  key={e.slug}
                  // Below md (one column) the row has no left padding, so the black date block meets the screen
                  // edge; the block's own left padding equals the gutter, keeping the date text aligned.
                  className={`border-b border-gray-200 ${GUTTER_X} pl-0 sm:pl-0 ${i % 2 === 0 ? "md:pr-5 xl:pr-8" : "md:pl-5 xl:pl-8"}`}
                >
                  <Link
                    href={`/news-events/${e.slug}`}
                    className="group flex items-stretch gap-4 md:gap-5 xl:gap-6 h-full"
                  >
                    {/* Date (black block) + photo, joined with no gap; both flush top/bottom */}
                    <span className="shrink-0 flex items-stretch">
                      <time
                        dateTime={e.date}
                        className="w-20 sm:w-24 md:w-20 xl:w-24 pl-4 sm:pl-8 md:pl-4 xl:pl-5 pr-2 py-5 md:py-6 bg-black text-white flex flex-col justify-center leading-none"
                      >
                        <span className="text-3xl xl:text-4xl font-black tracking-tight">{String(d.getDate()).padStart(2, "0")}</span>
                        <span className="text-[11px] md:text-xs font-bold uppercase tracking-wider text-white/60 mt-1.5">
                          {d.toLocaleDateString("en-GB", { month: "short" })} {d.getFullYear()}
                        </span>
                      </time>
                      <span className="relative w-24 md:w-28 xl:w-40 bg-gray-100 overflow-hidden">
                        <img
                          src={e.image}
                          alt=""
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </span>
                    </span>

                    {/* Title, location, status */}
                    <span className="flex-1 min-w-0 py-5 md:py-6 flex flex-col justify-center gap-2">
                      <span className="font-black text-base xl:text-xl tracking-tight leading-snug text-[#080B10] line-clamp-2 group-hover:text-gray-700 transition-colors">
                        {e.title}
                      </span>
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs md:text-sm font-semibold text-gray-500">
                        {e.location && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin size={13} /> {e.location}
                          </span>
                        )}
                        {today !== null && (
                          <span
                            className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${upcoming ? "bg-black text-white" : "bg-gray-100 text-gray-600"
                              }`}
                          >
                            {upcoming ? "Upcoming" : "Past"}
                          </span>
                        )}
                      </span>
                    </span>

                    {/* Arrow */}
                    <span className="hidden sm:flex shrink-0 items-center text-gray-400 group-hover:text-black group-hover:translate-x-1 transition-all">
                      <ArrowRight size={22} />
                    </span>
                  </Link>
                </li>
              );
            })}
            {eventsOnPage.length % 2 === 1 && <li aria-hidden className="hidden md:block border-b border-gray-200" />}
          </ul>
          <Pagination
            page={eventsPage}
            total={eventsTotalPages}
            onChange={goToEventsPage}
            label="Events pages"
          />
        </section>
      )}

      {/* 3. LATEST NEWS */}
      <section ref={latestRef} className="@container w-full py-16 md:py-24 scroll-mt-16 md:scroll-mt-24" aria-labelledby="latest-heading">
        {/* Full width, aligned to the header (logo -> Support) via the gutter; section is the @container */}
        <div className={`flex flex-col gap-10 ${GUTTER_X}`}>
          <div className="flex flex-col gap-4 pb-6 border-b border-gray-200">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 id="latest-heading" className="text-3xl md:text-4xl font-extrabold tracking-tight text-black uppercase">
                  Latest news
                </h2>
                <p className="text-gray-500 text-sm md:text-base mt-1">Stories from across the group.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <FilterSelect label="Filter by brand" allLabel="All brands" options={brands} value={brand} onChange={reset(setBrand)} />
                <FilterSelect label="Filter by year" allLabel="All years" options={years} value={year} onChange={reset(setYear)} />
              <SearchBox value={q} onChange={reset(setQ)} label="Search news" placeholder="Search news..." />
              </div>
            </div>
          </div>

          {matches.length === 0 ? (
            <EmptyState title="No news found" />
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {pageItems.map((item) => (
                  <NewsCard key={item.slug} item={item} />
                ))}
              </div>
            </>
          )}
        </div>
        {/* Edge-to-edge strip, outside the 1200px column */}
        {matches.length > 0 && (
          <Pagination
            page={page}
            total={totalPages}
            onChange={goToPage}
            label="Latest news pages"
            className="mt-12 md:mt-16 border-t"
          />
        )}
      </section>

      </div>

      {/* 5. NEWSLETTER -> FOOTER (shared with the article page) */}
      <NewsletterFooter watch={contentRef} />
    </div>
  );
}
