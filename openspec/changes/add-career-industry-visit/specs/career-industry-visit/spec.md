## Purpose

Lets universities (faculty, student representatives or clubs) request a guided industry visit from the Career page, collecting the institution, group, visit and contact details HR needs to evaluate it.

## ADDED Requirements

### Requirement: Industry visit section on the Career page
The Career page SHALL show an Industry Visit section immediately before the "Open Positions Available" section. The section SHALL:
- use a black background with white text, as a visual tone shift from the surrounding white sections
- show an eyebrow ("For universities & faculty"), a title ("Step inside the industry" by default) and a one-line intro, all read from data

#### Scenario: Placement
- **WHEN** a user scrolls the Career page
- **THEN** the Industry Visit section appears directly after the "Join" cards and directly before "Open Positions Available"

#### Scenario: Content from data
- **WHEN** the title in the data file is changed
- **THEN** the section shows the new title without any component change

### Requirement: Visit areas and rules
The section SHALL show the visit areas on offer (by default Production, Plants & ETP, Software & IT), each with a photo, name and one-line description. It SHALL also show the visit rules from data: group size range, minimum notice, visit days and hours, and faculty-to-student ratio.

#### Scenario: Rules visible before requesting
- **WHEN** a user views the section
- **THEN** the group size range, notice period, visit days/hours and faculty ratio are visible without opening the form

### Requirement: Request form opens from the section
A "Request a visit" button SHALL open the request form in a modal dialog. The dialog SHALL:
- lock page scrolling while open
- close with a close button or the Escape key
- return focus to the button when closed

#### Scenario: Open and close
- **WHEN** the user clicks "Request a visit" and then presses Escape
- **THEN** the dialog opens, then closes, and focus returns to "Request a visit"

### Requirement: Three-step form with required fields
The form SHALL have three steps, with a visible step indicator, and Back/Next navigation that keeps entered values:
1. **Institution:** university, department, program/level, and requester type (Faculty, Student representative, Club/Society), all required; city optional.
2. **Group & visit:**
   - required: number of students, number of accompanying faculty, at least one visit area, purpose, preferred date
   - optional: up to two alternative dates, preferred time (Morning/Afternoon), special requests or accessibility needs
3. **Contact & consent:**
   - required: full name, designation, email, phone/WhatsApp
   - required when the requester type is not Faculty: supervising faculty name and email
   - required: agreement to the visit rules and consent to be contacted
   - optional: an official request letter (PDF up to 5 MB)

The form SHALL NOT ask for individual student names or ID numbers.

#### Scenario: Student representative needs a supervisor
- **WHEN** the requester type is "Student representative" and the supervising faculty email is empty
- **THEN** the form does not submit and shows an error on that field

#### Scenario: Values kept between steps
- **WHEN** the user goes back from step 3 to step 1
- **THEN** all values entered so far are still filled in

### Requirement: Validation against visit rules
The form SHALL validate on Next and on Submit. It SHALL:
- block a step with a missing required field
- block a number of students outside the allowed range
- block fewer accompanying faculty than the ratio requires
- block a preferred or alternative date sooner than the minimum notice
- block a date on a non-visit day
- block an invalid email
- block a non-PDF or oversized letter
Errors SHALL appear next to their fields, and focus SHALL move to the first invalid field.

#### Scenario: Too little notice
- **WHEN** the preferred date is 5 days from today and the minimum notice is 14 days
- **THEN** Next is blocked and the date field explains the minimum notice

#### Scenario: Group too large
- **WHEN** the number of students is above the maximum
- **THEN** Next is blocked and the field shows the allowed range

#### Scenario: Faculty ratio
- **WHEN** 60 students and 1 faculty are entered with a ratio of 1 faculty per 25 students
- **THEN** Next is blocked and the faculty field says at least 3 are needed

### Requirement: Local-only submission with confirmation
Submitting a valid form SHALL show a success screen that summarises the request: institution, group size, areas, preferred date and contact email. It SHALL state that the team will respond within the response time from data. No data SHALL be sent over the network or stored.

#### Scenario: Successful request
- **WHEN** the user submits a valid request
- **THEN** the success screen shows the summary and the response-time message, and no network request is made
