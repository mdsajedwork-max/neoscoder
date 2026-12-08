## 1. Listing page

- [x] 1.1 Rewrite `NewsEventsClient.tsx` hero: copy the Software hero section markup, filled from the newest item (title, excerpt, faint bg image, large image, Details → article, Contact Us → `/support`); verify `/news-events` hero shows the newest item ("Neos Tech Meetup", 18 Jan 2027) and Details opens `/news-events/neos-tech-meetup-dhaka`
- [x] 1.2 Add split panels: items `[1..4]` chunked in pairs, rendered with `AccessorySplitPanel` (category label `TYPE · DATE`, `bordered`/`fullWidth` as on Software) plus white divider strips; verify 2 rows of 2 panels render and Details navigates
- [x] 1.3 Add catalog: Software-style header with search box and All/News/Events pills, `rounded-2xl` cards over all items (newest first), dashed empty state; verify "Events" shows 3 items, searching "skybook" shows 2 (SkyBook launch + BASIS, whose summary mentions SkyBook), and a nonsense query shows the empty state
- [x] 1.4 Keep `CareerFooter`; remove the old framed-card markup; verify `npx tsc --noEmit` and `npx eslint src/app/news-events` report no errors

## 2. Article page

- [x] 2.1 Create `src/app/news-events/[slug]/NewsEventDetailClient.tsx` wrapping `ProductDetailsView` on `bg-[#fafafa]` with the mapping from design.md (subtitle date · location, specs Type/Date/Location, back → `/news-events`, contact → `/support`); verify the BASIS event shows Type Event, Date 10 Dec 2026, Location ICCB, Dhaka
- [x] 2.2 Update `src/app/news-events/[slug]/page.tsx` to render the client component, keeping `generateStaticParams`, `generateMetadata` and `notFound`; verify `/news-events/does-not-exist` shows not-found with noindex

## 3. Guide and verification

- [x] 3.1 Add a "Product showcase page" pattern to `DESIGN_SYSTEM.md` §7 (section order, components, source of truth `SoftwareClient.tsx`, when to use vs editorial layout); verify each class/component named exists
- [x] 3.2 Run `npm run build` and confirm all `/news-events/*` routes prerender
- [x] 3.3 Compare `/news-events` and `/software` side by side in the browser at 1024px and 768px (hero, panels, catalog, footer, article page); confirm matching structure and no horizontal overflow
