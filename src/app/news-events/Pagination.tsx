"use client";

import React, { useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GUTTER_L, GUTTER_R } from "./gutter";

// ---- ?<key>=N in the URL (default "page"), without useSearchParams (which would client-render the whole prerendered
// page). Back/forward (popstate) and our own pushState both notify subscribers.
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  window.addEventListener("popstate", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("popstate", cb);
  };
};
const readPage = (key: string) =>
  Math.max(1, parseInt(new URLSearchParams(window.location.search).get(key) ?? "1", 10) || 1);

// Each list uses its own key (e.g. "page" for news, "events" for events) so they page independently.
export function usePageParam(key = "page"): [number, (page: number, mode?: "push" | "replace") => void] {
  const page = useSyncExternalStore(subscribe, () => readPage(key), () => 1);
  const setPage = (next: number, mode: "push" | "replace" = "push") => {
    const url = new URL(window.location.href);
    if (next <= 1) url.searchParams.delete(key);
    else url.searchParams.set(key, String(next));
    if (url.href === window.location.href) return;
    window.history[mode === "push" ? "pushState" : "replaceState"](window.history.state, "", url);
    notify();
  };
  return [page, setPage];
}

// ---- Page list with ellipses: always first, last, current ±1.
export function pageList(current: number, total: number): (number | "...")[] {
  const keep = new Set([1, total, current - 1, current, current + 1].filter((p) => p >= 1 && p <= total));
  const sorted = [...keep].sort((a, b) => a - b);
  const out: (number | "...")[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push(p - sorted[i - 1] === 2 ? p - 1 : "...");
    out.push(p);
  });
  return out;
}

const edgeBtn =
  "flex-1 flex items-center gap-2 h-full text-xs md:text-sm font-bold uppercase tracking-wider text-[#080B10] transition-colors cursor-pointer hover:bg-[#f9fafb] disabled:text-gray-300 disabled:cursor-not-allowed disabled:hover:bg-transparent";

// Boxy, edge-to-edge strip (same language as the event rows): full-width bottom divider, square
// cells split by vertical lines, no rounding or gaps; active page = solid black cell. Prev/Next sit
// on the header-aligned gutters. Render it as a direct child of an `@container` full-width section.
export default function Pagination({
  page,
  total,
  onChange,
  label = "Pagination",
  className = "",
}: {
  page: number;
  total: number;
  onChange: (page: number) => void;
  label?: string;
  className?: string;
}) {
  if (total <= 1) return null;
  return (
    <nav aria-label={label} className={`w-full flex items-stretch h-14 md:h-16 border-b border-gray-200 ${className}`}>
      <button type="button" className={`${edgeBtn} justify-start pr-4 ${GUTTER_L}`} onClick={() => onChange(page - 1)} disabled={page <= 1} aria-label="Previous page">
        <ChevronLeft size={18} />
        <span className="hidden sm:inline">Prev</span>
      </button>

      <ol className="flex items-stretch border-x border-gray-200">
        {pageList(page, total).map((p, i) =>
          p === "..." ? (
            <li key={`gap-${i}`} className="w-10 md:w-14 flex items-center justify-center border-r border-gray-200 last:border-r-0 text-sm font-bold text-gray-400" aria-hidden>
              …
            </li>
          ) : (
            <li key={p} className="border-r border-gray-200 last:border-r-0">
              <button
                type="button"
                onClick={() => onChange(p)}
                aria-current={p === page ? "page" : undefined}
                aria-label={`Page ${p}`}
                className={`w-10 md:w-14 h-full text-sm font-bold transition-colors cursor-pointer ${p === page ? "bg-black text-white" : "text-gray-600 hover:bg-[#f9fafb] hover:text-black"
                  }`}
              >
                {p}
              </button>
            </li>
          )
        )}
      </ol>

      <button type="button" className={`${edgeBtn} justify-end pl-4 ${GUTTER_R}`} onClick={() => onChange(page + 1)} disabled={page >= total} aria-label="Next page">
        <span className="hidden sm:inline">Next</span>
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}
