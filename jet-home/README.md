# Digikala Supermarket — Home page (Figma → React)

A pixel-perfect, production-style implementation of the **Digikala Supermarket home page** and the
component kit it is built from, translated from the Figma design files into React + plain CSS.

- **Live page:** `index.html` (GitHub Pages → `https://<user>.github.io/<repo>/jet-home/`)
- **All components & states:** `components.html`
- Mobile-first, RTL (Persian), responsive up to **720 px**, iOS safe-area aware, PWA-ready.

---

## Contents

1. [Quick start](#quick-start)
2. [Publishing on GitHub Pages](#publishing-on-github-pages)
3. [Folder structure](#folder-structure)
4. [The home page](#the-home-page)
5. [Components](#components)
6. [How the work was done](#how-the-work-was-done)
7. [Design decisions & deviations](#design-decisions--deviations)
8. [Accessibility & performance](#accessibility--performance)
9. [Known limitations](#known-limitations)
10. [Figma sources](#figma-sources)

---

## Quick start

The folder is **already built** — the site files sit at the top, the code in `source/`.

```bash
cd source
npm install
npm run build              # rebuilds the site into the folder above (../)
npm run serve              # preview at http://localhost:3000 (pages use ES modules → open them over http, not file://)
npm run build:standalone   # optional: single-file pages in ../standalone/
```

Use the components in your own React app:

```jsx
import { HomePage } from "./source/src";

export default function App() {
  return <div style={{ height: "100dvh" }}><HomePage /></div>;
}
```

Requirements: Node ≥ 18 to build. The components are written against the React 18 API; the
published site is built with **Preact** (`preact/compat`, ≈4 KB instead of ≈130 KB) via build
aliases, plus `lottie-web` for the shopping assistant (loaded lazily).
Styling is plain CSS imported next to each component — no Tailwind, no CSS-in-JS.

## Publishing on GitHub Pages

Drop the whole `jet-home/` folder into a repository whose Pages site is served from the branch
(**Settings → Pages → Deploy from a branch → `main` / root**), commit and push. That's it:

- Home page: `https://<user>.github.io/<repo>/jet-home/`
- Components: `https://<user>.github.io/<repo>/jet-home/components.html`

All URLs are relative, so the folder works at any depth and under any repository name.

## Folder structure

```
jet-home/
  index.html               home page (HTML shell, CSS inlined, one deferred script)
  components.html          every component & state
  assets/                  content-hashed JS, images (WebP/PNG) and Digikala fonts
  icons/                   app / Apple touch icons, favicon, social preview image
  manifest.webmanifest     PWA manifest
  .nojekyll                serve files as-is (no Jekyll processing)
  README.md
  source/
    package.json, build.mjs
    preview/               entry points of the two pages
    src/
      index.js             public exports
      shared/  fonts/      squircle maths, Digikala fonts
      HomePage/            page: scroll states, compact header, safe areas
      Pillars/ TopNavigation/ Category/ Banner/ Carousel/
      ProductCard/ Thumbnail/ Counter/ Price/ Badge/ BottomNavigation/
```

**Add to Home Screen (PWA):** open the site in Safari → Share → *Add to Home Screen*. It opens
full-screen with a translucent status bar and switches to the home-screen safe-area rules.

## The home page

`<HomePage />` stacks: **Pillars** (fixed) → **content card** that scrolls inside itself
(TopNavigation with the live rain sky, Category V3, Banner, five product Carousels) → **BottomNavigation**
with the assistant.

### Search-first header + CategoryRow (final home, Figma 2404:5081)

Default layout. **TopNavigation homePage ⇄ homePageScroll** (Components 43:467 / 2584:5487–5488):
status bar · Pillars · SearchField (358×52: mic, rotating placeholder «جستجوی …», search icon) ·
Location («تحویل به» 13/20 #525252, address 15/24 bold + chevron chip). Fixed on white; the content
scrolls underneath.

- Past **32 px** of scroll the header collapses (below 24 px it expands again): the field shrinks
  into the 64×44 ghost circle (icon #999 → #000, mic + placeholder fade), the Location moves up
  64 px next to it, a 1 px #DAD7D3 divider appears. Two states only, 360 ms
  `cubic-bezier(.32,.72,0,1)`, so it can never stop half-way.
- The Pillars rules still apply on top: down → hidden, up → compact, top → default.

**CategoryRow** (Components 1184:2): two-row RTL grid in one scroller, item height 92, radius 16,
`small = max(78, (W − 16) / 4.35 − 8)`, `large = 2 × small + gap` at every width; large art 64,
label 13/20 right; small art 56, label 11/16 centred; max 2 lines.

**NarrowBanner** (Components 1638:25533, Property 1 = Narrow): animated GIF 358×55, radius 16,
image fill; on the home it sits 16 px under the header with CategoryRow right after it (Figma
2404:5081). The GIF is made from the motion video: 716×110 (2×), 20 fps, 2.05 s loop, 430 KB.

**شگفت انگیز** (Figma 2621:4316): promotion · double line · visualized · simple heading
(«تخفیف‌ها رو از دست نده!»), #ED1944 band with wave edges, 200×160 artwork top-left, 136×238
white cards in two rows that scroll together — 640 px in total, measured equal to Figma.

The previous versions are kept and selectable in Settings.

### Dark home (default, Figma 2810:7709)

Black page and status bar (`theme-color` #000, home-screen app status bar `black`), Pillars
**Theme = Dark** (Figma 1390:5668: items white 24 % with a white 24 % inside stroke, white labels,
radius 12 / 8 compact, active #ED1944 with a #FF3355 glow). The white content sheet has 24 px top
corners and is clipped: the page scrolls inside it and the header forms inside it. The sheet follows
the Pillars rules — top: under the Pillars · scrolling up: under the compact Pillars · scrolling
down: right under the status bar. The previous (light) home is a switch in Settings.

### Settings (grid button in the Pillars)

The first Pillar (the grid icon) opens a bottom sheet **تنظیمات** with:

Plain rows, each a title and a switch:

- **حالت تیره** — dark home (default on).
- **سربرگ** — header: **جستجو در بالا** (new, default) or **آب‌وهوا** (previous weather header).
- **پس‌زمینهٔ آب‌وهوا** — for the weather header: **بارانی** (rain) or **آفتابی** (sunny morning).
- **نوع دسته‌بندی** — **ردیفی** (CategoryRow, new, default) or the previous **V1 / V2 / V3**.

Changes apply instantly and are remembered on the device (`localStorage`, safe in private mode).

**Sun shining (morning)** — `TopNavigation/sunScene.js`: a clear blue sky (no clouds), a soft sun
on the left with slowly turning light rays, a breathing glow, a faint lens flare and drifting light
motes. The sun sits away from the right-aligned text and the sky is deepest blue behind it; measured
worst-case contrast of the white text on the moving background: **6.1:1** (title) and **5.0:1**
(address) — above WCAG AA 4.5:1.

### Scroll states (Figma frames 2073:6867 / 7548 / 11899)

| State | Trigger | Pillars | Content card | Header |
|---|---|---|---|---|
| **Top** | scrollTop ≤ 4 px | default (82 px) in a white sheet with 24 px rounded bottom | 8 px below on black, 24 px rounded top + 1 px white 24 % top stroke | — |
| **Scrolling down** | moving down ≥ 6 px | slide up out of the frame | moves up to the safe area, corners square | compact header |
| **Scrolling up** | moving up ≥ 6 px | compact (44 px) | below the compact Pillars | compact header |

- Direction changes under 6 px are ignored, so the state never flickers.
- **Leaving** (to "down") uses a slower 720 ms, gentle-start curve so the Pillars visibly slide out with
  the content pushing them; everything else uses 460 ms `cubic-bezier(0.32, 0.72, 0, 1)` (iOS sheet
  curve). All moving parts share the same timing; only `transform`/`opacity` animate where possible.
- The Pillars keep the shape they had when they start leaving (no resize mid-slide).

### Compact header (scroll-linked, not timed)

The header follows the finger, so it is correct at any scroll speed:

1. `scrollTop 0 → 76` — the search pill rides up with the content (it *is* the page's search
   field, handed over the instant the page moves); the sky and location scroll beneath; the header
   background fades to white over the last 40 px.
2. At **76 px** the pill reaches the header slot (8 px from the top) and parks there.
3. `76 → 136` — the pill shrinks from full width into the 52 px ghost circle (glass → `#F5F5F5`,
   magnifier slides to the centre) while the black "تحویل به محل‌کار" slides in.

**Never stuck half-way:** if scrolling stops inside the transition (scrollTop 1–135) and no
finger is on the screen for 180 ms, the page finishes the move the user started — down to the
circle state (136 px) or back up to the top (0) — with a smooth scroll, so the header always lands
in a real Figma state.

Values are written straight to CSS custom properties from a `requestAnimationFrame` scroll handler
(no React re-render per frame).

### Safe areas

| Context | Top | Bottom |
|---|---|---|
| Safari tab | `env(safe-area-inset-top)` (status bar as reported by iOS) | **0** — the bar sits on Safari's toolbar |
| Home-screen app (PWA) | `env(safe-area-inset-top)` | `env(safe-area-inset-bottom)` under the tabs |

Standalone mode is detected with `@media (display-mode: standalone)` **and**
`navigator.standalone` (older iOS). Override with `safeTop` / `safeBottom` props if needed.

### Responsive

Everything is fluid up to **720 px**; wider screens centre a 720 px column. The Category block
scales up (CSS `zoom`) to fill wide containers and never shrinks below the Figma size; banners stay
within Figma's 328–360 px card limits.

- **Grabber** (Figma 2817:7633): a 32×6 `#efeeeb` handle 8px under the dark sheet's top edge, 12px above the search field (field at 26 instead of 16). It fades out with the expanded header when the header collapses. Settings › Grabber (on by default, dark mode only) removes it and its 10px.

## Components

| Component | Highlights |
|---|---|
| **Pillars** | Default ↔ compact variants with animated height; active pill `#ED1944`; horizontal RTL scroll; keeps the active pill in view. |
| **TopNavigation** | Two live backgrounds — rain (below) and **sunny morning** (sun glow, slow rays, flare, motes) — selectable at runtime. Live code-drawn rain sky (canvas): randomized cloud "conveyor belts" in 3 depth layers + rain streaks; Figma overlay gradient; glass search field (68 % white, 6 px backdrop blur, gradient 1 px inside stroke, inner + drop shadow); swappable `background` prop for other weather. |
| **Category** | V1 (96×96), V2 (72×80, tilted art) and **V3** (64×80 pastel tiles + 136×80 wide "سوپر‌های محل" / "هایپر مارکت" tiles) with per-card image geometry from Figma; both rows in one scroller; scales to fill wide screens. The home page uses **V3**. |
| **AddressFlow** | Address flow ported from the sketch github.com/kamyaryp/address, restyled with this kit. **AddressCard** replaces the «تحویل به» line under the search field on first load: street-map backdrop, «تحویل به خانه؟», a + (CircleButton outline, size medium 44, elevated); 16 px from the search field above and the banner below and one row of Chips (the selected one has the 2 px black ring, as on the stores list) ending in «آدرس‌های من». Picking a chip folds the card into the «تحویل به» line (the chip title and «تحویل به» fly into place); tapping the line brings the card back. **Picker** (`createAddressPicker`, `AddressFlow/picker.js`) is the sketch's map picker / search / «آدرس‌های من» / «جزئیات آدرس» form; it grows out of the card (or the line) on a spring (damping 0.8, ω 13: ~83 % open at 200 ms, settled by 610 ms; a CSS `linear()` easing run by the browser, the old 500 ms ease where `linear()` is missing) and lands as the pushed pages do (PageSheet): black status bar, a sheet with 24 px top corners right under it; it shrinks back into the card or line. Buttons, chips and the search box use the action surface (`shared/surface.css`), icon buttons are 52 px, sheet radii are 32. Text fields follow the TextField component (Figma Components 43:4198): 52 high, radius 16, #F5F5F5, 14 side padding, 2 px black stroke on focus, #FDE7E6 + 2 px #FB9193 on error, title 13 bold and supporting text 13 at 8 px inset; the clear action is a 32 circle with a 20 icon, centred. Title chips: خانه / محل کار / سایر — «سایر» stays «سایر» and opens its text field under the chips (باشگاه shows only for an address already titled so). «گیرنده شخص دیگری است» is a checkbox at the start (right) of its label. Text fields use the phone's own keyboard (the sketch's drawn keyboard is dropped). While closed, the picker is `display:none` so it costs nothing; a press on anything that opens it (+, «آدرس‌های من», the line) brings it back into the page during the press (`api.wake`), so its first paint is not on the opening's frames. Settings → «آدرس»: GPS fault, other recipient, instant chip pick (remembered per device). `useAddressFlow(homeRef, scrollerRef, {cardless, flags})` wires it to HomePage. |
| **BundleSheet** | «انتخاب تعداد» sheet of the «خرید بصرفه» products — a port of the Bundle Product prototype (artifact GL63a8kNcj39pihcPpcLq3, Figma Sajad 941:24068) driven by product data (`product.bundle = { unit, prices: [x1, x2, x3] }`, `BundleSheet/bundle.js`). The first + on such a card opens it (`BundleSheetHost` → `useBundleSheet().open(product, onAdd)`); the sheet slides up over the library scrim. Cards x۱ / x۲ / «بیشتر از x۳» and a counter (1 – maxQuantity) stay in sync (tap a card → 1 / 2 / 3; counter 2 → x۲, 3+ → last card, whose title shows the real count; tapping the last card above 3 keeps the count); the row glides (0.48 s ease-out) so the chosen card is in view. Total rolls like an odometer (each column follows the whole value at its place, so rises roll up and drops roll down; columns as wide as their digit; leading columns collapse); the counter number rolls too. Savings line: a green light passes right → left, each letter swells and glows (the text is never split — every letter animates through its own clipped copy, slices measured at run time with a Range) and sparkles burst at the end; it replays on a new tier, on design switch and when the selected card is pressed. Savings = tier · (previous − tier price), fixed from 3 on (as in the prototype). Tap the title → settings: «همراه کانتر» (default) / «بدون کانتر», last-card label ثابت / متغیر (remembered per device). × / scrim / Esc close; «افزودن به سبد» closes and puts the count on the card's Counter. On the card, price and discount badge follow the cart quantity (x۱ / x۲ / ۳+), so + / − on the card re-price it without reopening the sheet. Each + on such a card rolls the green savings line (same letter sweep and sparkles, 13px) up in place of the struck-through price (`Price` `alt` / `altState`); 2 s after the sweep ends it rolls on up and the previous price comes back from below. x۲ / x۳ prices are sample data (discount = floor((previous − price) / previous · 100)). |
| **ProductModal** | Product details pop-up (Figma 2610:49650, components 1629:20382) — a line-by-line port of the `modal-pdp` prototype driven by real card data: tap a product **image** (not the Counter) → the **whole product card** becomes the modal (container transform: the card's box grows into the 342×513 modal while the card's content fades out and the modal's fades in, no reflow) (y = H − 85 − 40 − 513), with the section's products as an RTL carousel (peeking neighbours, swipe / arrows / indicator strip). Drag or scroll up → full screen (expanded, full description); pull down at the top → back to the modal, keep pulling → close; ✕ / Esc close. It always closes back into the card of the product being shown. Trackpad / wheel: one physical gesture = one step (the momentum tail can't trigger a second move); a new swipe made while the previous one's momentum is still fading is recognised by its deltas growing again, so quick repeated swipes each move one product. Title, image, price, previous price, discount badge and text badge are exactly the card's; descriptions are added per category (`ProductModal/descriptions.js`). |
| **Aisle** | AisleGrid (Figma 1540:9091) at the end of the home: «دسته‌بندی‌های پرفروش», 3-column grid of AisleCards (fixed 114 px height, width fills the column, every gap 8 px) (#F5F5F5, 1px #EFEEEB inside, radius 24, art 56, label 11/16 Medium, max 2 lines) — 22 aisles, 1078 px at 390, measured equal to Figma. |
| **Vendor** | ShopCarousel line=2 (Figma 1483:4073): #EFEEEB band, «فروشگاه‌های محبوب», two rows of 288×96 VendorCards (logo 44 r12, rating + star, delivery fee · time, tags) in one scroller — 290 px, measured equal to Figma. |
| **NarrowBanner** | Banner / Narrow: one animated GIF (358×55, radius 16), fluid width with a fixed 358:55 ratio, optional link / tap handler. |
| **Banner** | Transform-based carousel (no native horizontal scrolling, so it behaves the same on iPhone/WebKit, Android and desktop): infinite loop, auto-advance every 2.5 s, swipe with pointer events (`touch-action: pan-y` keeps vertical page scroll native), pauses while dragging / off-screen / hidden tab. |
| **Carousel** | Default (white) and Promotion (colour band with Figma's exact wave edges, reproduced from Figma's own SVG pattern export), single / double line, optional artwork, countdown heading. |
| **SectionHeading** | Title + trailing chevron, description, live `hh:mm:ss` countdown in Persian digits. |
| **ProductCard** | No-background / white-background, price-only, text badge, discount badge, responsive 112–184 px, equal-height mode for promotion rows. |
| **Thumbnail** | Figma corner smoothing (radius 24, 60 %) via a squircle path, radial gray overlay, 1 px inside stroke. |
| **Counter** | Float & fixed; add → stepper expand with a spring (`linear()` easing), number roll, idle → compact amount circle, two-dot loader from Figma motion data, max state. |
| **Price** | RTL / LTR, discount wave highlight (Figma pattern), −5° red strike, out of stock, pending; Persian digits + `٬` separators. |
| **Badge** | Lime squircle discount badge (general / amazing) with Figma's exact gradient geometry; grey text badge. |
| **BottomNavigation** | Home uses the **simple** variant (Figma 43:578): خانه · سفارش‌ها · سبد خرید · پروفایل, optional badge per tab (`dot` / `numeral`) and the animated **Plus** badge (5.2 s loop from Figma motion data); bottom safe area = `max(21px, env(safe-area-inset-bottom))` (21 px as in Figma, more on devices with a larger inset). Previous notes: |
| **BottomNavigation (assistant)** | Simple & assistant variants; Lottie assistant (blink, look around, hop — horizontal travel and label removed from the JSON), linear pulse rings every 3 s, light red under-shadow, white gradient scrim. |

## How the work was done

1. **Reading the design.** Every component was pulled from Figma with the MCP tools:
   `get_design_context` for structure, then a custom **layer dump** (via the Plugin API) of every
   variant: auto-layout direction/padding/gap/alignment, sizing, fills (solid, gradient transforms,
   image crops, patterns), strokes (weight, alignment, per-side), effects (shadows, background /
   progressive blur), corner radius + smoothing, text styles and truncation. Icons, the toman sign,
   wave tiles and loaders were exported as **SVG straight from Figma**; motion came from
   `get_motion_context`.
2. **Translating faithfully.**
   - Figma gradient transforms were inverted to exact SVG/CSS gradient end points.
   - Corner smoothing uses a port of the Figma squircle algorithm (rendered as SVG paths/clip paths).
   - Inside strokes use inset shadows or 2 px strokes clipped to the shape; background blur
     radius maps to CSS `blur(r/2)`.
   - RTL was handled explicitly (Figma auto-layout is LTR: `MAX` = right).
3. **Assets.** Uploaded images were checked, cropped and compressed (WebP, 3× for retina). Fake
   checkerboard "transparency" baked into some cloud JPEGs was removed by measuring the checker
   pattern and un-premultiplying the colour, giving true alpha.
4. **Verification.** Each component was rendered in headless Chromium and **measured against the
   Figma coordinates** (positions, sizes, heights), screenshotted at 2–4× and compared with Figma
   screenshots; animations were paused at set times to inspect intermediate frames.
5. **Iteration.** Visual details were refined from review feedback (blur strength, seams, wave
   edges, timing of the Pillars exit, the search-field hand-off, safe areas, responsiveness).

## Design decisions & deviations

- **Sky** is drawn live in code (not a video) so the weather can change at runtime; the cloud images
  were re-keyed to true transparency. The location area's progressive blur was removed because it
  smeared the live rain.
- **Bottom of the sky** dissolves before the header edge and the search field's shadow is not
  clipped, so there is no seam between the search field and the categories.
- **Promotion carousel "شگفت‌انگیز"** uses the double-line variant **with titles** (on request).
- **«خرید بصرفه»** (Figma Sajad 962:36447) takes the place of «محصولات نیوآ» on the **home page only**
  (`BUNDLE_SECTION` in `Carousel/demoData.js`; the store page and search keep `SECTIONS` as before).
  The same promotion Carousel: green #289E5F band, artwork, one row of 10 cards that scrolls (`line: "single"`), every item discounted.
  Visible cards use Figma's texts; the two cards reached by scrolling (Pegah milk, Tohfe tuna) use
  titles and prices from digikalajet.com (a discount was added to the tuna, which had none there).
- **Assistant** is ~12.5 % larger than the 72 px Figma frame (on request) and the JSON's horizontal
  travel and label are removed.
- **Product titles** truncate like Figma: line 1 wraps at a word, line 2 runs to the edge and is cut mid-word with "…" (which may run into the card padding, as in Figma) — a CSS line clamp would end line 2 at a word. The break is measured with a Range (`CardTitle` in ProductCard).
- **Header scroll divider** (search layout) is drawn by the white header sheet itself (`.home__headerBg::after`), so it always sits on the sheet's bottom edge while the header collapses / expands — light: the sheet's bottom pixel; dark: it rides the clip's bottom (`--hb-cut`) on the clip's own transition.
- **Pillars scroll rule:** down → hidden, up → compact, top → default.
- **Product data** is sample data (names, sizes, prices) — the production site blocks automated
  access. Replace `source/src/Carousel/demoData.js` with real data.

## Accessibility & performance

Page weight (published site):
- Home page JS ≈ 88 KB (≈29 KB gzipped) — Preact instead of React; the Lottie player and the
  assistant animation are split into a separate chunk loaded after the page is idle.
- Images are WebP sized for 2–3× screens; fonts are WOFF2 only and preloaded; CSS is inlined.
- Everything outside the HTML has a content hash in its name, so repeat visits come from cache.

Load size (home page): **~70 KB of JavaScript (gzipped)** on first load, images and fonts on top —
down from a single 2.5 MB page:
- Images re-encoded to WebP at their display resolution (category/pillar art 3×, banners 2×,
  product photos 3× of 104 px, clouds 560 px): 1.4 MB → 0.58 MB.
- The Lottie player and the assistant animation (~300 KB) are split into a lazy chunk that loads
  when the browser is idle; a CSS ball stands in until then.
- Only WOFF2 fonts (WOFF fallbacks dropped), preloaded; below-the-fold images lazy-load.
- Hashed file names → GitHub Pages / browsers cache everything long-term.

Header transitions (scroll up → top) are compositor-only:
- The default and compact Pillars are two layers that cross-fade (outgoing clears first, incoming
  follows — no overlapping text), instead of animating heights of every pill.
- The white sheet behind them slides (transform) instead of animating its height.
- Idle steppers no longer run their hidden loader animation.
- Result in a scroll test: p95 frame time 16.8 ms, from 33 ms.

The white compact header casts **X 0 · Y 2 · Blur 16 · #000 8 %**, fading in with the header.

Scrolling performance (fix for blinking / lag while scrolling):
- Scroll-linked header values are written to the **header element only**, not the page root, so a
  scroll frame never restyles the whole page.
- The page content is **memoised**: scroll-state changes re-render only the chrome.
- Corner radii no longer animate (a black backdrop layer fades instead), removing clip repaints.
- Redundant backdrop blurs over scrolling content were removed (card steppers on white images,
  bottom-nav scrim).

- Semantic buttons/links with Persian `aria-label`s; focus-visible outlines.
- `prefers-reduced-motion` respected everywhere (instant state changes, static sky / assistant).
- Animations paused when off-screen or when the tab is hidden (sky, banners, assistant).
- Scroll handling is passive + `requestAnimationFrame`; animated properties are `transform` /
  `opacity` where possible.

## Known limitations

- Safe-area behaviour was verified with simulated insets; test on a real iPhone (Safari + home
  screen) before release.
- CSS `zoom` (Category scaling on wide screens) needs Firefox ≥ 126; older Firefox shows the
  unscaled rows.
- Pages use ES modules, so they must be served over http(s) (GitHub Pages, `npm run serve`);
  opening `index.html` straight from disk won't run the scripts.

## Figma sources

| Item | File | Node |
|---|---|---|
| Home (top / down / up) | Home-Page | 2073:6867 · 2073:7548 · 2073:11899 |
| Home — category version (final) | Home-Page | 2117:16941 |
| Category V3 | Home-Page | 2117:16267 |
| TopNavigation | Home-Page | 2059:6485 |
| Category | Home-Page | 2058:6482 |
| Banner | Home-Page | 2064:6651 |
| Bottom navigation / assistant | Home-Page | 2070:6835 · 2070:6797 |
| Pillars | Components | 1034:5764 |
| Carousel | Components | 43:660 |
| ProductCard | Components | 43:3786 |
| Counter · Thumbnail · Price · Badge | Components | 0:1 · 6:2687 · 438:6121 · 43:494 |

Files: `Home-Page` = `msNqpdoPG1kqVBpKNoMVt9`, `Components` = `cS9U9qcCJZGv2RdBE5iNUr`.

- **Arriving at the top (search layout):** scrolling up, the full Pillars start opening within the last 120px (`REVEAL` in `useScrollMode`) instead of at scrollTop 0, on a quick 420ms rhythm; icons fade and rise in one after another.

### Supermarket list page (Figma Vendor-Page 4068:14344)

`src/VendorList` — one list page for two kinds (`kind`): «سوپرهای محل» (`#supermarkets`) and «نان»
(`#bakeries`, `BAKERY_LIST` / `BAKERY_CHIPS`, Figma «Bakery List» 4100:2119). Black page, white sheet (32px
top corners). TopNavigation is `SearchHeader` with `onBack` — the compact list header (Figma 4114:2809 ⇄
4114:2950): back button 44×44 at the right, SearchField 44 tall beside it (fixed «جستجوی سوپرمارکت» /
«جستجوی نانوایی», no mic), «تحویل به / محل کار، خدامی» under them → 120; past 32px of scroll it
collapses like home: search pill 64×44 at the left, «تحویل به …» between, back at the right → 66, with a
1px #E8E8E8 line on the white header's bottom edge.
Collapsed header everywhere (home and lists — TopNavigation `search+addressScroll`): buttons at y8, Location 44
tall at y8 with no gap between «تحویل به» and the address, 8 above · 14 below → 66.
One delivery address everywhere (`src/AddressFlow/deliveryAddress.js`): the home's address flow owns it and every other
«تحویل به» line reads it (`useDeliveryAddress()`). Changing it works the same on every page (`useAddressAsk(rootRef,
scrollerRef)`): at the top of the page the line brings up the home's «تحویل به …؟» card in its place; scrolled
(collapsed header) it opens the map picker straight out of the line, on the home as well. A chip
folds it back into the line, ＋ / «آدرس‌های من» open the map picker out of the card, over that page — and the new
address shows on every page at once. The card opens as a window out of the line's spot (560 ms, cubic-bezier(.32,.72,0,1)),
the content under it riding down on the same curve (transforms only); the title row, then the chips one by one
(40 ms apart), then the map pin settle in (`askMotion.enter`). Laid over the list through PageSheet's `overlay` slot.
Then the top banner (`NarrowBanner`, 16 around, 358 × 56), the filter ChipGroup (`size="large"`: 48 tall;
each chip with its 32×32 picture — `items[].image = { src, box, scale, flip }`, Figma 4100:2566 / 4100:2472),
SectionHeading «n فروشگاه / n نانوایی» + «مرتب‌سازی», and VendorCards (358 × 96, 16 apart, 8 under the
heading) with the home page's `Banner` carousel after the second card (card → banners 20, banners → card 12).
The supermarket list starts with a fruit & vegetable store, «سوپر میوه سعید | اختیاریه شمالی»
(`src/VendorList/fruitStore.js`, `FRUIT_STORE`): its page shows its own rows (`vendor.sections`) — amazing
offers, «میوه», «صیفی‌جات و سبزیجات», «کالاهای اساسی و خواروبار» — 41 products with real names, prices and
pictures from a Digikala Jet fruit store, its own search suggestions (`vendor.search`) and offers (`vendor.offers`).
The first card of «صیفی‌جات و سبزیجات» — the white row right under the search field, before the amazing offers — (bell pepper) sells by weight or by the piece (`product.units`, Figma Sajad
1101:40559): once its Counter opens («۱ کیلو») the switch shows on the image — on every + from zero it is the tab from its first frame — opening with the Counter, in the same frame and on its expand spring (600 ms), from a 32 px circle at the top-right to its full width — folding into the «وزنی ⌄» pill after 2.5 s; it grows into the «دانه‌ای | وزنی»
tab, the white highlight slides to the pick, 300 ms later the tab folds back, and the Counter's unit, the
supporting text and the price slide to the new unit, and the amount starts again from 1. The pill and the tab take taps a little beyond their edges (most below).
Bakeries only: the first store, «سرای پخت آتی‌ساز | جردن», comes first as a product carousel (Figma «Vendor
Product Carousel / 01» 4132:5767 — `Carousel` with a `VendorRow` heading and three sangak `ProductCard`s,
128 wide; `BAKERY_FEATURED`, or the `featured` prop), then the `Banner` carousel, then every store's card.
Its products open the product modal like everywhere else (the page hosts `ProductModalHost`).

Opening: tapping the «سوپرهای محل» category tile (`HomePage onCategorySelect`) goes to
`#supermarkets` (the «نان» tile to `#bakeries`); the page is pushed in from the left (RTL push) over the home page, which stays
mounted and keeps its scroll. The back button, the browser back gesture and a direct link all work.

Smooth slide on phones (`preview/home.jsx`):
- the list is built while home sits idle, and a store page is built before it slides in, so a
  slide never waits on a render (the first open used to stall, then jump a third of the way);
- pages are not re-rendered on navigation (memoized), and each keeps its own GPU layer (`will-change`);
- the page pushed back is dimmed by a 30 % black veil (same pixels as `brightness(0.7)`; opacity is
  composited, the filter re-rendered the whole page every frame); the veil also takes the taps;
- `inert` (boolean — Preact ignores `inert=""`) follows the page the app has *settled* on, 460 ms
  later, so restyling a whole page never lands on a slide's first frame. A parked page pauses its
  looping animations (ticker, nav, coupons) and the banner stops auto-sliding.

### Vendor page (store page)

`src/VendorPage` — the standalone vendor page, ported onto this project's components.
Tapping a store in the supermarket list opens `#supermarkets/<vendorId>` with that store's
**logo and name**; the cover gradient is rebuilt from the logo (blurred 5 × 5 sample + 32 % overlay).

- back layer: cover · logo (tap to try another image) + name + chevron + address · info card
  (rating · delivery time · free delivery) with offers sliding automatically (1/3 → 3/3)
- header: glass back button (inks black as the sheet passes it); when the sheet docks a white bar
  drops in, the name/address rise in and a search pill appears
- sheet: grabber + search with rotating placeholder, then the home page's `Carousel`s —
  previous purchases, amazing (+ this store's deals and visual), nuts, and the remaining sections;
  steppers and the product modal (`ProductModalHost`) work as on the home page
- magnetic scroll: rests at 0 or docks the sheet at 276px, free after that
- no Pillars on the list or vendor pages; back button / swipe-back pop one level (vendor → list → home)

Store info per vendor (rating, review count, delivery time, delivery fee) is picked at random from
fixed lists with a seeded generator, so each store keeps the same values and its card and page
agree. Info-card states (Figma Components 1950:1410): paid fee «۵۵٬۰۰۰ ت»; free «رایگان» (lime);
fast delivery ≤ 30 min (red + lightning); Plus free delivery (violet + Plus icon, `vendor.plus`).

Tags per store: «زنجیره‌ای» only for the Digikala and Yaran Daryan stores; «n کوپن» with n = 1–3 for most stores (2 of 16 have none,
no tag then) and the store page shows exactly n offers (2 → 6s loop with 1/2, 1 → no indicator,
0 → info card without the offers row); third badge «تخفیف ویژه» or «کالابرگ».
Without offers the info card is 64px shorter, so the sheet starts 16px under it (dock 212px instead of 276px).

### Search page (Figma Search Page 865:45215)

`src/SearchPage` — opened by the home search field (`#search`), pushed over home like the
supermarket list, on the same frame (`PageSheet`: black status bar, white sheet with 24px top corners,
sticky TopNavigation with the back button and the search field). The states follow the Figma frames:

| Frame | When | What shows |
|---|---|---|
| 01 landing | field empty, keyboard down | recent searches (small chips, **Chip - Pop**), «خریدهای قبلی», «دسته‌بندی‌های پرفروش» |
| 02 landing + keyboard | field tapped (the page opens unfocused — no caret) | same as 01; the field shows a 2px black stroke while focused |
| 03 is typing | text in the field | clear button instead of the mic; query chips under the field (**Chip - Pop**, new ones only); product suggestions (44 thumbnails), divider, store suggestions |
| 04 word applied | Enter / a chip / a suggestion tapped | keyboard down, the word stays; tabs; results by store (VendorRow · featured band · compact) |

- The field is a real input: on a phone the system keyboard is used (nothing is drawn). The
  text is 15px but the input is laid out at 16px and scaled, so iOS doesn't zoom on focus.
  The page opens with the field unfocused; tapping it focuses it (2px black stroke, as a
  selected chip). Scrolling puts the keyboard away.
- Results tabs (`TabBar`): the underline is one bar that slides to the chosen tab (320ms, iOS
  sheet curve), and a tab out of view is scrolled into view.
- Chip - Pop (Foundation 263:2): scale 0.1 → 1 on a spring (stiffness 560, damping 20, mass 0.7,
  peak ×1.14) in 460ms, opacity in 120ms, each chip after a random 60–330ms; reduced motion →
  fade only. CSS `linear()` easing, with a cubic-bezier overshoot where it isn't supported.
  On opening, the pop waits until the page has slid in (animations are paused on an inert page).
- The search is a demo (`searchData.js`): every query gets chips, suggestions and results —
  matches first (titles of the products on the home and store pages), related items after,
  stable per query. «پنیر» shows exactly the Figma results. Each opening starts fresh.

### Building blocks (components made for the new pages)

Every element made for the supermarket list, the vendor page, the settings sheet and the search page is its own
component in `source/src/<Name>/` (JSX + CSS + index.js), exported from `source/src/index.js` and
shown with its states in `components.html`. The pages are compositions of them.

| Component | What it is | Used in |
|---|---|---|
| `SearchField`, `SearchTicker` | THE search field (live mode: 2px black stroke while focused) — the home page's (same surface, geometry, rotating suggestion); fixed `placeholder` or `suggestions`; `shadow` on/off (off in the list and search); optional real input (`inputId`); live mode (`value`, `onValueChange`, `onSubmit`, `onClear`): visible input + clear button | home (SearchHeader), list, vendor page, search |
| `PageSheet` | frame of a pushed page: black page, white sheet (24px top corners), sticky TopNavigation (back + `bar`, `below`), scroll line | list, search |
| `TabBar` | text tabs with a 2px underline that slides between tabs, sideways scroll | search results |
| `VendorRow` | a store above its products: logo 48 / 42 (`compact`), name, ★ rate · time · fee | search results |
| `CircleButton` | round icon button — outline 52 (search-field surface) / glass 44 (on covers); `size` medium 44 / small 32 (Figma Button sizes) | list (back), vendor header |
| `ChipGroup`, `Chip` | 44 chips (or `size="small"` 32), 12 apart, sideways scroll or `wrap`; selected = 2px black stroke, or `selectable={false}` action chips; `pop` → Chip - Pop motion | list, search |
| `ListHeading` | list title + small action («مرتب‌سازی» + chevron) | list |
| `Grabber` | 32 × 6 sheet handle | vendor sheet, dark home sheet |
| `SwitchRow` | settings row: title + hint + iOS switch (RTL) | settings |
| `VendorHero` | cover tinted from the logo + logo + name + location | vendor page |
| `VendorHeader` | header over the cover; `docked` → white bar, title, search pill | vendor page |
| `VendorInfo` | rating · reviews · delivery time · fee (+ offers) | vendor page |
| `DeliveryTimeBadge`, `DeliveryPriceBadge` | paid · free · fast (≤ 30 min) · Plus | VendorInfo |
| `CouponSlider`, `Coupon`, `Indicator` | 1–3 offers sliding by themselves, n/total + dots | VendorInfo |
| `Thumbnail` (`radius`, `inset`) · `Carousel` (`heading`, `cardWidth`) | existing components, extended: 44px thumbnail 12 · 6; a custom heading (VendorRow) and 128 cards in a promotion band | search |
| `useLogoCover`, `coverFrom` | logo → cover gradient (blurred 5 × 5 sample) | VendorHero |
| `shared/surface.css` | the action surface, defined once: `--action-bg` #F5F5F5, `--action-inset` (white inner shadow over the 1px #D6D6D6 border), `--action-drop` | search fields, back buttons, chips |
| `icons` | shared icon paths (arrow, search, mic, star, chevrons, lightning, Plus…) | all of the above |
