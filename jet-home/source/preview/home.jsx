import { createRoot } from "react-dom/client";
import { useCallback, useEffect, useRef, useState } from "react";
import { HomePage, VendorList, VendorPage, VENDOR_LIST } from "../src";
const css = `
html, body { margin: 0; height: 100%; background: #000; overscroll-behavior: none; }   /* dark default; HomePage switches it */
/* the page covers the WHOLE screen, safe areas included (100dvh stops short of the
   bottom inset in iOS home-screen apps → a gray strip showed under the navigation) */
#root { position: fixed; inset: 0; margin: 0; }
/* wider than the 720px column: neutral surround */
@media (min-width: 721px) { html, body { background: #f2f2f2; } }

/* pages: home stays mounted (keeps its scroll); the supermarket list is pushed over it.
   RTL push — the new page comes in from the LEFT, the home page eases a little to the right. */
.app-page { position: absolute; inset: 0; }
.app-page--home { transition: transform 420ms cubic-bezier(0.32, 0.72, 0, 1), filter 420ms ease; }
.app[data-page="vendors"] .app-page--home { transform: translate3d(24%, 0, 0); filter: brightness(0.7); pointer-events: none; }
.app-page--vendors {
  z-index: 10;
  transform: translate3d(-100%, 0, 0);
  transition: transform 420ms cubic-bezier(0.32, 0.72, 0, 1);
  box-shadow: 0 0 32px rgba(0, 0, 0, 0.25);
}
.app[data-page="vendors"] .app-page--vendors,
.app[data-page="vendor"] .app-page--vendors { transform: none; }
.app[data-page="vendor"] .app-page--home { transform: translate3d(24%, 0, 0); filter: brightness(0.7); pointer-events: none; }
.app[data-page="vendor"] .app-page--vendors { transform: translate3d(24%, 0, 0); filter: brightness(0.7); pointer-events: none; }
.app-page--vendors { transition: transform 420ms cubic-bezier(0.32, 0.72, 0, 1), filter 420ms ease; }
.app-page--vendor {
  z-index: 20;
  transform: translate3d(-100%, 0, 0);
  transition: transform 420ms cubic-bezier(0.32, 0.72, 0, 1);
  box-shadow: 0 0 32px rgba(0, 0, 0, 0.25);
}
.app[data-page="vendor"] .app-page--vendor { transform: none; }
@media (prefers-reduced-motion: reduce) { .app-page--home, .app-page--vendors, .app-page--vendor { transition: none; } }
`;
const root = document.getElementById("root");

/* tiny hash router:
   #supermarkets            → supermarket list (over home)
   #supermarkets/<vendorId> → that store's page (over the list)
   back buttons pop the entry they pushed (same as the phone's back gesture);
   opened straight from a link they go one level up instead */
const parse = (h) => {
  const m = /^#supermarkets(?:\/([\w-]+))?$/.exec(h || "");
  if (!m) return { page: "home" };
  return m[1] ? { page: "vendor", vendorId: m[1] } : { page: "vendors" };
};
function App() {
  const [route, setRoute] = useState(() => parse(location.hash));
  const [listMounted, setListMounted] = useState(route.page !== "home");
  const [vendorId, setVendorId] = useState(route.vendorId || null);    // keeps the page while it slides out
  // depth = in-app pushes still on the history stack; kept in sync on every hash change, so
  // the phone's back gesture and the on-screen back buttons always agree
  const LEVEL = { home: 0, vendors: 1, vendor: 2 };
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
    if (route.page !== "home") setListMounted(true);
    if (route.vendorId) setVendorId(route.vendorId);
  }, [route]);
  const go = (hash) => { depth.current += 1; location.hash = hash; };
  const up = (hash) => {
    if (depth.current > 0) history.back();                    // pops the entry a tap pushed
    else {                                                    // opened from a link: one level up
      history.replaceState(null, "", location.pathname + location.search + hash);
      const r = parse(hash); level.current = LEVEL[r.page]; setRoute(r);
    }
  };
  const openVendors = useCallback((item) => { if (item?.id === "local-supers") go("#supermarkets"); }, []);
  const openVendor = useCallback((v) => { if (v?.id) go(`#supermarkets/${v.id}`); }, []);
  const backToHome = useCallback(() => up(""), []);
  const backToList = useCallback(() => up("#supermarkets"), []);
  const vendor = VENDOR_LIST.find((v) => v.id === vendorId) || VENDOR_LIST[0];
  const page = route.page;
  return (
    <div className="app" data-page={page}>
      <div className="app-page app-page--home" aria-hidden={page !== "home" || undefined}>
        <HomePage onCategorySelect={openVendors} />
      </div>
      <div className="app-page app-page--vendors" aria-hidden={page !== "vendors" || undefined} inert={page !== "vendors" ? "" : undefined}>
        {listMounted && <VendorList onBack={backToHome} onSelect={openVendor} />}
      </div>
      <div className="app-page app-page--vendor" aria-hidden={page !== "vendor" || undefined} inert={page !== "vendor" ? "" : undefined}>
        {vendorId && <VendorPage vendor={vendor} onBack={backToList} />}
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
