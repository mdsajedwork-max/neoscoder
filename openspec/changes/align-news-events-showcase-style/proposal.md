## Why

The new News & Events page uses the Career page's "framed card" look: a short gradient hero, `border-[3px] border-black` cards and outlined filter pills. The sibling product pages (Accessories and Software) share a different, consistent showcase layout, so News & Events looks out of place next to them in the menu. It should look like the same family.

## What Changes

- Rebuild `/news-events` with the Accessories/Software **showcase + catalog** structure:
  1. A full-screen featured hero for the newest item: centred huge uppercase title, gray description, faint background photo, large image with drop shadow, plus **Details** (outline) and **Contact Us** (black) buttons.
  2. Split panels (2 per row) for the next items, using the existing `AccessorySplitPanel` component.
  3. A catalog section: heading, search box, gray filter pills (All / News / Events), and soft `rounded-2xl` cards in the Software catalog style.
  4. The existing dark dotted footer, plus the thin white divider strips between sections.
- Rebuild `/news-events/<slug>` on the shared `ProductDetailsView` (image beside text, Overview and Specification tabs) on a `bg-[#fafafa]` page, the same as Software/Accessories detail pages.
- Add a "Product showcase page" pattern section to `DESIGN_SYSTEM.md`, so future pages of this type follow it.
- No change to `newsEventsData` content, URLs, menu entries or metadata.

## Capabilities

### New Capabilities
- `news-events`: the News & Events listing and article pages, covering layout, filtering, search and navigation behavior.

### Modified Capabilities
<!-- none: no existing specs -->

## Impact

- **Code**:
  - `src/app/news-events/NewsEventsClient.tsx` is rewritten.
  - `src/app/news-events/[slug]/page.tsx` renders a new small client component, `NewsEventDetailClient.tsx`.
  - `DESIGN_SYSTEM.md` gets a new section.
- **Reused, unchanged**: `AccessorySplitPanel`, `ProductDetailsView`, `CareerFooter`.
- **Dependencies/runtime**: none.
