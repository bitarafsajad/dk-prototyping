import { createRoot } from "react-dom/client";
import { HomePage } from "../src";
const css = `
html, body { margin: 0; height: 100%; background: #000; overscroll-behavior: none; }   /* dark default; HomePage switches it */
/* the page covers the WHOLE screen, safe areas included (100dvh stops short of the
   bottom inset in iOS home-screen apps → a gray strip showed under the navigation) */
#root { position: fixed; inset: 0; margin: 0; }
/* wider than the 720px column: neutral surround */
@media (min-width: 721px) { html, body { background: #f2f2f2; } }
/* phones: a fixed white strip from the BottomNavigation down past the screen edge, behind
   the page — what Safari's translucent bottom toolbar shows is white, not the black page */
@media (hover: none) and (pointer: coarse) {
  body::after {
    content: ""; position: fixed; left: 0; right: 0; bottom: -200px;
    height: calc(200px + 85px + env(safe-area-inset-bottom, 0px));
    background: #fff; z-index: -1; pointer-events: none;
  }
}
`;
const root = document.getElementById("root");

createRoot(root).render(
  <>
    <style>{css}</style>
    <HomePage />
  </>
);
