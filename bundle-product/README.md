# Bundle Product

A clickable prototype of the **"انتخاب تعداد"** (choose quantity) bottom sheet for a supermarket app — pure **HTML + CSS, no JavaScript**.

**Live artifact:** https://claude.ai/artifact/GL63a8kNcj39pihcPpcLq3

![x1 selected](docs/screenshot-x1.png)

## What it does

- The sheet is open on load; the close (×) and **افزودن به سبد** buttons are intentionally inert.
- Three bundle cards (x۱ / x۲ / x۳). Selecting one draws the black border and updates the footer total and savings:
  - x۱ → ۴۳٬۰۰۰ — ۲٬۰۰۰ تومان سود
  - x۲ → ۸۰٬۰۰۰ — ۱۰٬۰۰۰ تومان سود
  - x۳ → ۱۱۴٬۰۰۰ — ۲۱٬۰۰۰ تومان سود
- **Savings animation:** a green light passes through the text right → left; each letter scales up and glows as it passes, then stays green. When the light leaves the last letter, a short burst of stars and dots scatters and fades.
- The animation plays on load (after a short pause, so it draws the eye), on every new selection, and again when the already-selected card is pressed.
- Tapping a card slides the cards row with a visible 0.55s motion so the chosen card is fully in view (x۱ → row start, x۲ → centred, x۳ → row end). The row moves only by tapping cards; it is not swipeable.

## How it works (no JS)

- Selection = hidden radio inputs + `<label>` cards, sibling selectors (`#q1:checked ~ …`).
- Switching the footer option toggles `display`, which restarts the CSS animations.
- Replay on the selected card: `.sheet:has(.qcard:active)` sets `animation: none` while pressed, so it restarts on release. (iOS Safari does not apply `:active` on touch without JS, so this one replay case may not fire there.)
- The text is never split into letters, so Persian shaping stays intact on every browser (desktop and mobile). Each letter is animated through its own full copy of the text, clipped (`clip-path: inset()`) to that letter's slice and scaled around it with `transform` — no reflow, fixed baseline. Slice positions are measured at build time with HarfBuzz from the same font file.
- Row slide: the track is moved with a transitioned `transform: translateX()` chosen by the selected radio; the shift uses container query units (`440px - 100cqw`, the track width minus the visible width).
- The longer first-load pause uses a fourth, hidden radio that is checked on load and looks exactly like x۱ selected.
- The screen is `position: fixed` and `html, body` don't scroll, so the sheet stays put on mobile.

## Files

```
index.html          ← the built, self-contained page (fonts + images inlined). Open it directly or serve via GitHub Pages.
src/template.html   ← page markup and CSS (placeholders like %%CARDS%%)
src/build.py        ← fills the template: card markup, squircle paths, prices, letter spans, inlined fonts/images
src/fonts/          ← Digikala Regular / Medium / Bold (woff2)
src/assets/         ← product image, home-page backdrop (the supermarket home artifact rendered at 3×)
docs/               ← screenshots
```

Rebuild after editing `src/template.html` or `src/build.py`:

```bash
pip install pillow uharfbuzz fonttools brotli
python3 src/build.py   # writes ../index.html
```

## Status bar

On iPhone Safari the status bar is black (`theme-color` meta, black page background; `apple-mobile-web-app-status-bar-style` for home-screen use). This applies when the page is opened directly (file or GitHub Pages) — inside the claude.ai artifact viewer the status bar belongs to claude.ai.

## GitHub Pages

Settings → Pages → Deploy from branch → `main` / root. `index.html` is served as is.

## Notes

- Components (product card, thumbnail squircle, discount badge, price, close button, section heading, cart footer) come from the team component library; the bundle "x" badge, selected border, title row and savings animation are new for this design.
- The backdrop behind the sheet is a static 3× render of the supermarket home artifact (https://claude.ai/artifact/UuwKCtq5Uc6rWLzX5LgHBD), scrolled to the same spot as the Figma frame and dimmed with the library's modal scrim in CSS — an image, not live components.
- The Digikala font files are proprietary — check you're allowed to publish them before pushing to a public repository (keep the repo private otherwise).
