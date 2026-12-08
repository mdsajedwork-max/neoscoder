## Purpose

Serves the public Career section (open positions list, job detail pages and the application form) entirely from static local data, so the site runs without any backend service.

## ADDED Requirements

### Requirement: Static open positions list
The Career page SHALL show open positions from static local job data, with no network request to an API or database.

#### Scenario: Positions render without backend
- **WHEN** a user opens `/career` while no database or API server is available
- **THEN** the "Open Positions" section lists every static mock job with title, department, type and vacancy, using the existing card layout

#### Scenario: Empty data
- **WHEN** the static job list is empty
- **THEN** the section shows the existing "No open positions currently available" state

### Requirement: Static job detail page
The job detail page at `/career/<slug>` SHALL resolve the job from static local data by slug or id, and SHALL produce page metadata (title, description, canonical URL) from that job.

#### Scenario: Known slug
- **WHEN** a user opens `/career/<slug>` for a slug in the static data
- **THEN** the page renders the existing detail view for that job and the document title is the job title

#### Scenario: Unknown slug
- **WHEN** a user opens `/career/<slug>` for a slug not in the static data
- **THEN** the page renders the existing not-found state, with metadata marked noindex

### Requirement: Local-only job application submit
The job application form SHALL keep its current fields and client-side validation (PDF resume required, 5MB limit). On a valid submit it SHALL show the existing success state without sending data anywhere.

#### Scenario: Valid submit
- **WHEN** a user fills the form, attaches a resume under 5MB and submits
- **THEN** no network request is made, the success state is shown, and the modal closes after about 3 seconds

#### Scenario: Missing resume
- **WHEN** a user submits without a resume
- **THEN** the existing "Please upload your PDF resume." error is shown

### Requirement: Runs on localhost without backend services
The site SHALL install and start in development mode with no database, SMTP server or environment variables configured.

#### Scenario: Clean local start
- **WHEN** a developer runs `npm install` then `npm run dev` on a machine with no `.env` and no database
- **THEN** install completes without a Prisma generate step, and every public route (`/`, `/about`, `/skybook`, `/software`, `/accessories`, `/career`, `/support` and their detail pages) loads without server errors

## REMOVED Requirements

### Requirement: Admin portal and API
**Reason**: The backend (admin CMS, auth, jobs/blogs API, email application) is out of scope for a UI-only local build.
**Migration**: None. Restore from the original source if backend features are needed again.
