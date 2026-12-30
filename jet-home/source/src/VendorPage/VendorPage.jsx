import { useEffect, useMemo, useRef, useState } from "react";
import Carousel, { SECTIONS } from "../Carousel";
import { ProductModalHost } from "../ProductModal";
import VendorHero from "../VendorHero";
import VendorHeader from "../VendorHeader";
import VendorInfo from "../VendorInfo";
import SearchField from "../SearchField";
import Grabber from "../Grabber";
import { VENDOR_DATA, VENDOR_INFO, VENDOR_COUPONS, VENDOR_SEARCH } from "./vendorData";
import "./VendorPage.css";

/* the sheet starts 16px under the info card and docks at the top after that much scroll:
   276px with the offers row, 212px without it (the card is 64px shorter) */
const DOCK_WITH_OFFERS = 276;
const DOCK_NO_OFFERS = 212;

/**
 * VendorPage — store page (the standalone vendor page, ported onto this project's components).
 *  back layer   cover (gradient from the logo + 32 % overlay), logo + name + address, info card
 *               (rating · delivery time · free delivery) with auto-sliding offers 1/3 → 3/3
 *  front layer  header: glass back button; once the sheet docks, a white bar drops in, the
 *               name/address rise in and a search pill appears
 *  sheet        grabber + search (rotating placeholder), then the home page's Carousels:
 *               previous purchases · amazing (+ this store's deals and visual) · nuts · the rest
 *  scroll       magnetic: rests at 0 or docks at 276px; beyond that it scrolls freely
 * Tap the logo to try another one (the cover is rebuilt from it).
 */
export default function VendorPage({ vendor = {}, address, onBack, className = "" }) {
  // «name | area»: the name is the title, the area (location) goes under it
  const [n0, a0] = (vendor.name || "").split("|").map((t) => t.trim());
  const name = vendor.store || n0 || "سوپرمارکت";
  address = address ?? vendor.area ?? a0 ?? "";
  const screenRef = useRef(null);
  const scrollerRef = useRef(null);
  const [docked, setDocked] = useState(false);
  const [logo, setLogo] = useState(vendor.logo);
  const [uploaded, setUploaded] = useState(false);
  const offers = vendor.offers ? VENDOR_COUPONS.filter((c) => vendor.offers.includes(c.id)) : VENDOR_COUPONS;
  const nOffers = Math.max(0, Math.min(offers.length, vendor.coupons ?? offers.length));
  const dock = nOffers > 0 ? DOCK_WITH_OFFERS : DOCK_NO_OFFERS;
  const dockRef = useRef(dock);
  dockRef.current = dock;

  // the store changed (another card tapped) → its logo, cover, and back to the top
  useEffect(() => {
    setLogo(vendor.logo); setUploaded(false);
    scrollerRef.current?.scrollTo({ top: 0 });
  }, [vendor.id, vendor.logo]);

  // only "has the sheet reached the top?" — every motion is CSS
  useEffect(() => {
    const sc = scrollerRef.current;
    if (!sc) return;
    let on = null;
    const upd = () => { const d = sc.scrollTop >= dockRef.current - 2; if (d !== on) { on = d; setDocked(d); } };
    sc.addEventListener("scroll", upd, { passive: true });
    upd();
    return () => sc.removeEventListener("scroll", upd);
  }, []);

  const onLogoFile = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !file.type.startsWith("image/")) return;
    setLogo(URL.createObjectURL(file)); setUploaded(true);
  };

  // sections: the home page's carousels, with this store's rows in front — or the store's own rows
  // (vendor.sections, e.g. the fruit store: { key, title, products } and one { amazing: true } row
  // that wears the amazing-offers look, without its artwork)
  const sections = useMemo(() => {
    const D = VENDOR_DATA;
    const A = SECTIONS.find((s) => s.id === "amazing");
    if (vendor.sections) {
      return vendor.sections.map(({ amazing, ...s }) =>
        amazing && A ? { ...A, visual: null, ...s } : s);
    }
    const rest = SECTIONS.filter((s) => s.id !== "amazing");
    return [
      D.prev.length && { key: "prev", title: D.prevTitle, products: D.prev },
      A && { ...A, key: "amazing", products: [...D.amazing, ...A.products], visual: D.visual ? { src: D.visual, alt: "" } : A.visual },
      D.nuts.length && { key: "nuts", title: D.nutsTitle, products: D.nuts },
      ...rest.map((s) => ({ ...s, key: s.id })),
    ].filter(Boolean);
  }, [vendor.sections]);

  // offers: as many as the store card says (0–3; default 3), from the store's own list if it has one
  const slides = offers.slice(0, nOffers);

  return (
    <div className={`vpage ${className}`.trim()}>
      <i className="vp-tint" aria-hidden="true" />
      <ProductModalHost containerRef={screenRef}>
        <div ref={screenRef} className={`vp-screen${docked ? " docked" : ""}`} style={{ "--dock": `${dock}px` }}>
          {/* ---------- back layer: cover, store, info card ---------- */}
          <div className="vp-back">
            <VendorHero name={name} address={address} logo={logo} uploaded={uploaded} inputId="vp-logo-file" onLogoFile={onLogoFile} />
            <section className="vp-info" aria-label="اطلاعات فروشگاه">
              <VendorInfo
                rate={vendor.rate ?? VENDOR_INFO.rate}
                reviews={vendor.reviews ?? VENDOR_INFO.reviews.replace(/ نظر$/, "")}
                eta={vendor.eta ?? VENDOR_INFO.eta}
                fee={vendor.fee ?? VENDOR_INFO.fee}
                plus={vendor.plus}
                coupons={slides}
              />
            </section>
          </div>

          {/* ---------- front layer: header ---------- */}
          <div className="vp-front">
            <VendorHeader name={name} address={address} docked={docked} onBack={onBack} />
          </div>

          {/* ---------- the scrolling layer: the sheet rises over the cover ---------- */}
          <div className="vp-scroller" ref={scrollerRef}>
            <div className="vp-pg">
              <i className="vp-snap vp-snap-rest" aria-hidden="true" />
              <i className="vp-snap vp-snap-docked" aria-hidden="true" />
              <label className="vp-logo-hit" htmlFor="vp-logo-file" title="تغییر لوگو" />
              <main className="vp-sheet">
                <div className="vp-searchbar">
                  <Grabber />
                  <SearchField suggestions={vendor.search || VENDOR_SEARCH} inputId="vp-q" inputLabel="جستجو در این فروشگاه" />
                </div>
                <div className="vp-sections">
                  {sections.map(({ key, id, ...s }) => <Carousel key={key} {...s} />)}
                </div>
              </main>
            </div>
          </div>
        </div>
      </ProductModalHost>
    </div>
  );
}
