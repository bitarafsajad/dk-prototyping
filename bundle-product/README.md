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
- The animation plays on load, on every new selection, and again when the already-selected card is pressed.

## How it works (no JS)

- Selection = hidden radio inputs + `<label>` cards, sibling selectors (`#q1:checked ~ …`).
- Switching the footer option toggles `display`, which restarts the CSS animations.
- Replay on the selected card: `.sheet:has(.qcard:active)` sets `animation: none` while pressed, so it restarts on release. (iOS Safari does not apply `:active` on touch without JS, so this one replay case may not fire there.)
- Letters are individual `inline-block` spans scaled with `transform` (no reflow, fixed baseline); zero-width joiners keep Persian letters in their connected forms.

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
pip install pillow
python3 src/build.py   # writes ../index.html
```

## GitHub Pages

Settings → Pages → Deploy from branch → `main` / root. `index.html` is served as is.

## Notes

- Components (product card, thumbnail squircle, discount badge, price, close button, section heading, cart footer) come from the team component library; the bundle "x" badge, selected border, title row and savings animation are new for this design.
- The backdrop behind the sheet is a static image from the Figma frame, not live components.
- The Digikala font files are proprietary — check you're allowed to publish them before pushing to a public repository (keep the repo private otherwise).
