## Purpose

Presents company news and events as a newsroom: a listing page at `/news-events` to scan, filter and load stories, and an article page per item for comfortable reading, sharing and onward navigation.

## ADDED Requirements

### Requirement: Page title
The listing page SHALL have exactly one `h1`, reading "News & Events". It SHALL be visually hidden but available to assistive technology and search engines. No visible title band SHALL push the hero down: the hero SHALL start directly below the fixed site header.

#### Scenario: Hero first
- **WHEN** a user opens `/news-events` on a 1440x900 screen
- **THEN** the only `h1` is the visually hidden "News & Events", the hero starts directly under the site header, and the lead story's image and title are visible without scrolling

### Requirement: Featured hero with multiple posts
The page SHALL open with a full-width hero built from up to 4 items flagged as featured, newest first:
- One of them is the **lead**, shown with its image, type, brand, date, sentence-case title, summary and a "Read story" link.
- When there are 2 or more, an **index** lists all of them (thumbnail, type, brand, date, title) with the current lead highlighted.
- When no item is flagged, the newest news item is the lead, with no index and no rotation.
- Flagged items beyond 4 SHALL appear in the regular events or "Latest news" sections.
Items shown in the hero SHALL NOT appear again elsewhere on the page.

#### Scenario: Several featured posts
- **WHEN** 3 items are flagged as featured
- **THEN** the newest is the first lead, the index lists all 3, and none of the 3 appear in "Latest news" or the events section

#### Scenario: No featured flags
- **WHEN** no item is flagged as featured
- **THEN** the newest news item is the lead, there is no index, and every other item still appears once below

### Requirement: Lead rotation
With 2 or more featured items, the lead SHALL advance to the next featured item every 6 seconds and wrap from the last back to the first. Selecting an index row SHALL make that item the lead. Rotation SHALL pause:
- while the pointer is over the lead image or lead title, or either has keyboard focus (hovering elsewhere in the hero, including the list, does not pause)
- after the user presses Pause, until they press Play
- while the browser tab is hidden
Rotation SHALL NOT start automatically when the user prefers reduced motion. The hero's height SHALL stay constant as the lead changes.

#### Scenario: Auto advance
- **WHEN** the page is visible and nothing pauses it
- **THEN** the lead changes about every 6 seconds and returns to the first item after the last

#### Scenario: Pause
- **WHEN** the user presses Pause
- **THEN** the lead stays on the current item until Play is pressed

#### Scenario: No layout jump
- **WHEN** the lead changes between items with different title and summary lengths
- **THEN** the hero's height does not change

#### Scenario: More than 4 featured
- **WHEN** 8 items are flagged as featured
- **THEN** the hero shows 1 lead and 3 side rows, and the other 4 appear in the events or "Latest news" sections

### Requirement: Events strip with status
The page SHALL show all items of type event in an events section. Each card SHALL show:
- a date badge (day and month, plus year)
- the title and location
- a status label: "Upcoming" when the event date is today or later, otherwise "Past"
Upcoming events SHALL be listed first (soonest first), then past events (most recent first). The events section SHALL offer the same filters as "Latest news" (brand dropdown, year dropdown, case-insensitive text search, each dropdown only with 2 or more values), with their own state; changing any of them SHALL return the events list to page 1, and when nothing matches an empty-state message SHALL be shown. The events list SHALL show 6 events per page. When there are more, it SHALL use the same pagination controls as "Latest news", with its page kept in the URL as `?events=N`, independent of the news list's `?page=N`. The section title SHALL be "Upcoming events" when at least one is upcoming, otherwise "Recent events". Events SHALL NOT appear in "Latest news".

#### Scenario: Only past events
- **WHEN** every event date is before today
- **THEN** the section is titled "Recent events" and every card shows "Past"

#### Scenario: Events paging
- **WHEN** there are 9 events and the user clicks page 2 of the events pagination
- **THEN** events 7–9 are shown, the URL contains `?events=2`, and the "Latest news" page is unchanged

#### Scenario: Upcoming event added
- **WHEN** an event dated after today exists in the data
- **THEN** it is listed first with an "Upcoming" label, and the section is titled "Upcoming events"

