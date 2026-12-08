## Context

`/career` (`src/app/career/CareerClient.tsx`) is: `CareerHero` → divider → `CareerJoin` → divider → `CareerPositions` → `CareerFooter`. Content comes from `src/data/careerData.ts`.

A form-modal pattern already exists: `src/components/JobApplicationModal.tsx` uses framer `AnimatePresence`, body scroll lock, a PDF upload capped at 5 MB, and a local success state.

The site has no backend. `DESIGN_SYSTEM.md` sets the style language: black blocks, square flush photos, edge-to-edge dividers, and header-aligned gutters. The newsroom's `gutter.ts` helper is scoped to `src/app/news-events/`.

## Goals / Non-Goals

**Goals:**
- a section that reads as a deliberate tone shift
- a form that collects exactly what HR needs, with rule-based validation
- data-driven copy, rules and areas
- an accessible dialog

**Non-Goals:**
- delivery or storage of requests
- an admin or approval UI
- per-student data
- new dependencies (no form library, no date-picker library)

## Decisions

1. **Data model** (`careerData.industryVisit`). Rules are numbers, so validation and display read the same source:
   ```ts
   industryVisit: {
     eyebrow: "FOR UNIVERSITIES & FACULTY",
     title: "STEP INSIDE THE INDUSTRY",
     description: "Bring your students to see real production lines, plants and software teams at work.",
     areas: [{ id, title, description, image }],   // Production, Plants & ETP, Software & IT
     rules: { minStudents: 10, maxStudents: 60, minNoticeDays: 14, studentsPerFaculty: 25,
              visitDays: [0,1,2,3,4] /* Sun-Thu */, hours: "10:00 AM - 3:00 PM", responseDays: 5 },
     ctaLabel: "Request a visit",
   }
   ```
   The numbers are placeholders agreed in exploration. HR confirms them later by editing data only.
2. **Section** (`CareerIndustryVisit.tsx`): `bg-black text-white`, full width, inner `max-w-[1440px] mx-auto px-4 sm:px-8 md:px-16`. This matches the header container rather than `gutter.ts`, because the Career page sections don't use `@container`; it keeps the change local.
   ```
   eyebrow (white/50, tracking-widest) / title (text-4xl md:text-6xl font-black uppercase) / intro (white/60)
   border-y white/10 : 3 area tiles grid md:grid-cols-3, divided by border-l white/10,
                       each = square flush photo (aspect-[4/3], no radius) + title + line
   rules strip: 4 cells (Group size | Notice | Days & hours | Faculty ratio), border-l white/10
   CTA: white pill, black text, ArrowRight  -> opens modal
   ```
   It renders between the second divider and `CareerPositions` in `CareerClient.tsx`.
3. **Form** (`IndustryVisitRequestModal.tsx`): this reuses the JobApplicationModal shell (overlay, scroll lock, `AnimatePresence`, white panel) for consistency. It adds:
   - `role="dialog" aria-modal="true" aria-labelledby`
   - Escape to close, and focus returned to the opener via a ref
   - focus on the first field of each step

   State is one object `form` plus `step` (0–2), so Back/Next keep values. Native inputs only: `type="date"` with `min` set from the notice rule (`today + minNoticeDays`, computed from the local date), `type="number"` with min/max, checkboxes for areas, radios for requester type and time, `type="file" accept=".pdf"`.
4. **Validation**: a pure `validateStep(step, form, rules, today)` returns `{ field: message }`, kept in the modal file and unit-checkable. Next or Submit runs it, shows errors under fields (`text-red-500 text-xs`), and focuses the first invalid field. The rules enforced are the spec's:
   - required fields
   - student range
   - `faculty >= ceil(students / studentsPerFaculty)`
   - each date `>= today + minNoticeDays` and its weekday in `visitDays`
   - an email check
   - supervisor fields when the requester type is not Faculty
   - PDF type and ≤ 5 MB
5. **Submit**: a short simulated delay, then the success screen with a summary built from `form`. No `fetch`. A code comment marks where delivery will plug in later.
6. **Design guide**: add "Industry visit section (Career)" under section patterns (black band, white/10 lines, area tiles, rules strip, white CTA).

## Risks / Trade-offs

- [Users think the request was sent] → The success copy says HR will reply within N working days, which is the intended future behaviour. Until a backend exists, nobody receives it. Flag it in the PR/handoff; consider adding a "Prefer email? Write to …" line once an HR address is confirmed.
- [Native date input styling varies by browser] → Acceptable; it's consistent with the no-new-dependency goal.
- [Placeholder rules may be wrong] → They're single numbers in data, so changing them needs no code change.
