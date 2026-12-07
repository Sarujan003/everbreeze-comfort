# EverBreeze Comfort Design Reference

This file describes the visual system currently used by the site. Global tokens live in `src/index.css`; most component-specific layout and utility classes live beside the markup in `src/components/`.

## Visual direction

The interface uses a clean, operational style suited to condominium boards and property managers: deep navy for trust and structure, teal for calls to action and emphasis, pale blue-gray surfaces, thin borders, restrained rounding, and generous spacing. Content is centered in a maximum-width 1200px container.

## Color palette

| Token | Value | Use |
| --- | --- | --- |
| Navy | `#092248` | Primary headings, buttons, active service panels |
| Deep navy | `#061733` | Footer and deep backgrounds |
| Teal | `#009C98` | Interactive accents, focus outlines, highlights |
| Dark teal | `#007A77` | Primary action backgrounds and emphasized labels |
| Canvas | `#F8FAFB` | Page background and soft content sections |
| White | `#FFFFFF` | Cards and primary surfaces |
| Alternate surface | `#EFF3F6` | Secondary panels and hover states |
| Border | `#DCE3EA` | Card outlines, dividers, header borders |
| Ink | `#0B192C` | Main body text |
| Muted | `#4C5D73` | Supporting text and descriptions |
| Pale teal | `#7FE0DC` | Footer links and dark-surface accents |

These colors are exposed as Tailwind theme tokens in `src/index.css` under the `ebc-*` names.

## Typography

- Display/headings: Plus Jakarta Sans, with system sans-serif fallbacks (`--font-display`).
- Body copy: Public Sans, with system sans-serif fallbacks (`--font-sans`).
- Numeric/monospaced details: IBM Plex Mono, with system monospace fallbacks (`--font-mono`).
- Headings and prominent labels use `font-display`; text sizes use responsive Tailwind utilities and `clamp()` for major headings.
- Numeric metrics use tabular numerals for aligned figures.

The CSS declares font families and fallbacks. Confirm that any desired webfont loading is configured in the HTML or global styles before relying on remote fonts.

## Layout and spacing

- Main content generally uses `max-w-[1200px] mx-auto` with responsive horizontal padding (`px-4 sm:px-6 lg:px-8`).
- Desktop content uses 12-column grids; single-column layouts are used on small viewports.
- Sections commonly use 16–20 units of vertical padding, with larger gaps at desktop breakpoints.
- Cards use white or alternate-surface fills, a one-pixel border, and `rounded-lg` corners.
- The header is sticky at the top with a translucent white background, blur, and subtle bottom border.
- The footer uses the deep navy palette and a multi-column desktop layout.

## Components and interaction states

- Primary buttons: navy or dark teal fill, white semibold text, medium rounding, and darker/teal hover state.
- Focus: visible teal outline, typically with a two-pixel outline and offset.
- Links: navy/teal hover emphasis; header links use a teal underline on hover and for the active route.
- Cards and data groups use thin border dividers rather than heavy shadows.
- The responsive navigation switches to a menu button and expandable panel below the `md` breakpoint.
- Respect reduced-motion preferences: global CSS disables smooth scrolling and minimizes animation/transition durations.

## Reusable design conventions

- Use the existing palette and font tokens in `src/index.css` rather than introducing one-off colors.
- Keep body copy readable with muted text and generous line-height (`leading-relaxed` or similar).
- Use consistent border, surface, and rounded-corner utilities for cards and forms.
- Preserve responsive behavior at the Tailwind `sm`, `md`, `lg`, and `xl` breakpoints already used in the components.
- Maintain keyboard focus visibility and meaningful `aria` labels/states for interactive controls.

