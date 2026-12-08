## Purpose

Presents company news and upcoming events on `/news-events` and on per-item article pages, using the same showcase layout as the Accessories and Software pages.

## ADDED Requirements

### Requirement: Featured hero shows the newest item
The listing page SHALL open with a full-viewport hero for the most recent item by date. The hero SHALL show:
- the item's title as a centred uppercase heading
- its summary
- its image
- a Details action that opens the item's article page
- a Contact Us action that goes to `/support`

#### Scenario: Newest item featured
- **WHEN** a user opens `/news-events`
- **THEN** the hero shows the item with the latest date, and its Details button navigates to `/news-events/<that slug>`

### Requirement: Showcase panels for the next items
After the hero, the page SHALL show up to the next 4 items by date as two-per-row showcase panels, each with a type and date label, title, summary, image, Details and Contact Us actions. A leftover single item SHALL span the full width.

#### Scenario: Panel navigation
- **WHEN** a user clicks Details on a showcase panel
- **THEN** the browser navigates to that item's article page

#### Scenario: Odd item count
- **WHEN** the number of panel items is odd
- **THEN** the last panel spans the full row width

### Requirement: Searchable, filterable catalog of all items
The page SHALL include a catalog section listing every item, newest first, with:
- a text search that matches title or summary, case-insensitively
- filter pills All, News and Events
The search and the filter SHALL combine.

#### Scenario: Filter by type
- **WHEN** the user selects "Events"
- **THEN** only event items are listed

#### Scenario: Search narrows results
- **WHEN** the user types "skybook" with "All" selected
- **THEN** only items whose title or summary contains "skybook" are listed

#### Scenario: No matches
- **WHEN** search and filter match no items
- **THEN** an empty-state message is shown instead of the grid

### Requirement: Article page uses the product detail layout
`/news-events/<slug>` SHALL render the item with:
- the image beside the text (stacked on mobile)
- a back action that returns to `/news-events`
- an Overview tab with the full article text
- a Specification tab listing Type, Date and Location (Location for events only)
- a Contact Us action that goes to `/support`
An unknown slug SHALL show the not-found page and noindex metadata.

#### Scenario: Known article
- **WHEN** a user opens `/news-events/basis-softexpo-2026`
- **THEN** the page shows the title, image and article text, and the Specification tab lists Type "Event", Date "10 Dec 2026" and Location "ICCB, Dhaka"

#### Scenario: Back navigation
- **WHEN** the user clicks the back action
- **THEN** the browser navigates to `/news-events`

#### Scenario: Unknown slug
- **WHEN** a user opens `/news-events/does-not-exist`
- **THEN** the not-found page is shown with robots noindex
