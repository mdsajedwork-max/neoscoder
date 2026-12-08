## Why

The site has a consistent visual language, but none of it is written down. Colors such as `#080b10` (26 hand-typed uses), about 15 one-off pixel font sizes, two radius families and three button variants all live only in component class strings. New pages and components drift because nothing tells people (or AI agents) what "on-brand" means here. A single written guide fixes that without touching the UI.

## What Changes

- Add `DESIGN_SYSTEM.md` at the repo root: a descriptive and prescriptive guide to the current design. It covers:
  - principles
  - the two surface modes (dark cinematic home, light editorial inner pages)
  - color, typography, spacing/layout, shape (borders, radius, shadow)
  - components (buttons, cards, framed media, forms, modals, section headers)
  - motion and responsive rules
  - do/don't lists
- Every rule is backed by the exact Tailwind classes or values already used in the code, with file references as examples.
- Add one line to `AGENTS.md` pointing future work at `DESIGN_SYSTEM.md`.
- No changes to any component, style, token or page. **No visual change.**

## Capabilities

### New Capabilities
<!-- none: documentation only, no behavior change (skip_specs: true) -->

### Modified Capabilities
<!-- none -->

## Impact

- **Files**: new `DESIGN_SYSTEM.md`; a 1-line addition to `AGENTS.md`.
- **Code/deps/runtime**: none.
- **Follow-up (not in scope)**: turning the guide's values into `@theme` tokens in `globals.css` and migrating components can be a later change that uses this guide as its reference.
