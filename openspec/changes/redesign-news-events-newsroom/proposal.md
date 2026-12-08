## Why

A UX audit of `/news-events` (with real Akij Venture content) found that it uses the right design system but the wrong page structure: a product showcase holding news.
- The page never says "News & Events" at the top.
- The hero is taller than the screen, sets a 12-word headline in 76px capitals and shows the same photo twice.
- 5 of 8 items appear twice.
- The list of news starts about 3,700px down.
- Every story carries a "Contact Us" sales button.
- Article pages use the product detail view: a "Specification" tab and merged paragraphs.
- Events show no upcoming or past status.

Visitors expect a newsroom: scan the latest, filter, read comfortably, share.

## What Changes

- **Listing page → newsroom structure**, keeping all design-system styling (ink headings, gray pills, `rounded-2xl` cards, dark footer):
  1. A compact page header: "Newsroom" eyebrow, "News & Events" `h1`, a one-line intro (about 40vh, not full screen).
  2. A featured story: the newest item as a 2-column card (image | type, brand, date, sentence-case title, summary, "Read story").
  3. An events strip: event cards with a date badge and location, labelled **Upcoming** or **Past** by comparing the event date with today.
  4. "Latest news": search, **brand** pills and year pills over the remaining news items (events live only in the events strip). No item appears twice on the page. "Load more" shows 6 at a time.
  5. A newsletter signup block (dark card, existing `newsletterData` copy, local success message only), then the dark footer.
- **Article page → editorial reading layout** (replaces `ProductDetailsView`):
  - breadcrumb, a meta row (date, brand, type, location), a sentence-case `h1`
  - a full-width image, a readable ~720px column with real paragraphs
  - share actions (copy link, Facebook, LinkedIn), previous/next article and 3 related stories
  - `NewsArticle`/`Event` JSON-LD
- **Data:** add a `brand` field (AFBL/AVL, from the source page tags) to every item.
- **Design guide:** add a "Newsroom page" pattern to `DESIGN_SYSTEM.md` and mark product showcase as for products only.
- **Removed:** the full-screen hero, `AccessorySplitPanel` use and "Contact Us" on this page.
- **Superseded:** the layout requirements of the unarchived change `align-news-events-showcase-style` (featured hero, split panels, product detail view). That change should be archived without syncing its spec, so this change's `news-events` spec is the source of truth.

## Capabilities

### New Capabilities
- `news-events`: the newsroom listing page and the article reading page, covering structure, filtering, loading, event status, sharing, navigation and structured data.

### Modified Capabilities
<!-- none: no main specs exist yet (openspec/specs is empty) -->

## Impact

- **Code:**
  - `src/app/news-events/NewsEventsClient.tsx` is rewritten.
  - `src/app/news-events/[slug]/NewsEventDetailClient.tsx` is rewritten.
  - `src/app/news-events/[slug]/page.tsx` gains JSON-LD and prev/next/related props.
  - `src/data/newsEventsData.ts` gets a `brand` field and helpers.
  - `DESIGN_SYSTEM.md` gets a new section.
- **Unchanged:** URLs, menu, sitemap, metadata, `AccessorySplitPanel`, `ProductDetailsView`, the other pages.
- **Dependencies:** none (share uses plain links and `navigator.clipboard`).
- **Out of scope:** importing the other 97 Akij articles; a real newsletter backend.
