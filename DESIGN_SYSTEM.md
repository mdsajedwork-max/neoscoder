# NeosCoder Design System

The rulebook for any UI work on this site. It describes the design that **already exists** and tells new work what to pick so it looks native.

- **Current**: what the code does today. Counts come from `src/**/*.tsx`.
- **Use**: what new work should do.

Stack: Next.js + Tailwind v4 (`@import "tailwindcss"` in `src/app/globals.css`), framer-motion, GSAP. Styling is plain Tailwind classes in JSX, with no component library.

---

## 1. Principles

1. **Monochrome first.** Black, white and gray carry the brand. Color is an exception, scoped to a product.
2. **Bold and uppercase headlines.** Heavy weights (`font-black`/`font-bold`), uppercase, tight tracking.
3. **Hard frames for content, pills for actions.** Thick black borders around media and editorial blocks. Rounded pills for buttons and chips.
4. **Motion reveals, never decorates.** Elements fade or slide in once on scroll. The cinematic GSAP motion lives only on the home page.
5. **Copy what exists.** Before inventing a class combo, find the nearest existing component and reuse its classes.

---

## 2. Surface modes

The site has two looks. Pick one per page and don't mix them inside a section.

```
 DARK / CINEMATIC (home "/")           LIGHT / EDITORIAL (all inner pages)
 +----------------------------+        +----------------------------+
 | bg-[#030514]               |        | bg-white, bg-[#f9fafb]     |
 | text-white, text-gray-400  |        | text-[#080B10], gray-500+  |
 | border-white/10            |        | border-black, gray-200     |
 | glass: bg-black/xx +       |        | frames: border-[3px]       |
 |   backdrop-blur-md         |        |   border-black             |
 | GSAP ScrollTrigger scenes  |        | framer whileInView fades   |
 +----------------------------+        +----------------------------+
```

Dark accents can still appear on light pages as solid feature blocks, for example the dark hero half `bg-[#080B10]` in `src/app/career/[id]/CareerDetailClient.tsx`.

The Header and Sidebar switch automatically between the light and dark variants (`isLight` in `src/components/Header.tsx` / `Sidebar.tsx`). Don't restyle them per page.

---

## 3. Color

### Core palette

| Name | Value | Tailwind | Role |
|---|---|---|---|
| Night | `#030514` | `bg-[#030514]` / `--background` | Home page and app background |
| Ink | `#080B10` | `text-[#080B10]`, `bg-[#080B10]` | Default heading text and dark fills on light pages (26 uses) |
| Black | `#000` | `text-black`, `bg-black`, `border-black` | Primary buttons, frames, body text on light |
| White | `#fff` | `text-white`, `bg-white` | Text on dark, light page surfaces, on-dark buttons |
| Off-white | `#f9fafb` / `#fafafa` | `bg-[#f9fafb]`, `bg-gray-50` | Alternate light section background |

### Grays (Tailwind `gray-*`)

| Role | Light surface | Dark surface |
|---|---|---|
| Heading | `text-[#080B10]` / `text-gray-900` | `text-white` |
| Body | `text-gray-700`, `text-gray-800` | `text-gray-300`, `text-white/70` |
| Muted / meta | `text-gray-500` | `text-gray-400`, `text-white/50` |
| Labels | `text-gray-400` (uppercase) | `text-gray-400` |
| Hairline borders | `border-gray-200`, `border-gray-100` | `border-white/10`, `border-white/20` |
| Subtle fills | `bg-gray-50`, `bg-gray-100`, `bg-black/5` | `bg-white/5`, `bg-white/10` |
| Scrims | `bg-black/60` to `bg-black/90` | same |

### Accent colors (scoped, not global)

| Color | Where it belongs |
|---|---|
| `#3b82f6` (`--primary`), `#2563eb`, `#60a5fa` | Home globe and `.pipe-gradient` only |
| `#ff007f`, `#ff2b84` | Skybook page |
| `#a86a42`, `#f3924d`, `#ffb75e` | Skybook / product-specific art |
| `#00e5ff`, `#61dafb` | Tech illustrations / logos |
| `text-blue-600` | Hover on job titles (`CareerPositions.tsx`) |
| `text-red-500` | Errors and required markers only |

