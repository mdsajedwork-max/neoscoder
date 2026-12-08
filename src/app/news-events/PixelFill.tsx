"use client";

import React, { useEffect, useMemo, useRef } from "react";

// ---- Pixel fill for the active row's spacer: an 8 x 12 grid of small black squares. Each square
// starts just outside the strip's left edge and SLIDES in to its slot; the order is shuffled on every
// change (seeded by `seed`, so the first render is identical on server and client). When the row
// stops being active the squares slide back out to the left, again in a fresh random order.
export const PIXEL_COLS = 8;
export const PIXEL_ROWS = 12;
export const PIXEL_COUNT = PIXEL_COLS * PIXEL_ROWS;
export const PIXEL_SPREAD_MS = 420; // first to last square start
export const PIXEL_SLIDE_MS = 220; // each square's travel time
export const PIXEL_DONE_MS = PIXEL_SPREAD_MS + PIXEL_SLIDE_MS;

// Small seeded PRNG (mulberry32) -> random order per seed, reproducible across server/client.
export function seededDelays(seed: number): number[] {
  let t = seed >>> 0;
  const rand = () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
  return Array.from({ length: PIXEL_COUNT }, () => Math.round(rand() * PIXEL_SPREAD_MS));
}

export function PixelFill({ on, seed }: { on: boolean; seed: number }) {
  const delays = useMemo(() => seededDelays(seed), [seed]);
  return (
    <span aria-hidden className="absolute inset-0 overflow-hidden">
      {/* Solid layer: on only once every square has landed (hides sub-pixel seams), off instantly. */}
      <span
        style={{ transitionDelay: on ? `${PIXEL_DONE_MS}ms` : "0ms" }}
        className={`absolute inset-0 bg-black transition-opacity duration-0 motion-reduce:transition-none ${on ? "opacity-100" : "opacity-0"}`}
      />
      <span className="absolute inset-0 grid grid-cols-8 grid-rows-12">
        {delays.map((delay, i) => {
          const col = i % PIXEL_COLS;
          return (
            <span
              key={i}
              style={{
                transitionDelay: `${delay}ms`,
                transitionDuration: `${PIXEL_SLIDE_MS}ms`,
                // Off: parked just past the strip's left edge (clipped); on: in its slot.
                transform: on ? "translateX(0)" : `translateX(-${(col + 1) * 100}%)`,
              }}
              className="bg-black transition-transform ease-out motion-reduce:transition-none"
            />
          );
        })}
      </span>
    </span>
  );
}

// Small stable hash (FNV-1a) -> seed from a string, e.g. a slug, so the order is random-looking
// but identical on server and client.
export function seedFrom(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return h >>> 0;
}

// ---- Build-on-view version: builds the black block once, when it first scrolls into view (page
// load or in-app navigation). Uses the Web Animations API (element.animate), not CSS @keyframes:
// the dev CSS pipeline was silently dropping our keyframes, and this needs none.
// Server markup = START state (squares parked just past the left edge, solid layer hidden, parent
// text black), so without JS the date is still readable. With reduced motion the final state is
// applied instantly. The parent (e.g. the <time>) should be `relative` with content at `z-10`;
// its text colour is animated black -> white once the block is solid.
export function PixelBuild({ seed }: { seed: number }) {
  const delays = useMemo(() => seededDelays(seed), [seed]);
  const rootRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const squares = Array.from(root.querySelectorAll<HTMLElement>("[data-px]"));
    const solid = root.querySelector<HTMLElement>("[data-px-solid]");
    const text = root.parentElement;
    const anims: Animation[] = [];

    const finish = () => {
      squares.forEach((el) => (el.style.transform = "none"));
      if (solid) solid.style.opacity = "1";
      if (text) text.style.color = "#fff";
    };
    const play = () => {
      squares.forEach((el, i) => {
        anims.push(
          el.animate([{ transform: el.style.transform }, { transform: "none" }], {
            duration: PIXEL_SLIDE_MS,
            delay: delays[i],
            easing: "ease-out",
            fill: "both",
          })
        );
      });
      if (solid) anims.push(solid.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1, delay: PIXEL_DONE_MS, fill: "both" }));
      if (text)
        anims.push(text.animate([{ color: "#000" }, { color: "#fff" }], { duration: 200, delay: PIXEL_DONE_MS, easing: "ease-out", fill: "both" }));
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("animate" in root)) {
      finish();
      return;
    }
    if (!("IntersectionObserver" in window)) {
      play();
      return () => anims.forEach((a) => a.cancel());
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          play();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(root);
    return () => {
      io.disconnect();
      anims.forEach((a) => a.cancel());
    };
  }, [delays]);

  return (
    <span ref={rootRef} aria-hidden className="absolute inset-0 overflow-hidden">
      <span data-px-solid="" style={{ opacity: 0 }} className="absolute inset-0 bg-black" />
      <span className="absolute inset-0 grid grid-cols-8 grid-rows-12">
        {delays.map((_, i) => (
          <span
            key={i}
            data-px=""
            style={{ transform: `translateX(-${((i % PIXEL_COLS) + 1) * 100}%)` }}
            className="bg-black"
          />
        ))}
      </span>
    </span>
  );
}
