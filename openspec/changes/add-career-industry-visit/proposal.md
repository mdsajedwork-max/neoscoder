## Why

Universities already bring students to visit the factory and offices (the imported news includes North South University and Akij College industrial visits run by the Factory HR team). There is no way to ask for one on the website. A clear Career-page section with a structured request form gives faculty and student organisers a direct entry point, and collects everything HR needs to evaluate a visit in one go.

## What Changes

- Add an **Industry Visit** section to `/career`, placed directly **above "Open Positions Available"**, as a **black band** that marks a tone shift from the white hiring sections.
  - Eyebrow "FOR UNIVERSITIES & FACULTY", title **"STEP INSIDE THE INDUSTRY"** (working title, editable in data), one-line academic intro.
  - Three edge-to-edge "what you'll see" tiles (Production, Plants & ETP, Software & IT) with photos.
  - A visit-rules strip (group size, notice period, visit days/hours, faculty ratio).
  - A "Request a visit" button.
- Add a **3-step request form** in a modal:
  1. Institution
  2. Group & visit
  3. Contact & consent

  It has client-side validation and a success screen that summarises the request. **There is no backend: nothing is sent.** The form collects and confirms only.
- All copy, rules, visit areas and limits live in `src/data/careerData.ts`, so they can change without touching components.
- Record an "Industry visit section" pattern in `DESIGN_SYSTEM.md`.

## Capabilities

### New Capabilities
- `career-industry-visit`: the Career page section where universities request an industry visit, covering placement and content, the request form's fields and validation, and the local-only submission.

### Modified Capabilities
<!-- none: no main specs exist (openspec/specs is empty) -->

## Impact

- **Code:**
  - New `src/components/sections/CareerIndustryVisit.tsx` (section) and `src/components/IndustryVisitRequestModal.tsx` (form).
  - `src/app/career/CareerClient.tsx` inserts the section.
  - `src/data/careerData.ts` gets a new `industryVisit` block.
  - `DESIGN_SYSTEM.md` gets a new entry.
- **Dependencies/backend:** none. Submissions are not transmitted or stored. A future change can add delivery (email or form service).
- **Out of scope:** where requests go, approval workflow, and collecting student name/ID lists (deliberately deferred to after approval).
