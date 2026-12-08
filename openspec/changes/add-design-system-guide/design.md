## Context

See proposal.md (Why). The usage data comes from grepping `src/**/*.tsx` plus visual review of `/`, `/about`, `/career` and `/software`.
- Defined tokens are only `--background #030514`, `--foreground`, `--primary #3b82f6`, `--sidebar-bg`, `--font-sans` (Outfit) and `--font-display` (Tektur, unused).
- Everything else is literal Tailwind classes.

## Goals / Non-Goals

**Goals:** one Markdown file that a developer or AI agent can follow to build a new section that looks native. Rules are derived from the dominant existing usage, not invented.

**Non-Goals:** editing `globals.css`, adding tokens, normalizing existing components, building a visual style-guide page.

## Decisions

1. **Location and name: `DESIGN_SYSTEM.md` at repo root, linked from `AGENTS.md`.** `AGENTS.md` is already loaded into AI context (through `CLAUDE.md`), so the guide gets found and followed. The alternative was `docs/design-system.md`, which is less discoverable, and the repo has no `docs/` folder.
2. **Descriptive first, prescriptive for new work.** Each section has a "Current" part (what exists, with counts and file examples) and a "Use" part (what new work should pick). Existing pages are not declared "wrong".
3. **Defaults for the open threads from exploration** (each recorded in the guide; can be revised later):
   - *Shape*: both are allowed, split by role. Use **sharp** (`rounded-none`/`rounded-sm`, `border-2`/`border-[3px] border-black`) for content frames, media and editorial cards. Use **pill** (`rounded-full`) for CTAs, chips and inputs on dark surfaces. Use `rounded-xl`/`rounded-2xl` only for floating UI (modals, dropdowns).
   - *Fonts*: Outfit is the only face. Tektur is documented as "loaded, unused, reserved; don't adopt without a design decision".
   - *Accents*: monochrome is the brand. Product accents (Skybook pink `#ff007f`, copper `#a86a42`, and so on) stay scoped to their product page and are never used site-wide. `#3b82f6` is reserved for the home globe and pipes.
   - *Type sizes*: publish a recommended scale (`text-[10px]`, `xs`, `sm`, `base`, `lg`, `xl`, `2xl`, `3xl`, `4xl`, `5xl`, plus display `6xl`/`7xl`). New work avoids new arbitrary `[Npx]` sizes. The existing ones are listed as legacy.
   - *Near-black*: name `#080b10` as **ink**, the default dark text and fill on light pages, alongside pure `black`.
4. **Ground every rule in code**: cite real class strings and one file example per pattern (for example the Skybook buttons in `SkybookProSection.tsx` and the Career framed image in `CareerPositions.tsx`). The guide stays verifiable, and it goes stale visibly if the code changes.
5. **Plain ASCII diagrams and tables only**, so the guide renders the same in any viewer.

## Risks / Trade-offs

- [The guide drifts from the code over time] → Include a "How to update this guide" note and keep the file referenced from `AGENTS.md` so changes get reviewed against it.
- [The defaults in Decision 3 may not match the team's intent] → Mark them clearly as "current decision", so a later change can flip them in one place.