**Use:** new work stays monochrome. Use an accent only inside its own product page. Never introduce a new site-wide accent without a design decision.

---

## 4. Typography

### Font

- **Outfit** is the only typeface in use (`--font-sans`, loaded in `src/app/layout.tsx`).
- **Tektur** (`--font-display`) is loaded but **unused**. Treat it as reserved and don't adopt it without a design decision.

### Weight roles

| Weight | Class | Use |
|---|---|---|
| 900 | `font-black` | Display and section headings |
| 800 | `font-extrabold` | Small uppercase badges and chips |
| 700 | `font-bold` | Buttons, labels, card titles (the most used) |
| 600 | `font-semibold` | Meta rows, emphasized body |
| 500 | `font-medium` | Nav links, light buttons |
| 400 | `font-normal` | Long-form body |

### Size scale (use these)

| Role | Classes |
|---|---|
| Micro label | `text-[10px]` / `text-xs` + `uppercase tracking-wider font-bold` |
| Meta / small body | `text-xs md:text-sm` |
| Body | `text-sm md:text-base leading-relaxed` |
| Lead paragraph | `text-base md:text-lg` |
| Card title | `text-lg md:text-xl font-black uppercase tracking-tight` |
| Section heading (H2) | `text-2xl md:text-3xl font-black uppercase tracking-tight` |
| Page heading (H1) | `text-4xl md:text-5xl` and up, `font-black uppercase leading-none tracking-tight` |
| Display | `text-6xl` / `text-7xl` (hero only) |

**Legacy, don't add more:** one-off sizes `text-[9px] [11px] [13px] [15px] [16px] [17px] [18px] [22px] [28px] [40px] [56px]`. Leave the existing ones alone and use the scale above for new work.

### Rules

- Headings: `uppercase` + `tracking-tight`. Labels: `uppercase` + `tracking-wider` (or `tracking-widest` / `tracking-[0.2em]` for tiny eyebrow text).
- Body: sentence case, `leading-relaxed`.
- Italic is not part of the style.

Example heading (`src/app/career/[id]/CareerDetailClient.tsx`):

```html
<h2 class="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#080B10] mb-3">
```

Example label:

```html
<span class="text-xs font-bold uppercase tracking-wider text-gray-400">
```

---

## 5. Spacing and layout

| Token | Classes | Notes |
|---|---|---|
| Inline gap | `gap-1`, `gap-2`, `gap-3` | Icon + text, chips |
| Stack gap | `gap-4`, `gap-6`, `gap-8` | Inside cards and forms |
| Column gap | `gap-12`, `gap-16`, `gap-20` | Two-column sections |
| Card padding | `p-5 md:p-6`, `p-6`, `p-8` | |
| Button padding | `px-4 py-2` to `md:px-6 md:py-3`; full-width `py-4` | |
| Section padding | `py-20 md:py-28` (also `py-24`), `px-6` | |
| Page gutter | `px-4 sm:px-8 md:px-16` | Matches the Header |

### Widths

- Page container: `max-w-[1440px] mx-auto` (Header). Content sections use `max-w-[1200px]`.
- Text blocks: `max-w-[500px]` to `max-w-[600px]`. Narrow cards: `max-w-[340px]`.

### Chrome offsets

- The Sidebar is a fixed rail, `w-16 md:w-20`, shown on `md` and up.
- The Header is `fixed`, `h-16 md:h-24`, `md:left-20`.
- Page content must leave room for both.
- Main menu items live in `headerData.navLinks` **and** the hardcoded list in `Sidebar.tsx`. Update both. The header shows inline links from `lg:` up (`gap-4 xl:gap-8`). Below that, use the Sidebar menu (md) or the mobile drawer.
- A new light page must be added to `lightPages` in `Header.tsx` and to `isLight` in `Sidebar.tsx`.

### Breakpoints

- Mobile-first, with `md:` (768px) as the main switch (about 900 uses). Use `sm:` for small tweaks and `lg:` for two-column splits. `xl:` is rarely needed.
- Home page mobile overrides live in `globals.css` under `@media (max-width: 767px)`.

---

## 6. Shape

### Radius by role

