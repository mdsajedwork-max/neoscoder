## Why

The site only needs to run its UI on localhost. The current build depends on a PostgreSQL database (Prisma), JWT auth, SMTP email and an admin portal. Without those services `npm install` and `npm run dev` fail or show broken pages. Taking the backend out lets the site run with no database and no env vars, and leaves the UI exactly as it is.

## What Changes

- **BREAKING** Remove all API routes under `src/app/api/` (jobs, admin jobs, blogs, auth, apply-through-email).
- **BREAKING** Remove the admin portal `src/app/neos-portal/` and `src/components/admin/`.
- Remove the backend libs `src/lib/auth.ts`, `authFetch.ts`, `prisma.ts` and `getJobBySlug.ts`, plus the auth middleware `src/proxy.ts`.
- Remove the `prisma/` directory, the Prisma/bcrypt/JWT/nodemailer dependencies and their types, and the `postinstall: prisma generate` script.
- Career job listings and job detail pages get their data from static mock jobs in `src/data/careerData.ts`, not the DB/API.
- The job application modal simulates a successful submission locally, with no network call.
- No visual or markup changes to any page, component or style.

## Capabilities

### New Capabilities
- `career-listings`: Career positions list, job detail pages and the apply flow, all served from static local data with no backend.

### Modified Capabilities
<!-- none: no existing specs -->

## Impact

- **Code**: `src/app/api/**`, `src/app/neos-portal/**`, `src/components/admin/**`, `src/lib/*` (except `careerApi.ts`), `src/proxy.ts`, `prisma/` are removed. `CareerPositions.tsx`, `career/[id]/page.tsx`, `JobApplicationModal.tsx`, `careerApi.ts` and `careerData.ts` are edited.
- **Dependencies**: `@prisma/adapter-pg`, `@prisma/client`, `prisma`, `bcryptjs`, `jsonwebtoken`, `nodemailer`, `@types/bcryptjs`, `@types/jsonwebtoken` and `@types/nodemailer` are removed.
- **Runtime**: No DB, SMTP or env vars needed. Admin features (job/blog CMS, login) and real job applications are gone.
