# UU design system (for future sites)

Three small files make up the whole look. Copy them to a new site and the site is on-brand in minutes.

| File | What it does | When you change it |
|---|---|---|
| `assets/css/uu-tokens.css` | Every color, font, size and spacing value. Nothing else holds colors. | To re-skin a site: edit this file, or set `data-palette="hearth"` (also `grove`, `almanac`, `ink`, `today`, `todaydark`) on the `<html>` tag. |
| `assets/css/uu-base.css` | Reset, headings, text and layout rules. | Rarely. |
| `assets/css/uu-system.css` | Components: nav, buttons, hero, next-gathering band, swipe rail, photo grid, list, footer, calendar buttons. | When adding a new kind of section. |

Inner pages (about, gatherings, renewals, handbook, focus groups, connect, history) also load two bridge files: `assets/css/uu-legacy.css` (the original page layouts, recolored through the tokens) and `assets/css/uu-pages.css` (maps the original color names to the new tokens and tunes the page header and cards). A brand-new site does not need either one.

Also reusable: `assets/js/uu-swipe.js` (swipe rail, coverflow, card deck, stacking cards), `assets/js/components.js` (nav, footer, next-date and calendar buttons) and the two partials `uu-nav.html` and `uu-footer.html`.

## Start a new page
1. In `<head>`, link the three CSS files in the order above, and the Prata and Manrope fonts.
2. Use `<body class="uu">`, then `<div id="nav-placeholder"></div>`, a `<main>`, and `<div id="footer-placeholder"></div>`.
3. Load `components.js`, call `loadPartials('assets/partials/uu-nav.html', 'assets/partials/uu-footer.html')`, then load `uu-swipe.js`.

## Dates and calendar buttons
Add one-off events to the `UUMF_SPECIAL_OCCASIONS` list at the top of `components.js`. The next-gathering band, "Add to Calendar" and "Add the whole schedule" all update from it. Fourth Mondays repeat on their own.

## Going back to the original
The original site is saved on the `classic-site` branch on GitHub. Nothing on the live pages points to it.