```
 SHARP  rounded-none / rounded-sm   -> media frames, editorial cards, header Support btn,
                                       Skybook Details/Contact buttons
 PILL   rounded-full                -> CTAs, icon buttons, chips, badges, status pills
 SOFT   rounded-xl / rounded-2xl    -> list rows (job cards), modals (md:rounded-3xl), modal inputs,
                                       dropdowns, empty states
```

Don't use `rounded-md` or `rounded-lg` for new work. They show up only occasionally in the code.

### Borders

| Weight | Classes | Use |
|---|---|---|
| Hero frame | `border-[3px] border-black` | Media and feature cards (`CareerJoin.tsx`, `CareerPositions.tsx`) |
| Strong | `border-2 border-black` / `border-2 border-gray-400` | Secondary buttons, emphasis |
| Hairline | `border border-gray-200` (light), `border border-white/10` (dark) | Rows, dividers, glass edges |
| Empty state | `border border-dashed border-gray-200` | |

### Shadows

- `shadow-sm`: chips and hairline cards.
- `shadow-md` / `shadow-lg`: framed cards and buttons.
- `shadow-2xl`: modals and floating devices only.
- On dark surfaces, pair shadows with `shadow-black/20`.

### Glass (dark surfaces, and light nav)

```
bg-[#030514]/75 backdrop-blur-md border-b border-white/10     (Header, dark)
bg-white/80 backdrop-blur-md border-b border-black/10          (Header, light)
bg-black/60 backdrop-blur-md                                   (modal scrim)
```

---

## 7. Components

Copy these class strings. Each one exists in the codebase today.

### Buttons

| Variant | Classes | Source |
|---|---|---|
| Primary (pill) | `w-full py-4 bg-black text-white rounded-full font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors shadow-lg` | `SkybookProSection.tsx` |
| Primary (sharp) | `flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 bg-black text-white rounded-sm font-bold hover:bg-gray-800 transition-colors` | `SkybookProSection.tsx` |
| Secondary (outline) | `flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 border-2 border-gray-400 text-gray-800 rounded-sm font-bold hover:bg-gray-100 transition-colors` | `SkybookProSection.tsx` |
| On-dark | `bg-white text-black px-3 py-1.5 md:px-4 md:py-2 font-medium text-xs md:text-sm flex items-center gap-1 md:gap-2 hover:bg-white/90 transition-colors rounded-sm` | `Header.tsx` (Support) |
| Icon circle | `w-8 h-8 rounded-full bg-white flex items-center justify-center text-black group-hover:bg-gray-200 transition-colors shrink-0` | `AccessoriesClient.tsx` |

Rules:
- Buttons use `font-bold` (`font-medium` on small nav buttons).
- Arrow or icons from `lucide-react` go on the right with `gap-2`.
- Hover darkens (`hover:bg-gray-800`) or tints (`hover:bg-gray-100`). No scale bounce.

### Framed media / feature card

```html
<div class="w-full border-[3px] border-black bg-white overflow-hidden shadow-md">
```

Images inside use `w-full h-full object-cover`. Source: `CareerJoin.tsx`, `CareerPositions.tsx`.

### List row card (jobs and similar)

```html
<div class="w-full border border-gray-200 hover:border-black/50 p-5 md:p-6 flex flex-col sm:flex-row
            sm:items-center justify-between gap-4 transition-all duration-300
            bg-[#fafafa]/50 hover:bg-white rounded-xl">
```

### Chip / badge

```html
<span class="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider
             text-gray-700 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full
             border border-gray-200/90">
```

Source: `SoftwareClient.tsx`.

### Forms

- Label: `block text-xs font-bold text-black mb-1.5 uppercase tracking-wider` (`SupportClient.tsx`). In modals, use `text-gray-700` instead of `text-black`.
- Required marker: `<span class="text-red-500">*</span>`.
- Input, page (pill): `w-full bg-white border border-gray-300 rounded-full py-3.5 px-6 text-sm text-black placeholder:text-gray-400 focus:outline-none focus:border-black transition-colors shadow-sm` (`SupportClient.tsx`).
- Input, modal (soft): `w-full bg-gray-50 border border-gray-200 focus:border-black focus:bg-white rounded-xl py-3 px-4 text-sm text-black placeholder-gray-400 outline-none transition-all` (`JobApplicationModal.tsx`).
- Input on dark (newsletter): a white block `bg-white rounded-[14px] h-[65px] focus-within:ring-4 focus-within:ring-gray-300/50`.
- Errors: `text-red-500 text-sm`. Success: a toast or inline check (`CheckCircle2`).

