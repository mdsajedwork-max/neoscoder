## Context

Reference pages are `src/app/software/SoftwareClient.tsx` and `src/app/accessories/AccessoriesClient.tsx`. Each one is: hero section → divider → `AccessorySplitPanel` pairs → catalog grid → dark dotted footer. Their detail pages wrap `ProductDetailsView` on `bg-[#fafafa]`.

Today `/news-events` is a gradient hero, a framed-card grid and `CareerFooter`. Its data (`newsEventsData.items`: slug, type, title, date, location?, excerpt, image, body[]) already covers every field the showcase pieces need.

## Goals / Non-Goals

**Goals:** pixel-level match with the Software page by reusing its components and copying its exact class strings. No new visual patterns.

**Non-Goals:**
- Refactoring Software/Accessories into a shared page template. That would touch working pages; it can be a later change.
- Changing `AccessorySplitPanel` or `ProductDetailsView`.
- Changing data content or URLs.

## Decisions

1. **Split panels reuse `AccessorySplitPanel` unchanged.** The mapping is:
   - `category` ← `"NEWS · 12 OCT 2026"` (type and formatted date)
   - `description` ← `excerpt`
   - `image` and `bgImage` ← `image`
   - `onDetailsClick` ← `router.push(/news-events/<slug>)`
   - `onContactClick` ← go to `/support`

   Pairing follows the same `productPairs` chunk-by-2 logic as Software, with `bordered`/`fullWidth` set the same way. The alternative was a new news-specific panel, which would duplicate 130 lines.
2. **The hero is copied inline from the Software hero** (same section and class strings, `motion` props and Details/Contact buttons), with data from the newest item. There is no shared hero component to reuse, and extracting one would touch Software/Accessories (a non-goal).
3. **Item allocation:** sort by date descending.
   - `[0]` goes to the hero.
   - `[1..4]` go to split panels (max 2 rows, so the page stays a reasonable length).
   - The catalog lists **all** items, so search and filter always cover everything.
4. **The catalog copies the Software catalog markup:**
   - header row with an `h2` "NEWS & EVENTS ARCHIVE", a subtitle, the `bg-gray-100 rounded-full` search box and gray filter pills (active `bg-black text-white`)
   - cards: `bg-[#f9fafb] border border-gray-200/80 rounded-2xl p-6` with a faint background image, a type chip, the image (`h-48`, `object-cover rounded-xl`, because these are photos rather than product cut-outs), title and excerpt
   - card footer: date on the left, a black "Details" pill on the right
   - empty state: reuse the dashed empty-state pattern from `DESIGN_SYSTEM.md`
5. **The article page is a new `NewsEventDetailClient.tsx` wrapping `ProductDetailsView`**, inside the same `<main className="w-full pt-28 md:pt-36 pb-24 px-6 max-w-6xl mx-auto ...">` on `bg-[#fafafa]` as `SoftwareDetailClient`. The mapping is:
   - `name` ← title
   - `price` (the subtitle line) ← `"10 Dec 2026 · ICCB, Dhaka"`
   - `description` ← `body.join(" ")`
   - `specs` ← `[Type, Date, Location?]`
   - `imageSrc` ← image
   - `onBack` → `/news-events`
   - `onContactClick` → `/support`

   The `page.tsx` server component keeps `generateStaticParams`, metadata and `notFound`. No `highlights` data field is needed: the Overview tab hides the highlights list when it is empty.
6. **Don't copy two Software quirks:** rendering `<Header/>`/`<Sidebar/>` inside the page (the root layout already renders them), and the theme-forcing `useEffect` (`/news-events` is already in the Header and Sidebar light-page lists).
7. **Footer:** keep `CareerFooter`. Its markup is identical to the Software inline footer.
8. **Design guide:** add a "Product showcase page" pattern to `DESIGN_SYSTEM.md` §7, covering the section order, the components, and when to use it versus the editorial (Career/About) layout.

## Risks / Trade-offs

- [Photos (not cut-out product renders) inside `AccessorySplitPanel` use `object-contain` + `drop-shadow-2xl`, so they show as floating rectangles] → This is acceptable and matches how the Software screenshots look. Check visually in the browser.
- [`ProductDetailsView` labels its action "Contact Us" and its tab "Specification", which reads slightly product-ish for news] → Accepted for consistency. Revisit only if the team asks.
- [Copied hero and catalog markup can drift from Software later] → The design guide section names `SoftwareClient.tsx` as the source of truth. A shared template can come in a follow-up change.
