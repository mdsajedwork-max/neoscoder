## 1. Static career data

- [x] 1.1 Add 4 mock `JobPosition` entries (DBA, Software Engineer TS, Security Engineer, Project Manager) with unique slugs to `careerData.positionsSection.jobs` in `src/data/careerData.ts`; verify `npx tsc --noEmit` passes
- [x] 1.2 Rewrite `src/lib/careerApi.ts` to export `fetchJobPositions()` and `getJobBySlug(slug)` reading only `careerData`; remove the API types and mapper; verify no `fetch(` remains in the file

## 2. Rewire UI data sources (no markup changes)

- [x] 2.1 Keep `CareerPositions.tsx` calling `fetchJobPositions()` from static data; verify `/career` lists 4 jobs with the existing card layout
- [x] 2.2 Point `src/app/career/[id]/page.tsx` (page + `generateMetadata`) at the static `getJobBySlug`; verify `/career/<slug>` renders the job and an unknown slug shows the not-found state
- [x] 2.3 Replace the `fetch` in `JobApplicationModal.tsx` `handleSubmit` with a simulated delay and success; verify submitting with a resume shows success and no network request appears in DevTools

## 3. Remove backend

- [x] 3.1 Delete `src/app/api/`, `src/app/neos-portal/`, `src/components/admin/`, `src/proxy.ts`, `src/lib/auth.ts`, `src/lib/authFetch.ts`, `src/lib/prisma.ts`, `src/lib/getJobBySlug.ts` and `prisma/`; verify that grepping `src/` for `@prisma|@/lib/(auth|authFetch|prisma|getJobBySlug)|components/admin|/api/` returns nothing
- [x] 3.2 Remove `@prisma/adapter-pg`, `@prisma/client`, `prisma`, `bcryptjs`, `jsonwebtoken`, `nodemailer`, `@types/bcryptjs`, `@types/jsonwebtoken`, `@types/nodemailer` and the `postinstall` script from `package.json`, then run `npm install`; verify install succeeds with no Prisma step

## 4. Verify

- [x] 4.1 Run `npm run build` with no `.env` and confirm it succeeds
- [x] 4.2 Run `npm run dev` and load `/`, `/about`, `/skybook`, `/software`, `/accessories`, `/career`, `/support` plus one detail page each; confirm no server errors and no visual change
