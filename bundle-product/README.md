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
- Tapping a card that is partly scrolled out of view scrolls the row so the card is fully visible.

## How it works (no JS)

- Selection = hidden radio inputs + `<label>` cards, sibling selectors (`#q1:checked ~ …`).
- Switching the footer option toggles `display`, which restarts the CSS animations.
- Replay on the selected card: `.sheet:has(.qcard:active)` sets `animation: none` while pressed, so it restarts on release. (iOS Safari does not apply `:active` on touch without JS, so this one replay case may not fire there.)
- The text is never split into letters, so Persian shaping stays intact on every browser (desktop and mobile). Each letter is animated through its own full copy of the text, clipped (`clip-path: inset()`) to that letter's slice and scaled around it with `transform` — no reflow, fixed baseline. Slice positions are measured at build time with HarfBuzz from the same font file.
- Auto-reveal of a cut-off card: when the selection changes, an animation briefly switches the cards row to `scroll-snap-type: x mandatory` with only the chosen card as a snap target (first card `start`, last card `end`), so the row smoothly snaps to show it; when the animation ends the row scrolls freely again.
- The longer first-load pause uses a fourth, hidden radio that is checked on load and looks exactly like x۱ selected.
- The screen is `position: fixed` and `html, body` don't scroll, so the sheet stays put on mobile; only the cards row scrolls sideways.

## Files

```
index.html          ← the built, self-contained page (fonts + images inlined). Open it directly or serve via GitHub Pages.
src/template.html   ← page markup and CSS (placeholders like %%CARDS%%)
src/build.py        ← fills the template: card markup, squircle paths, prices, letter spans, inlined fonts/images
src/fonts/          ← Digikala Regular / Medium / Bold (woff2)
src/assets/         ← product image, dimmed home-page backdrop
docs/               ← screenshots
```

Rebuild after editing `src/template.html` or `src/build.py`:

```bash
pip install pillow uharfbuzz fonttools brotli
python3 src/build.py   # writes ../index.html
```

## GitHub Pages

Settings → Pages → Deploy from branch → `main` / root. `index.html` is served as is.

## Notes

- Components (product card, thumbnail squircle, discount badge, price, close button, section heading, cart footer) come from the team component library; the bundle "x" badge, selected border, title row and savings animation are new for this design.
- The backdrop behind the sheet is a static image from the Figma frame, not live components.
- The Digikala font files are proprietary — check you're allowed to publish them before pushing to a public repository (keep the repo private otherwise).
