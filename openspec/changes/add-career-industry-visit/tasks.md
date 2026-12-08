## 1. Data

- [x] 1.1 Add `industryVisit` to `src/data/careerData.ts` (eyebrow, title, description, 3 areas with images, rules object, ctaLabel) with types; verify `npx tsc --noEmit` passes

## 2. Section

- [x] 2.1 Create `src/components/sections/CareerIndustryVisit.tsx` (black band, header-aligned container, area tiles, rules strip, CTA) reading from data; verify it renders with no hard-coded copy
- [x] 2.2 Insert it in `CareerClient.tsx` between the second divider and `CareerPositions`; verify in built HTML that the section appears directly before "Open Positions Available"

## 3. Request form

- [x] 3.1 Create `src/components/IndustryVisitRequestModal.tsx` shell: dialog semantics, scroll lock, Escape/close, focus return, 3-step indicator with Back/Next keeping values; verify Back from step 3 keeps step-1 values
- [x] 3.2 Add the three steps' fields exactly per spec (no student names/IDs); verify all labelled inputs exist and the supervisor fields appear only for non-Faculty requesters
- [x] 3.3 Add `validateStep()` (required, student range, faculty ratio, notice + visit-day dates, email, supervisor, PDF ≤ 5 MB) with inline errors and focus on the first invalid field; verify with a node check covering too-little-notice, too-many-students, faculty-ratio and student-without-supervisor cases
- [x] 3.4 Add the local-only submit and success summary (no `fetch`); verify a grep finds no `fetch(` in the modal

## 4. Wrap up

- [x] 4.1 Add "Industry visit section (Career)" to `DESIGN_SYSTEM.md`; verify the class names it lists exist in the components
- [x] 4.2 Run `npx tsc --noEmit`, `npx eslint src/components src/app/career src/data` (no errors) and `npm run build`