### Modal

```html
<div class="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-md flex items-center justify-center
            p-4 md:p-6 pt-20 md:pt-28 pb-6 overflow-y-auto">
```

Panel: `w-full max-w-2xl bg-white text-black rounded-2xl md:rounded-3xl p-6 md:p-10 shadow-2xl my-auto relative border border-gray-100 max-h-[82vh] overflow-y-auto`. Lock body scroll while it is open. Source: `JobApplicationModal.tsx`.

### Page pattern: product showcase (Accessories, Software)

Use this for **product** catalogue pages only. Its full-screen hero and huge uppercase titles suit short product names, not headlines. For news, articles or events, use the newsroom pattern below. Use the editorial layout (Career/About: gradient hero, `border-[3px]` frames) for company or story pages.

```
 1. FEATURED HERO   section min-h-screen py-24 md:py-32 bg-[#f9fafb] border-b border-gray-100
                    faint bg photo (absolute inset-0 opacity-20), centered:
                    eyebrow  text-xs font-bold text-gray-400 uppercase tracking-widest
                    h1       text-5xl md:text-7xl lg:text-[76px] font-black uppercase text-[#080B10]
                    p        text-gray-600 text-base md:text-[18px] leading-[1.6]
                    image    object-contain max-h-[460px] drop-shadow-3xl
                    [Details outline rounded-[4px]] [Contact Us bg-black rounded-[4px] + Plus circle]
    divider         div w-full h-2 md:h-5 bg-white border-y border-gray-100/30
 2. SPLIT PANELS    section min-h-[90vh] flex-col md:flex-row, 2 x <AccessorySplitPanel>
                    (odd last item -> fullWidth), divider after each row
 3. CATALOG         section max-w-[1340px] py-20: h2 + subtitle | search pill + gray filter pills
                    cards bg-[#f9fafb] border-gray-200/80 rounded-2xl p-6, faint bg image,
                    chip, image h-48, title, line-clamp-3 text, footer border-t + black Details pill
 4. FOOTER          <CareerFooter data={footerData} /> (dark dotted)
 DETAIL PAGE        bg-[#fafafa] main pt-28 md:pt-36 max-w-6xl -> <ProductDetailsView>
```

Source of truth: `src/app/software/SoftwareClient.tsx` and `src/components/AccessorySplitPanel.tsx`.
- Filter pills here are `bg-gray-100 text-gray-600`, with the active one `bg-black text-white`.
- Buttons here are `rounded-[4px]`, not pills, except the small card "Details" button.
- Don't render `<Header/>`/`<Sidebar/>` inside a page (the root layout does that). Add the route to the light-page lists instead of forcing the theme in a `useEffect`.

### Page pattern: newsroom (News & Events)

Use this for time-based content: news, press releases, events. It uses the same tokens as above, arranged for scanning and reading.

