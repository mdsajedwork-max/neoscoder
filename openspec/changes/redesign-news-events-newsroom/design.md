## Context

See proposal.md (Why) and specs/news-events/spec.md (requirements).

Current files:
- `NewsEventsClient.tsx`: showcase layout using `AccessorySplitPanel`
- `[slug]/NewsEventDetailClient.tsx`: wraps `ProductDetailsView`
- `[slug]/page.tsx`: server; static params, metadata, `notFound`
- `newsEventsData.ts`: 8 items (6 news, 2 events), with no brand field

Styling must stay within `DESIGN_SYSTEM.md`. Header and Sidebar already treat `/news-events` as a light page.

## Goals / Non-Goals

**Goals:** newsroom information architecture using only existing tokens and patterns; every item shown once; readable article page; no new dependencies.

**Non-Goals:** importing more articles; a newsletter backend; pagination URLs; i18n; changing other pages or the shared components.

## Decisions

1. **Page layout (listing).** Container `max-w-[1200px] mx-auto px-6`, on `bg-white` with an `md:pl-20` wrapper.
   ```
   HEADER    bg-gradient-to-r from-white via-[#f3f5ff] to-[#dbe1ff]/80 (Career hero gradient)
             pt-28 md:pt-36 pb-12 md:pb-16; eyebrow text-xs font-bold uppercase tracking-widest
             text-gray-500; h1 text-4xl md:text-6xl font-black uppercase tracking-tight text-[#080B10]
   FEATURED  grid md:grid-cols-2 gap-8, card bg-[#f9fafb] border border-gray-200/80 rounded-2xl
             overflow-hidden; image aspect-[4/3] object-cover; right: chip row, title
             text-2xl md:text-4xl font-black tracking-tight (sentence case), summary, "Read story"
             black pill (bg-black text-white rounded-full px-5 py-2.5 text-xs font-semibold)
   EVENTS    h2 + row of cards (grid md:grid-cols-2 lg:grid-cols-3); date badge = black square
             rounded-xl, day text-2xl font-black, month/year text-[10px] uppercase tracking-wider;
             status chip: Upcoming = bg-black text-white, Past = bg-gray-100 text-gray-600
   LATEST    Software catalog header row (h2 + search + gray pills); cards = Software catalog
             card (rounded-2xl, faint bg image, chip, h-48 object-cover image, title, line-clamp-3,
             footer date | "Read story" pill); "Load more" = outline rounded-[4px] button centered
   SIGNUP    dark card bg-[#030508] text-white rounded-[32px] p-8 md:p-12, newsletterData copy,
             input bg-white rounded-[14px] h-[56px] + Subscribe white pill
   FOOTER    <CareerFooter data={footerData} />
   ```
   Headings are uppercase only for section `h2`s and the page `h1`. Item titles stay sentence case, because long headlines in capitals hurt readability (audit finding). This is a deliberate refinement and is recorded in the guide.
2. **Partitioning:**
   - `featured` = the newest news item.
   - `events` = all events.
   - `latest` = the other news items.

   This ensures every item renders once. It is computed with `useMemo` from the sorted data.
3. **Event status computed on the client after mount.** The listing page is prerendered, so comparing against `Date.now()` during render would freeze the build date into the HTML and could cause a hydration mismatch. A `today` state is set in `useEffect`. Before mount, cards show no status chip, and the section title defaults to "Recent events". The alternative (dynamic rendering) adds server cost for one label.
4. **Filters:** state is `{ q, brand, year, visible }`. Each filter's change handler resets `visible` to 6. Pills render only when there are 2 or more distinct values. A "Load more" handler adds 6.
5. **Data:** add `brand: "AFBL" | "AVL"` to `NewsEventItem`, mapped from the source tags:
   - **AVL:** aafi-tvc-tv, overseas-export
   - **AFBL:** all the others

   Add helpers in the data file: `sortedByDate()`, `getNeighbours(slug)` → `{ newer, older }`, `getRelated(slug, n = 3)` (same brand, then same type, then newest; excluding self).
6. **Article page:** `page.tsx` (server) computes the neighbours and related items and passes plain objects to the client. It also renders JSON-LD with `<script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(ld)}} />`. The data is static and trusted; `JSON.stringify` output has `<` escaped as `<` to be safe. The client component renders:
   ```
   breadcrumb (text-sm text-gray-500, link hover:text-black)
   meta chips row (type chip, brand chip, date, location)
   h1 text-3xl md:text-5xl font-black tracking-tight text-[#080B10] (sentence case)
   image aspect-[16/9] rounded-2xl object-cover border border-gray-200/80
   body: max-w-[720px] mx-auto, p text-gray-800 text-base md:text-lg leading-relaxed, gap-5
   share row: Copy link (outline rounded-[4px]) + Facebook + LinkedIn icon buttons (rounded-full)
   prev/next: two outline cards ("Older" / "Newer" + title)
   related: 3 catalog cards (same card as LATEST)
   ```
   Share URLs:
   - `https://www.facebook.com/sharer/sharer.php?u=<url>`
   - `https://www.linkedin.com/sharing/share-offsite/?url=<url>`

   Both open in a new tab with `target="_blank" rel="noopener noreferrer"`. The URL is read from `window.location.href` after mount. "Copy link" uses `navigator.clipboard.writeText` and shows an inline "Link copied" for 2s. If the clipboard is unavailable, it falls back to selecting a hidden input.
7. **Shared card component.** Latest-news cards and related cards are the same markup, so a small local `NewsCard` lives in `src/app/news-events/NewsCard.tsx` and is used by both pages. It is one component with two users, not a framework.
8. **Removed from this route:** the `AccessorySplitPanel` and `ProductDetailsView` usage, the full-screen hero and the "Contact Us" buttons. The components themselves are untouched.
9. **Design guide:**
   - Add a "Page pattern: newsroom" section next to the product showcase one, with the section order, the partition rule and the sentence-case title rule.
   - Narrow product showcase's "use for" line to products only.

## Risks / Trade-offs

- [The events strip has only 2 past events today] → The section still reads correctly as "Recent events". It becomes "Upcoming" automatically when future events are added.
- [With 5 latest-news items, "Load more" and the year pills won't appear] → This is expected by the spec; verify the logic by temporarily lowering the page size during testing, not in shipped code.
- [External images (CMS blob) could be slow or missing] → Cards use a fixed aspect box with `bg-gray-100`, so the layout doesn't shift. Broken images leave a neutral box.
- [This supersedes `align-news-events-showcase-style` requirements] → Archive that change without syncing its spec (`openspec archive align-news-events-showcase-style --skip-specs`), or this spec and the old one will conflict at archive time.
