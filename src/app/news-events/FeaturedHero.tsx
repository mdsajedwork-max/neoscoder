"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CalendarDays, Pause, Play } from "lucide-react";
import { NewsEventItem, formatNewsDate } from "@/data/newsEventsData";
import { GUTTER_R } from "./gutter";
import { PixelFill } from "./PixelFill";

const INTERVAL_MS = 6000;
// Lead text keeps the md:px-16 inset from its column; the right edge tracks the header (see gutter.ts).
const PAD_X = `px-4 sm:px-8 md:px-16 ${GUTTER_R}`;
const PAD_R = GUTTER_R;

// Reduced-motion preference and tab visibility, read without setState-in-effect.
const reducedMotionStore = {
  subscribe: (cb: () => void) => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  },
  get: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
};
const visibilityStore = {
  subscribe: (cb: () => void) => {
    document.addEventListener("visibilitychange", cb);
    return () => document.removeEventListener("visibilitychange", cb);
  },
  get: () => document.visibilityState === "visible",
};

const typeLabel = (i: NewsEventItem) => (i.type === "event" ? "Event" : "News");

// Height: on LAPTOP-height screens (md+ and viewport <= 900px tall) the hero fits the screen under the
// header (100svh - 6rem) with rows/type scaled to fit; taller (desktop) screens keep the natural height.
// Full-bleed hero: the lead story cycles through the featured items; the list on the right is an
// index of all featured items (active one highlighted, click to show it). Pauses on hover/focus,
// via the pause button, while the tab is hidden, and never auto-plays for reduced-motion users.
export default function FeaturedHero({ items }: { items: NewsEventItem[] }) {
  const [active, setActive] = useState(0);
  const [step, setStep] = useState(0); // bumps on every change -> new random pixel order
  const show = (i: number) => {
    setActive(i);
    setStep((n) => n + 1);
  };
  const [hovered, setHovered] = useState(false);
  // Pause only while the pointer (or keyboard focus) is on the lead IMAGE or TITLE -- the rest of the
  // hero, including the list, keeps cycling.
  const pauseOn = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocus: () => setHovered(true),
    onBlur: () => setHovered(false),
  };
  const [userPaused, setUserPaused] = useState(false);
  const reduced = useSyncExternalStore(reducedMotionStore.subscribe, reducedMotionStore.get, () => true);
  const visible = useSyncExternalStore(visibilityStore.subscribe, visibilityStore.get, () => false);

  const cycles = items.length > 1;
  const running = cycles && !reduced && !hovered && !userPaused && visible;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => show((active + 1) % items.length), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [running, active, items.length]);

  const lead = items[active] ?? items[0];
  if (!lead) return null;
  const href = `/news-events/${lead.slug}`;

  return (
    <section
      className="@container w-full pt-16 md:pt-24"
      aria-label="Featured stories"
      aria-roledescription={cycles ? "carousel" : undefined}
    >
      <div className="w-full grid md:grid-cols-2 md:[@media(max-height:900px)]:h-[calc(100svh-6rem)] md:[@media(max-height:900px)]:min-h-[560px] bg-[#f9fafb] border-b border-gray-200/80 overflow-hidden">
        {/* Lead image fills the column height */}
        <Link
          href={href}
          className="relative block aspect-[4/3] md:aspect-auto md:h-full md:min-h-[480px] md:[@media(max-height:900px)]:min-h-0 bg-gray-100 overflow-hidden"
          tabIndex={-1}
          {...pauseOn}
        >
          <AnimatePresence initial={false}>
            <motion.img
              key={lead.slug}
              src={lead.image}
              alt=""
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
        </Link>

        <div className="flex flex-col min-h-0">
          {/* Lead text; announced politely only when not auto-rotating */}
          <div
            aria-live={running ? "off" : "polite"}
            className={`flex-1 min-h-0 overflow-hidden flex flex-col justify-center py-8 md:py-6 md:[@media(min-height:860px)]:py-12 ${PAD_X}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={lead.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="flex flex-col gap-4 md:gap-3 md:[@media(min-height:860px)]:gap-4"
              >
                {/* Fixed-height lead block (1-line chips, 2-line title, 3-line summary) so the hero
                    never changes height as posts cycle. */}
                <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider whitespace-nowrap overflow-hidden">
                  <span className="bg-black text-white px-3 py-1 rounded-full">Featured</span>
                  <span className="text-gray-500">
                    {[typeLabel(lead), lead.brand].filter(Boolean).join(" · ")}
                  </span>
                  {cycles && (
                    <span className="text-gray-400">
                      {active + 1} / {items.length}
                    </span>
                  )}
                </div>
                <h2 className="text-2xl md:text-3xl md:[@media(min-height:860px)]:text-4xl font-black tracking-tight leading-tight text-[#080B10] line-clamp-2 min-h-[2.5em]">
                  <Link href={href} className="hover:text-gray-700 transition-colors" title={lead.title} {...pauseOn}>
                    {lead.title}
                  </Link>
                </h2>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed line-clamp-3 min-h-[4.875em] md:[@media(max-height:859px)]:line-clamp-2 md:[@media(max-height:859px)]:min-h-[3.25em]">{lead.excerpt}</p>
                <div className="flex items-center justify-between gap-4 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-black">
                    <CalendarDays size={14} /> {formatNewsDate(lead.date)}
                  </span>
                  <Link
                    href={href}
                    className="bg-black hover:bg-black/80 text-white font-semibold text-xs px-5 py-2.5 rounded-full transition-all flex items-center gap-1.5"
                  >
                    <span>Read story</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Index of all featured posts */}
          {cycles && (
            <div className="border-t border-gray-200">
              <ul className="flex flex-col" aria-label="Featured stories list">
                {items.map((s, i) => {
                  const isActive = i === active;
                  return (
                    <li key={s.slug} className="border-b border-gray-200 last:border-b-0">
                      <button
                        type="button"
                        onClick={() => show(i)}
                        aria-current={isActive ? "true" : undefined}
                        aria-label={`Show featured story ${i + 1}: ${s.title}`}
                        className={`relative w-full text-left flex items-stretch min-h-20 md:min-h-24 md:[@media(max-height:900px)]:min-h-0 md:[@media(max-height:900px)]:h-[clamp(4rem,10svh,6rem)] transition-colors cursor-pointer ${isActive ? "bg-white" : "hover:bg-white/60"
                          }`}
                      >
                        {/* Spacer = the lead text's left inset (keeps thumbnails aligned). On the active row it
                            builds into a solid black block from small squares, joining the main image to the
                            active thumbnail; it breaks up the same way when the row stops being active. */}
                        <span aria-hidden className="relative shrink-0 w-4 sm:w-8 md:w-16">
                          <PixelFill on={isActive} seed={step * 31 + i} />
                        </span>
                        {/* Thumbnail: flush top/bottom, square corners */}
                        <span className={`relative shrink-0 w-20 md:w-24 bg-gray-100 overflow-hidden transition-opacity ${isActive ? "opacity-100" : "opacity-60"}`}>
                          <img src={s.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
                        </span>
                        <span className={`flex flex-col justify-center gap-1 min-w-0 py-3 md:[@media(max-height:900px)]:py-2 pl-4 md:pl-6 ${PAD_R}`}>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400">
                            {[typeLabel(s), s.brand, formatNewsDate(s.date)].filter(Boolean).join(" · ")}
                          </span>
                          <span
                            className={`font-black tracking-tight leading-snug line-clamp-2 text-base md:text-sm md:[@media(min-height:860px)]:text-base transition-colors ${isActive ? "text-[#080B10]" : "text-gray-500"
                              }`}
                          >
                            {s.title}
                          </span>
                        </span>
                        {/* Progress bar for the active item while auto-rotating */}
                        {isActive && running && (
                          <motion.span
                            key={`${active}-progress`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: INTERVAL_MS / 1000, ease: "linear" }}
                            className="absolute inset-x-0 bottom-0 h-[2px] bg-black origin-left"
                            aria-hidden
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {!reduced && (
                <button
                  type="button"
                  onClick={() => setUserPaused((p) => !p)}
                  className={`w-full border-t border-gray-200 py-3 md:[@media(max-height:900px)]:py-2.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-black transition-colors cursor-pointer ${PAD_X}`}
                >
                  {userPaused ? <Play size={14} /> : <Pause size={14} />}
                  {userPaused ? "Play" : "Pause"}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
