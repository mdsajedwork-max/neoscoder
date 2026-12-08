// Horizontal padding that lines full-width sections up with the site header.
// The header keeps its content in a max-w-[1440px] column with md:px-16, so on wide screens its
// edges move inwards. 100cqw = the section's width = the header's width (both span from the
// sidebar to the right edge), so these paddings track the header's edges at any width.
// Use on a DESCENDANT of an `@container` element: cqw resolves against an ancestor container, never the
// element itself, so do not put the gutter class on the same element as `@container`.
// Class names are written out in full on purpose: Tailwind only generates classes it can see
// literally in the source, so do not build them with template strings.
export const GUTTER_X = "px-4 sm:px-8 md:px-[calc(4rem_+_max(0px,(100cqw_-_1440px)/2))]";
export const GUTTER_R = "pr-4 sm:pr-8 md:pr-[calc(4rem_+_max(0px,(100cqw_-_1440px)/2))]";
export const GUTTER_L = "pl-4 sm:pl-8 md:pl-[calc(4rem_+_max(0px,(100cqw_-_1440px)/2))]";