```
 0. PAGE TITLE    <h1 className="sr-only">News & Events</h1> only. No visible title band: the
                  active menu item already says where you are, and the news should lead.
 1+2. HERO        FULL-BLEED 2-col band right under the fixed header (pt-16 md:pt-24, no margin,
                  no radius), bg-[#f9fafb] border-b border-gray-200/80:
                  FITS THE SCREEN ONLY ON LAPTOP HEIGHTS (md+ and viewport <= 900px tall, variant
                  md:[@media(max-height:900px)]:): height = 100svh minus the 6rem header, min 560px,
                  image fills the row, index rows clamp(4rem,10svh,6rem). Taller (desktop) screens
                  and mobile keep the NATURAL height (image md:min-h-[480px], rows md:min-h-24).
                  Type tiers: below 860px tall -> title text-3xl, lead py-6 / gap-3, 2-line summary;
                  860px+ -> text-4xl, py-12, gap-4, 3-line summary.
                  left  = LEAD image (absolute fill, aspect-[4/3] on mobile, md:min-h-[480px])
                  right = text column, NO max-width: FIXED-HEIGHT lead block ("Featured" chip,
                          type . brand . n/N on one line; h2 line-clamp-2 min-h-[2.5em]; summary
                          line-clamp-3 min-h-[4.875em]; date + "Read story" pill), padded with the
                          header gutter px-4 sm:px-8 md:px-16.
                          Below it an INDEX of all featured posts spanning the FULL column width:
                          rows have no rounding; each row starts with a spacer w-4 sm:w-8 md:w-16
                          (= the lead text inset) so the thumbnail (w-20 md:w-24) aligns with the
                          lead text; the ACTIVE row's spacer BUILDS a black block from an 8x12
                          grid of small squares, each SLIDING in from just past the strip's left
                          edge in a RANDOM order that changes on every switch (seeded PRNG, start
                          times spread over 420ms, 220ms slide, solid underlay once landed); when
                          inactive they slide back out to the left in a new random order
                          (<PixelFill> in src/app/news-events/PixelFill.tsx, shared with the
                          article date block's load animation; instant with reduced motion); thumbnails flush top/bottom, square corners; text pl-4 md:pl-6 + the same header-matched right padding; border-t
                          dividers; active = bg-white + full-width 2px black progress bar; then a
                          full-width Pause/Play row. Right padding everywhere in the hero:
                          md:pr-[calc(4rem_+_max(0px,(100cqw_-_1440px)/2))] on an @container section,
                          so text ends under the header's Support button at any width.
                  Lead CYCLES every 6s through the featured posts (crossfade). Clicking an index
                  row shows that post. Pauses only while hovering/focusing the LEAD IMAGE or TITLE
                  (not the rest of the hero or the list), on Pause, and while the tab is hidden;
                  never auto-plays with prefers-reduced-motion. Component: FeaturedHero.tsx.
                  Items: those flagged `featured: true` (newest first, max 4); none flagged ->
                  newest news item alone (no cycling, no index); flagged beyond 4 -> back into lists.
 3. EVENTS        header like LATEST NEWS: h2 + "N events" (filtered count) on the left,
                  [Brand v] [Year v] [Search] on the right (same FilterSelect / SearchBox /
                  EmptyState components and filterItems() helper as Latest news; own state,
                  changing a filter resets ?events to page 1);
                  EVENT ROWS (same language as the hero list) in a 2-COLUMN grid on md+ (1 column
                  on mobile), @container section. DIVIDERS RUN EDGE TO EDGE: the grid has no
                  padding or gap; each row carries GUTTER_X (src/app/news-events/gutter.ts) plus
                  md:pr-5 xl:pr-8 (left column) / md:pl-5 xl:pl-8 (right column), so the two
                  rows' border-b join into one full-width line; odd count -> an empty border-b
                  cell completes the last line. h2 + "N events" count, full-width border-b
                  (no subtitle); each row = DATE BLOCK (bg-black text-white,
                  w-20 sm:w-24 md:w-20 xl:w-24; below md the row drops its left padding so the
                  block meets the screen edge and the block's inner pl-4 sm:pl-8 = the gutter keeps
                  the date aligned; md+ inner pl-4 xl:pl-5, dd text-3xl xl:text-4xl font-black + "MMM YYYY"
                  text-white/60) joined to the square photo with NO gap (w-24 md:w-28 xl:w-40), both
                  flush top/bottom, no rounding | title line-clamp-2 + location + Upcoming/Past chip | arrow.
                  Upcoming first. Title "Upcoming events" if any, else
                  "Recent events".
                  6 per page (3 rows x 2) with the <Pagination> strip directly under the rows,
                  page kept in ?events=N (separate from the news list's ?page=N).
 4. LATEST NEWS   full width, content aligned to the header with GUTTER_X (no 1200px column);
                  remaining news: one row of [Brand v] [Year v] [Search] -- native <select>
                  dropdowns styled like the search box (rounded-full bg-gray-100, ChevronDown;
                  active filter = bg-black text-white; options forced bg-white text-black), each
                  shown only with 2+ values;
                  <NewsCard> grid, 9 per page; <Pagination> strip below the grid (edge to
                  edge, mt-12 md:mt-16 border-t); page kept in ?page=N (no useSearchParams, so the
                  page stays prerendered); filters reset to page 1; dashed empty state
 5. ENDING        <NewsletterFooter watch={contentRef} /> (NewsletterFooter.tsx): the home page's
                  newsletter card that morphs into the footer while pinned (GSAP, md+). Wrap all
                  content above it in one div and pass its ref, so the pin re-measures on resize.
 ARTICLE PAGE     same language as the list page, every band full width with edge-to-edge lines:
                  1. image FULL-BLEED under the header (aspect-[16/9] md:aspect-[21/9], max 70vh,
                     square corners, no margin)
                  2. title band (border-b): BLACK DATE BLOCK flush left (inner GUTTER_L, dd
                     text-4xl md:text-6xl + "MMM YYYY" at 60% opacity) that BUILDS WHEN IT SCROLLS
                     INTO VIEW from the same sliding pixel squares as the hero marker
                     (<PixelBuild seed={seedFrom(slug)}>: Web Animations API, element.animate(),
                     started by an IntersectionObserver so the build never runs off-screen; markup
                     is the start state, date text starts black and turns white once solid; reduced
                     motion applies the final state instantly. Don't use CSS @keyframes in
                     globals.css for this: the dev CSS pipeline dropped them.) | brand + location line (hidden
                     when both are missing; no News/Event tag), sentence-case h1 (only h1). No breadcrumb (the menu + Older/Newer cover it).
                  3. body: max-w-[720px] from the header's left edge, real paragraphs, lead =
                     summary unless the first paragraph repeats it
                  4. ONE strip (border-y, edge to edge), grid-cols-[1fr_auto_1fr]:
                     [<- OLDER + title (GUTTER_L)] | [Copy link | f | in square boxes, full
                     strip height, border-x + border-l between] | [NEWER -> + title (GUTTER_R)];
                     a missing side stays as an empty cell; no separate SHARE label
                  5. related (pt-12 md:pt-16): edge-to-edge heading line + count, 3 <NewsCard>s aligned to the header with GUTTER_X
                  6. <NewsletterFooter>. Plus NewsArticle/Event JSON-LD.
```

