import { createRoot } from "react-dom/client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { HomePage, VendorList, VendorPage, SearchPage, VENDOR_LIST } from "../src";
const css = `
html, body { margin: 0; height: 100%; background: #000; overscroll-behavior: none; }   /* dark default; HomePage switches it */
/* the page covers the WHOLE screen, safe areas included (100dvh stops short of the
   bottom inset in iOS home-screen apps → a gray strip showed under the navigation) */
#root { position: fixed; inset: 0; margin: 0; }
/* wider than the 720px column: neutral surround */
@media (min-width: 721px) { html, body { background: #f2f2f2; } }

/* pages: home stays mounted (keeps its scroll); the supermarket list is pushed over it.
   RTL push — the new page comes in from the LEFT, the home page eases a little to the right. */
/* each page keeps its own GPU layer, so a slide only moves pictures already drawn
   (without it the page was repainted in the slide's first frame) */
.app-page { position: absolute; inset: 0; isolation: isolate; will-change: transform; }
.app-page--home { transition: transform 420ms cubic-bezier(0.32, 0.72, 0, 1); }
.app[data-page="vendors"] .app-page--home { transform: translate3d(24%, 0, 0); }
.app-page--vendors {
  z-index: 10;
  transform: translate3d(-100%, 0, 0);
  transition: transform 420ms cubic-bezier(0.32, 0.72, 0, 1);
  box-shadow: 0 0 32px rgba(0, 0, 0, 0.25);
}
.app[data-page="vendors"] .app-page--vendors,
.app[data-page="vendor"] .app-page--vendors { transform: none; }
.app[data-page="vendor"] .app-page--home { transform: translate3d(24%, 0, 0); }
.app[data-page="vendor"] .app-page--vendors { transform: translate3d(24%, 0, 0); }
.app-page--vendor {
  z-index: 20;
  transform: translate3d(-100%, 0, 0);
  transition: transform 420ms cubic-bezier(0.32, 0.72, 0, 1);
  box-shadow: 0 0 32px rgba(0, 0, 0, 0.25);
}
.app[data-page="vendor"] .app-page--vendor { transform: none; }
/* search: pushed over home the same way as the supermarket list */
.app-page--search {
  z-index: 10;
  transform: translate3d(-100%, 0, 0);
  transition: transform 420ms cubic-bezier(0.32, 0.72, 0, 1);
  box-shadow: 0 0 32px rgba(0, 0, 0, 0.25);
}
.app[data-page="search"] .app-page--search { transform: none; }
.app[data-page="search"] .app-page--home { transform: translate3d(24%, 0, 0); }
/* the page pushed back dims: a black veil at 30% (same pixels as brightness(0.7)), but an
   opacity change is composited, while filter re-rendered the whole page on every frame.
   The veil also takes the taps (pointer-events on the page itself is inherited, so
   switching it restyled every element of the page in the slide's first frame) */
.app-page::after {
  content: ""; position: absolute; inset: 0; z-index: 2147483647;
  background: #000; opacity: 0; pointer-events: none;
  transition: opacity 420ms ease;
}
.app[data-page="vendors"] .app-page--home::after,
.app[data-page="search"] .app-page--home::after,
.app[data-page="vendor"] .app-page--home::after,
.app[data-page="vendor"] .app-page--vendors::after { opacity: 0.3; pointer-events: auto; }
/* a page parked out of sight (inert once its slide is over) stops its looping animations */
.app-page[inert] *, .app-page[inert] *::before, .app-page[inert] *::after { animation-play-state: paused !important; }
@media (prefers-reduced-motion: reduce) { .app-page, .app-page::after { transition: none; } }
`;
const root = document.getElementById("root");

/* tiny hash router:
   #supermarkets            → supermarket list (over home)
   #supermarkets/<vendorId> → that store's page (over the list)
   #search                  → search page (over home)
   back buttons pop the entry they pushed (same as the phone's back gesture);
   opened straight from a link they go one level up instead */
