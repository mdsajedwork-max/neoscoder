## Context

Public pages already read from `src/data/*`. The only backend touchpoints are:
- `CareerPositions.tsx`: client `useEffect` calls `fetchJobPositions()`, which hits `/api/jobs`.
- `career/[id]/page.tsx`: server component calls `getJobBySlugServer()` (Prisma) for the page and for `generateMetadata`.
- `JobApplicationModal.tsx`: POSTs FormData to `/api/apply-through-email`.

`careerData.positionsSection.jobs` is currently `[]`.

## Goals / Non-Goals

**Goals:** smallest diff that removes every backend dependency; zero change to rendered markup and styles.

**Non-Goals:** removing the harmless `/neos-portal` guards in `Header.tsx`/`Sidebar.tsx` and the `robots.ts` disallow line (these are UI files, so leave them alone); refactoring the career components; touching `restored_page.tsx` or `components/ss.txt`.

## Decisions

1. **Mock jobs go in `careerData.positionsSection.jobs` as ready-made `JobPosition` objects.** The UI type already exists and the array is already wired as `data.jobs`. The alternative was storing raw API-shaped objects and running them through `mapApiJobToJobPosition`, but that keeps dead mapping logic around for no benefit.
   - There are 4 jobs: Database Administrator, Software Engineer (TypeScript), Security Engineer and Project Manager. They reuse the existing hero images (`/career_1.webp` and so on) and the skill sets already hardcoded in `careerApi.ts`.
2. **`careerApi.ts` becomes two tiny sync-or-async helpers over static data**: `fetchJobPositions()` returns `careerData.positionsSection.jobs`, and `getJobBySlug(slug)` finds by `slug || id`. Keeping the names means `CareerPositions.tsx` needs no edit (or a one-line change at most), and its loading state still flashes and resolves the same way. `mapApiJobToJobPosition` and the raw API types are deleted.
3. **`career/[id]/page.tsx` swaps its import** from `getJobBySlugServer` to the static lookup. The page and metadata logic stay as they are.
4. **`JobApplicationModal` replaces the `fetch` block** with a short simulated delay (~800ms) before `setIsSubmitted(true)`, so the existing spinner still shows. No FormData is built. The alternative was keeping `fetch` and letting it fail, which would show an error and is worse UX.
5. **Delete, don't stub, the backend files.** Nothing public imports them once the edits above are made.

## Risks / Trade-offs

- [A stray import of a deleted module breaks the build] → After deletion, grep for `@/lib/(auth|authFetch|prisma|getJobBySlug)`, `@prisma`, `/api/` and `components/admin`, and confirm `npm run build` succeeds.
- [`package-lock.json` drifts] → Run `npm install` after editing `package.json` to regenerate it.
- [`next.config.ts` HSTS header on localhost] → This is unaffected in dev (browsers ignore HSTS over http), so leave it.
