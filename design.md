# EverBreeze Comfort Design Reference

This document records the current design system and home-page composition. Global tokens are in `src/index.css`; component layouts and responsive details live in `src/components/`.

## Visual direction

The site pairs a clean facilities-services interface with an editorial, image-led home page. Oversized condensed display type and large technician photography create a strong first impression, followed by compact photo service cards and clear supporting information. The visual treatment keeps the established EverBreeze navy, teal, white, and blue-gray palette.

## Color palette

| Token | Value | Use |
| --- | --- | --- |
| Navy | `#092248` | Main headings, hero overlay panel, buttons, selected panels |
| Deep navy | `#061733` | Dark overlays and footer |
| Teal | `#009C98` | Interactive accents and focus indicators |
| Dark teal | `#007A77` | Primary actions and emphasized labels |
| Canvas | `#F8FAFB` | Main and soft section backgrounds |
| White | `#FFFFFF` | Cards and content surfaces |
| Alternate surface | `#EFF3F6` | Secondary panels and hover surfaces |
| Border | `#DCE3EA` | Outlines and dividers |
| Ink | `#0B192C` | Body text |
| Muted | `#4C5D73` | Supporting text |
| Pale teal | `#7FE0DC` | Accents on dark surfaces |

Keep these colors aligned with the logo. Do not introduce a new accent palette when restyling components.

## Typography

- Site-wide body and display typography: Barlow Condensed, regular through black weights, matching the site's image-led editorial direction. It is loaded from Google Fonts in `index.html` and referenced by `--font-sans`, `--font-display`, and `--font-editorial`.
- Plus Jakarta Sans is available through `--font-rounded` for the resident side of the property-partner section, where the reference uses a rounded sans-serif.
- Numeric details: IBM Plex Mono where tabular or technical numerals are useful.
- Keep labels compact and uppercase with modest letter spacing; keep supporting copy readable and avoid shrinking it to match decorative reference text.

## Home page composition

- Build the top hero collage from two landscape image panels in a side-by-side top row and three panels in a bottom row.
- Crop the top-left plumbing image to show the worker and sink fittings; crop the top-right HVAC image wide enough to include the unit and kneeling technician. Use `object-fit: cover` with deliberate focal positioning.
- Angle the top image seam, lower image seams, center band, and collage bottom edge with polygon clip paths. Use consistent upward-right slopes; keep faces, hands, and equipment away from the seams.
- Layer a high-opacity navy/deep-navy content band over the lower portion of the upper photo row, with a pronounced diagonal clip (approximately 30-degree visual slope). Keep its text within the band; place the three-photo row beneath the band so it does not show through the navy content area. Fade the band top softly into the upper photos. On desktop, use a compact headline and align the actions to its right.
- Use medium technician/equipment crops across the lower three panels. Let the lower photo row tuck behind the band without gutters or tinted overlays, and finish the collage with a slanted lower edge.
- Keep the same two-over-three collage on mobile, with reduced image heights and compact padding so the headline and actions remain legible.
- On mobile, stack the phone contact beneath the service copy, allow headline wrapping, and reduce the center band height so the three lower technician crops stay visible.
- Place the compact four-item metric strip immediately below the collage, using the existing pale canvas, teal edge accents, and navy numerals.
- The home service overview uses an editorial three-column desktop grid of photo cards. Use a large condensed section heading, a simple underlined explore link, consistent landscape photos with angled lower edges, dark icon badges, compact two-line descriptions, and clear quote actions. Keep card accents within the existing teal/navy palette.
- The property-partner section pairs a dark, photo-backed manager panel with an angled right edge and a bright resident panel with a prominent heading, concise copy, service checklist, and action. Use Barlow Condensed on the manager panel and Plus Jakarta Sans for the section heading and resident panel, matching the reference's type contrast. Stack the panels on mobile and retain the established navy/teal/white palette.
- The home testimonial carousel uses a wide pale panel with a teal leading accent, large condensed quote text, square navy navigation buttons, and compact position markers. The trusted-building band uses a diagonal top edge and four aligned outlined audience tiles. Preserve existing colors for both sections.
- The contact section uses a two-column layout: a large condensed service headline and angled contact-information panel on the left, with a framed quote-request form on the right. Use the site's regular body font for contact details and form content. Retain the navy/teal palette, accessible form labels, validation, and priority selection.
- The Services page uses a split editorial layout: large condensed introduction and selected-service detail card on the left, with a numbered service selector on the right. Keep the selector sticky only within the full height of the left content column so it stays in view while the detail is being read and stops when that content ends. The selected row uses a navy fill, teal leading accent, and slanted lower edge. Feature a wide angled-edge service image, compact service metadata, a two-column checklist, and a strong quote action.
- The Why Us page uses a two-column composition with a large condensed heading, supporting paragraph, and angled photo on the left. Place the four benefit pillars in an individually outlined two-by-two card grid on the right, with numbered badges, metrics, concise descriptions, and teal labels. Preserve the existing navy/teal palette.
- The About page follows the same editorial system: a condensed heading and angled property image on the left, with a structured careers panel and numbered role cards on the right. Keep the insurance emblem, GTA service-area list, application form behavior, and established brand colors.
- Use descriptive alt text for every collage and service photo and ensure crops keep the relevant technician or equipment visible.

## Layout and spacing

- Main content uses a centered maximum width of 1200px with responsive horizontal padding.
- The hero collage sits centered in a maximum 1200px desktop width, with comfortable side margins and responsive gutters on small screens. Keep its two-image top row and three-image bottom row responsive, with no outer rounding.
- Overlap adjacent clipped photo panels and control their stacking order so each diagonal seam is covered by the neighboring image rather than exposing the navy backing.
- Leave a little more space below the sticky navigation before the collage starts. Position the headline/actions lower within the center band, and bias the lower-row image crops downward to keep more of each technician in view.
- The center navy information panel overlaps the top photo row and sits above the lower three-image row. Use a pronounced diagonal edge, keeping all copy and the phone action inside the panel. On narrow screens, stack the banner controls and allow its heading to wrap without clipping.
- Use 2-column service cards at small/tablet widths and 3 columns on desktop. Keep image heights consistent within each row.
- Continue using simple borders and restrained rounded corners. Shadows are reserved for the overlapping hero panel and interactive hover feedback.
- Preserve the existing sticky header, responsive menu, and footer layout.

## Components and interaction states

- Primary actions use the existing navy or dark teal fills and white semibold text.
- Keep visible teal focus outlines and clear hover states.
- Interactive service cards remain keyboard-operable buttons with meaningful accessible names and image descriptions.
- Preserve readable contrast over hero imagery with navy overlays; keep controls distinct from the underlying photo.
- Respect reduced-motion preferences and maintain responsive behavior at Tailwind's `sm`, `md`, `lg`, and `xl` breakpoints.

## Reusable conventions

- Reuse color and font tokens from `src/index.css`.
- Use `object-cover` for photo tiles and set focal classes only where the subject needs a deliberate adjustment.
- Keep text blocks aligned to a shared content edge and use consistent section spacing.
- Prefer concise headlines, readable paragraph sizes, and clear action labels over decorative text effects.