### Requirement: Latest news list with filters and pagination
The page SHALL list the remaining news items, newest first, with:
- a case-insensitive text search over title and summary
- a brand dropdown (All brands plus each brand present), shown only when 2 or more brands exist
- a year dropdown (All years plus each year present), shown only when 2 or more years exist
All active filters SHALL combine. The list SHALL show 9 items per page. When more than 9 items match, pagination controls SHALL be shown:
- Prev and Next, disabled at the ends
- page numbers: always the first, the last and the current ±1, with "…" for gaps

The current page SHALL be kept in the URL as `?page=N`, so it can be shared and the browser's Back button returns to the previous page. A page number beyond the last page SHALL show the last page. Changing a page SHALL scroll to the top of the "Latest news" section. Changing any filter SHALL return to page 1. When nothing matches, an empty-state message SHALL be shown.

#### Scenario: Brand filter
- **WHEN** the user selects "AVL" in the brand dropdown
- **THEN** only news items whose brand is AVL are listed

#### Scenario: Search with no results
- **WHEN** the user searches for a term that matches nothing
- **THEN** the empty-state message is shown and no pagination appears

#### Scenario: Few items
- **WHEN** 9 or fewer items match
- **THEN** no pagination is shown

#### Scenario: Paging
- **WHEN** 23 items match and the user clicks page 2
- **THEN** items 10–18 are shown, the URL contains `?page=2`, and pressing Back returns to page 1

#### Scenario: Filter resets page
- **WHEN** the user is on page 3 and changes the brand filter
- **THEN** the list shows page 1 of the filtered results

### Requirement: Newsletter signup
The listing page SHALL include a newsletter signup block with an email field and a Subscribe button. A valid email submit SHALL show a success message without sending data anywhere. An invalid email SHALL be rejected by the field's native validation.

#### Scenario: Subscribe
- **WHEN** the user enters a valid email and presses Subscribe
- **THEN** a success message appears, and no network request is made

### Requirement: No sales actions on news content
Neither the listing page nor the article page SHALL show "Contact Us" or "Details" product actions on news or event items. Item actions SHALL read "Read story".

#### Scenario: Action labels
- **WHEN** a user views any news or event card
- **THEN** its action reads "Read story", and no "Contact Us" button is attached to it

### Requirement: Article reading layout
`/news-events/<slug>` SHALL show:
- the date as a prominent date block, plus a meta row with brand and location when present (no type tag)
- the title as the page's only `h1`, in sentence case
- a full-width image
- the body as separate paragraphs in a readable column no wider than about 720px
An unknown slug SHALL show the not-found page with noindex metadata.

#### Scenario: Paragraphs preserved
- **WHEN** a user opens an article whose body has 2 paragraphs
- **THEN** the page shows 2 separate paragraphs

#### Scenario: Unknown slug
- **WHEN** a user opens `/news-events/does-not-exist`
- **THEN** the not-found page is shown with robots noindex

### Requirement: Article sharing
The article page SHALL offer:
- "Copy link", which copies the article's absolute URL and confirms with a short "Link copied" message
- Facebook and LinkedIn share links, which open the network's share page for that URL in a new tab

#### Scenario: Copy link
- **WHEN** the user clicks "Copy link"
- **THEN** the article URL is placed on the clipboard and "Link copied" is shown

### Requirement: Article onward navigation
The article page SHALL show previous and next links (by date across all items, omitted at the ends) and up to 3 related stories, excluding the current item. Related stories SHALL be chosen by same brand first, then same type, then newest.

#### Scenario: Newest article
- **WHEN** a user opens the newest item
- **THEN** there is no "next" link, and an "older" link to the next most recent item is present

#### Scenario: Related stories
- **WHEN** a user opens any article
- **THEN** up to 3 related story cards are shown, none of them the current article

### Requirement: Structured data
Each article page SHALL embed JSON-LD: `NewsArticle` for news (headline, datePublished, image, publisher) and `Event` for events (name, startDate, location, image, organizer).

#### Scenario: Event JSON-LD
- **WHEN** a crawler loads `/news-events/dca-champion-by-clemon`
- **THEN** the page contains an `application/ld+json` script with `@type` "Event", a startDate of "2024-03-07" and a location name of "Dagonbhuiya, Feni"