const parse = (h) => {
  if (h === "#search") return { page: "search" };
  const m = /^#supermarkets(?:\/([\w-]+))?$/.exec(h || "");
  if (!m) return { page: "home" };
  return m[1] ? { page: "vendor", vendorId: m[1] } : { page: "vendors" };
};
function App() {
  const [route, setRoute] = useState(() => parse(location.hash));
  const [listMounted, setListMounted] = useState(route.page !== "home");
  const [vendorId, setVendorId] = useState(route.vendorId || null);    // keeps the page while it slides out
  const [searchMounted, setSearchMounted] = useState(route.page === "search");
  const [searchOpen, setSearchOpen] = useState(0);                      // +1 per opening: a fresh search page
  // depth = in-app pushes still on the history stack; kept in sync on every hash change, so
  // the phone's back gesture and the on-screen back buttons always agree
  const LEVEL = { home: 0, vendors: 1, search: 1, vendor: 2 };
  const depth = useRef(0);
  const level = useRef(LEVEL[route.page]);
  useEffect(() => {
    const on = () => {
      const r = parse(location.hash), l = LEVEL[r.page];
      if (l < level.current) depth.current = Math.max(0, depth.current - (level.current - l));
      level.current = l;
      setRoute(r);
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  useEffect(() => {
    if (route.page === "search") setSearchMounted(true);
    else if (route.page !== "home") setListMounted(true);
    if (route.vendorId) setVendorId(route.vendorId);
  }, [route]);
  // the list is built while the home page sits idle, so the first open only slides —
  // mounting it at tap time blocked the first frames and the slide jumped a third of the way
  // (the search page the same way, right after it)
  useEffect(() => {
    if (listMounted && searchMounted) return;
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 700));
    const cancel = window.cancelIdleCallback || clearTimeout;
    const id = idle(() => (listMounted ? setSearchMounted(true) : setListMounted(true)), { timeout: 2000 });
    return () => cancel(id);
  }, [listMounted, searchMounted]);
  // the page the app has settled on: inert (and the animation pause) follow it, not the route,
  // so restyling a whole page happens at rest, never in the first frame of a slide
  const [rest, setRest] = useState(route.page);
  useEffect(() => { const t = setTimeout(() => setRest(route.page), 460); return () => clearTimeout(t); }, [route.page]);
  const go = (hash) => { depth.current += 1; location.hash = hash; };
  const up = (hash) => {
    if (depth.current > 0) history.back();                    // pops the entry a tap pushed
    else {                                                    // opened from a link: one level up
      history.replaceState(null, "", location.pathname + location.search + hash);
      const r = parse(hash); level.current = LEVEL[r.page]; setRoute(r);
    }
  };
  const openVendors = useCallback((item) => { if (item?.id === "local-supers") { setListMounted(true); go("#supermarkets"); } }, []);
  const openVendor = useCallback((v) => { if (v?.id) { setVendorId(v.id); go(`#supermarkets/${v.id}`); } }, []);   // page built before it slides
  // the search page opens unfocused (no caret, keyboard down); the field takes focus on tap
  const openSearch = useCallback(() => {
    setSearchMounted(true); setSearchOpen((n) => n + 1);
    go("#search");
  }, []);
  const backToHome = useCallback(() => up(""), []);
  const backToList = useCallback(() => up("#supermarkets"), []);
  const vendor = VENDOR_LIST.find((v) => v.id === vendorId) || VENDOR_LIST[0];
  const page = route.page;
  // the pages are built once and kept: a navigation only flips data-page / inert, it does not
  // re-render home or the list (that re-render blocked the first ~70ms of every slide on a phone)
  const homeEl = useMemo(() => <HomePage onCategorySelect={openVendors} onSearchClick={openSearch} />, [openVendors, openSearch]);
  const searchEl = useMemo(() => searchMounted && <SearchPage onBack={backToHome} openKey={searchOpen} />, [searchMounted, backToHome, searchOpen]);
  const listEl = useMemo(() => listMounted && <VendorList onBack={backToHome} onSelect={openVendor} />, [listMounted, backToHome, openVendor]);
  const vendorEl = useMemo(() => vendorId && <VendorPage vendor={vendor} onBack={backToList} />, [vendorId, vendor, backToList]);
  return (
    <div className="app" data-page={page}>
      <div className="app-page app-page--home" aria-hidden={page !== "home" || undefined} inert={rest !== "home"}>
        {homeEl}
      </div>
      <div className="app-page app-page--vendors" aria-hidden={page !== "vendors" || undefined} inert={rest !== "vendors"}>
        {listEl}
      </div>
      <div className="app-page app-page--search" aria-hidden={page !== "search" || undefined} inert={rest !== "search"}>
        {searchEl}
      </div>
      <div className="app-page app-page--vendor" aria-hidden={page !== "vendor" || undefined} inert={rest !== "vendor"}>
        {vendorEl}
      </div>
    </div>
  );
}

createRoot(root).render(
  <>
    <style>{css}</style>
    <App />
  </>
);