PAGINATION (Pagination.tsx): a BOXY, EDGE-TO-EDGE strip, same language as the event rows.
```
 ----------------------------------------------------------------------------
 <- PREV                          | 1 | 2 | ... | 9 |                 NEXT ->
 ----------------------------------------------------------------------------
```
- `nav` w-full h-14 md:h-16, border-b border-gray-200 (plus border-t when it doesn't sit under rows).
- Page cells are square (w-10 md:w-14), split by border-r, with border-x around the group. No rounding, no gaps. Active = bg-black text-white; others text-gray-600 with hover bg-[#f9fafb].
- Prev/Next fill the remaining width (flex-1), uppercase text-xs md:text-sm font-bold, padded with GUTTER_L / GUTTER_R so they line up with the header. No "Showing X-Y of N" text.
- Render it as a direct child of a full-width `@container` section, never inside a max-width column.

Rules:
- **Each item appears exactly once** on the listing page (hero, events or latest).
- **A cycling lead must keep its index visible.** All featured posts stay listed beside the lead, so nothing hides behind a slide. Always provide pause (WCAG 2.2.2) and respect reduced motion.
- **Rotating content gets a fixed height** (clamped and reserved text lines), so the page never jumps between items.
- **Item titles are sentence case.** Only section `h2`s are uppercase, because long headlines in capitals are hard to read.
- **Item actions read "Read story".** Never put "Contact Us" or "Details" on news.
- **Paginate long lists, keep the page in the URL.** Use `<Pagination>` with `usePageParam()` rather than "Load more" or infinite scroll, so pages can be shared and Back works.
- **Compute date-relative labels on the client** (`useSyncExternalStore` with a `null` server snapshot), because the page is prerendered.

Source of truth: `src/app/news-events/NewsEventsClient.tsx`, `src/app/news-events/NewsCard.tsx`, `src/app/news-events/[slug]/NewsEventDetailClient.tsx`.

### Section pattern: industry visit band (Career)

A BLACK band used as a deliberate tone shift between white sections (Career: between the Join cards and Open Positions). Source: `src/components/sections/CareerIndustryVisit.tsx`, content in `careerData.industryVisit`.

```
 bg-black text-white py-16 md:py-24; content in the header container max-w-[1440px] mx-auto px-4 sm:px-8 md:px-16
 eyebrow text-xs uppercase tracking-widest white/50 / h2 text-4xl md:text-6xl font-black uppercase / intro white/60
 border-y white/10 : area tiles grid md:grid-cols-3 split by border-l white/10, photo aspect-[4/3] square flush
 border-b white/10 : rules strip <dl> 2 cols -> md:4 cols (label text-[11px] white/40, value font-bold)
 CTA: white pill (bg-white text-black rounded-full px-7 py-3.5) + response-time note white/50
```

Its request form (`IndustryVisitRequestModal.tsx`) reuses the job-application modal shell: white rounded panel, 3-step indicator (black/gray-200 bars), gray-50 inputs (rounded-xl), black choice pills for radios/checkboxes, inline `text-red-500 text-xs` errors. Validation is a pure `validateStep()` in `industryVisitValidation.ts`, driven by `careerData.industryVisit.rules`.

### Empty and loading states

- Loading: `Loader2` with `animate-spin` plus `text-sm font-semibold text-gray-500`.
- Empty: the dashed card above, with an icon in `text-gray-400`.

---

## 8. Motion

| Tool | Where | Defaults |
|---|---|---|
| framer-motion | Inner pages | `initial={{opacity:0, y:20}}` (most common; `y:30`/`40` for large blocks, `scale:0.95` for media) -> `whileInView={{opacity:1, y:0}}`, `viewport={{once:true}}`, `transition={{duration:0.8, ease:"easeOut"}}` |
| GSAP + ScrollTrigger | Home page scenes, Skybook | Pinned, scrubbed sequences; classes like `.skybook-slide` |
| CSS transitions | Hover states | `transition-colors` / `transition-all duration-300` |
| `Reveal` component | Mobile scroll reveals | `src/components/Reveal.tsx` |

Durations:
- `0.5` for small items, `0.8` as the default, `1` to `1.5` for large media.
- `2+` only for ambient or looping motion.
- Ease is `easeOut` for entrances and `easeInOut` for loops.
- Stagger lists with `delay: idx * 0.1`.

Reduced motion:
- `Reveal.tsx`, `TypeText.tsx` and `ModelCycler.tsx` already check `prefers-reduced-motion`. New motion components must do the same.
- GSAP scenes must render visible content on mobile (see the overrides in `globals.css`).

---

## 9. Responsive rules

- Design at mobile size first, then add `md:`. Two-column layouts become a single column below `lg:` (`flex-col lg:flex-row`).
- Hide heavy decoration on mobile, not content. The home page hides the Globe and Pipes below 768px.
- Touch targets must be at least about 40px tall (`py-2` + `text-sm` is the minimum, `py-3` is preferred).

---

## 10. Do / Don't

**Do**
- Reuse a class string from section 7 before writing a new one.
- Keep headings `font-black uppercase tracking-tight`.
- Use `text-[#080B10]` (ink) for headings on light pages.
- Frame media with `border-[3px] border-black`.
- Use pills for actions and sharp corners for content.
- Animate entrances once (`viewport={{ once: true }}`).

**Don't**
- Add new arbitrary `text-[Npx]` sizes, `rounded-md`/`lg`, or one-off hex colors.
- Use the blue or Skybook accents outside their pages.
- Use Tektur without a design decision.
- Mix dark and light surface rules inside one section.
- Add bouncy or scale hover effects to buttons.

---

## 11. How to update this guide

This file documents the code. If you deliberately change a pattern (new button variant, new color, token migration), update the matching section in the same change. Keep every rule backed by a real class string and a source file.

Planned follow-up (not done yet): move these values into `@theme` tokens in `src/app/globals.css` (for example `--color-ink`, a type scale, radius roles), then migrate components to the tokens without changing how the site looks.
