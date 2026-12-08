## 1. Data

- [x] 1.1 Add `brand: "AFBL" | "AVL"` to `NewsEventItem` and every item (AVL: aafi-tvc-tv, overseas-export; AFBL: the rest); verify `npx tsc --noEmit` passes
- [x] 1.2 Add `sortedByDate()`, `getNeighbours(slug)` and `getRelated(slug, n)` helpers to `newsEventsData.ts`; verify in the browser console (or a quick node check) that `getNeighbours("clemon-test-debut")` has no newer item and `getRelated` never returns the same slug

## 2. Shared card

- [x] 2.1 Create `src/app/news-events/NewsCard.tsx` (Software catalog card markup, sentence-case title, date footer, "Read story" pill linking to the article); verify it renders in both list and related sections

## 3. Listing page

- [x] 3.1 Rewrite `NewsEventsClient.tsx` header + featured story per design.md §1–2; verify at 1440x900 the only `h1` is "News & Events" and the featured image and title are visible without scrolling
- [x] 3.2 Add events strip with date badges and client-computed Upcoming/Past status and section title; verify current data shows "Recent events" with 2 "Past" cards, and temporarily dating one event in the future flips it to "Upcoming" first (revert after)
- [x] 3.3 Add "Latest news" (featured and events excluded) with search, brand pills, year pills (each only when ≥2 values), load-more of 6 and empty state; verify AVL shows 1 item, a nonsense search shows the empty state, and no item on the page appears twice
- [x] 3.4 Add newsletter signup block with local success message; verify valid email shows success with no network request and an invalid email is blocked by native validation
- [x] 3.5 Remove `AccessorySplitPanel`, full-screen hero and all "Contact Us"/"Details" item actions from the route; verify grep finds none under `src/app/news-events`

## 4. Article page

- [x] 4.1 Update `[slug]/page.tsx` to pass neighbours and related items and render `NewsArticle`/`Event` JSON-LD; verify `/news-events/dca-champion-by-clemon` HTML contains `"@type":"Event"` with startDate 2024-03-07
- [x] 4.2 Rewrite `NewsEventDetailClient.tsx` as the editorial layout (breadcrumb, meta row, sentence-case `h1`, full-width image, paragraphs in ≤720px column); verify a 2-paragraph article shows 2 `<p>` elements in the body
- [x] 4.3 Add share row (Copy link with "Link copied", Facebook, LinkedIn new-tab links), prev/next and 3 related cards; verify the newest article has no "Newer" link and Copy link shows the confirmation

## 5. Guide and verification

- [x] 5.1 Add "Page pattern: newsroom" to `DESIGN_SYSTEM.md` and narrow product showcase to products; verify named classes/components exist
- [x] 5.2 Run `npx eslint src/app/news-events` (no errors) and `npm run build` (all `/news-events/*` prerender)
- [x] 5.3 Browser check at 1440, 1024, 768 and 375 widths: listing and one article; confirm no horizontal overflow, light header/sidebar, and that unknown slug returns 404 with noindex
