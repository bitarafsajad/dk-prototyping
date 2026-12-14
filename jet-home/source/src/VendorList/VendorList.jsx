import { useEffect, useRef, useState } from "react";
import { VendorCard } from "../Vendor";
import gandom from "./assets/gandom.webp";
import yaranDaryan from "./assets/yaran-daryan.webp";
import digikala from "./assets/digikala.webp";
import proteinArg from "./assets/protein-arg.webp";
import orange from "./assets/random-orange.webp";
import hyperplus from "./assets/hyperplus.webp";
import lido from "./assets/lido.webp";
import "./VendorList.css";

const fa = (v) => String(v).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

const SEARCH =
  "M21.4887 20.2901L18.7587 17.5701C20.2187 15.8701 21.0487 13.6801 21.0487 11.4201C21.0487 6.22006 16.8187 2.00006 11.6287 2.00006C6.43874 2.00006 2.20874 6.22006 2.20874 11.4201C2.20874 16.6201 6.42874 20.8401 11.6287 20.8401C13.6887 20.8401 15.6687 20.1701 17.2987 18.9401L20.0787 21.7101C20.2787 21.9001 20.5287 22.0001 20.7887 22.0001C21.0487 22.0001 21.2987 21.9001 21.4987 21.7101C21.8887 21.3201 21.8887 20.6901 21.4987 20.3001L21.4887 20.2901ZM16.6787 16.8501C15.2987 18.1301 13.5087 18.8301 11.6387 18.8301C7.54874 18.8301 4.21874 15.5001 4.21874 11.4101C4.21874 7.32006 7.54874 3.99006 11.6387 3.99006C15.7287 3.99006 19.0587 7.32006 19.0587 11.4101C19.0587 13.4601 18.1987 15.4401 16.6887 16.8401L16.6787 16.8501ZM16.5087 10.3501C16.4287 10.3701 16.3587 10.3901 16.2787 10.3901C15.9587 10.3901 15.6687 10.1901 15.5687 9.87006C15.1987 8.71006 14.2787 7.81006 13.1087 7.46006C12.7087 7.34006 12.4887 6.92006 12.6087 6.52006C12.7287 6.12006 13.1487 5.90006 13.5487 6.02006C15.1787 6.52006 16.4687 7.78006 16.9987 9.41006C17.1287 9.80006 16.9087 10.2301 16.5187 10.3501H16.5087Z";
const MIC =
  "M7.47 10.92V6.3C7.47 3.92 9.42 2 11.82 2H12.17C14.16 2 15.85 3.32 16.36 5.13C16.43 5.38 16.24 5.62 15.98 5.62H14.85C14.51 5.62 14.23 5.89 14.23 6.23C14.23 6.57 14.51 6.84 14.85 6.84H15.89C16.24 6.84 16.52 7.12 16.52 7.46C16.52 7.8 16.24 8.08 15.89 8.08H14.85C14.51 8.08 14.23 8.35 14.23 8.69C14.23 9.03 14.51 9.3 14.85 9.3H15.89C16.24 9.3 16.52 9.58 16.52 9.92C16.52 10.26 16.24 10.54 15.89 10.54H14.85C14.51 10.54 14.23 10.81 14.23 11.15C14.23 11.49 14.51 11.76 14.85 11.76H15.93C16.2 11.76 16.39 12.02 16.3 12.26C15.73 13.97 14.09 15.2 12.17 15.2H11.82C9.42 15.2 7.47 13.28 7.47 10.9V10.92ZM19.53 9.83C19 9.83 18.56 10.26 18.56 10.79C18.56 14.36 15.62 17.27 12 17.27C8.38 17.27 5.44 14.36 5.44 10.78C5.44 10.25 5.01 9.82 4.47 9.82C3.93 9.82 3.5 10.25 3.5 10.78C3.5 15.08 6.8 18.64 11.03 19.11V21.04C11.03 21.57 11.46 22 12 22C12.54 22 12.97 21.57 12.97 21.04V19.11C17.2 18.63 20.5 15.08 20.5 10.78C20.5 10.25 20.07 9.82 19.53 9.82V9.83Z";
/* arrow-right (Figma 2444:2300) — "back" in RTL */
const ARROW =
  "M14.16 18.735L20.21 12.705C20.39 12.525 20.5 12.275 20.5 11.995C20.5 11.715 20.39 11.465 20.21 11.285L14.16 5.265C13.77 4.875 13.14 4.875 12.75 5.265C12.36 5.655 12.36 6.295 12.75 6.675L17.08 10.995H4.5C3.95 10.995 3.5 11.445 3.5 11.995C3.5 12.545 3.95 12.995 4.5 12.995H17.08L12.75 17.315C12.55 17.515 12.46 17.765 12.46 18.025C12.46 18.285 12.56 18.535 12.75 18.735C13.14 19.125 13.77 19.125 14.17 18.735H14.16Z";
/* chevron-down-compact (Figma 4070:14895), 20 × 20 */
const CHEVRON_DOWN =
  "M6.07751 9.75583C5.75208 9.43039 5.75208 8.90288 6.07751 8.57744C6.40295 8.252 6.93046 8.252 7.2559 8.57744L10 11.3216L12.7442 8.57744C13.0696 8.252 13.5971 8.252 13.9226 8.57744C14.248 8.90288 14.248 9.43039 13.9226 9.75583L10.5892 13.0892C10.2638 13.4146 9.73628 13.4146 9.41085 13.0892L6.07751 9.75583Z";

export const VENDOR_CHIPS = [
  { id: "all", title: "همه" },
  { id: "supermarket", title: "سوپرمارکت" },
  { id: "super-digikala", title: "سوپر دیجی‌کالا" },
  { id: "chain", title: "زنجیره‌ای" },
];

/* Local supermarkets: "name | area" — the area is the store's location (shown under the name
   on the store page). Stores with their own logo use it (Gandom, all Yaran Daryan stores);
   the others take the spare logos in turn. */
const STORES = [
  "فروشگاه گندم تهران ونک | خدامی",
  "یاران دریان میدان ونک | برزیل شرقی",
  "سوپرمارکت پامیر | ملاصدرا",
  "سوپر مارکت نیلوفر | ظفر",
  "فروشگاه زیتون | یوسف آباد",
  "هایپر یاران دریان بهرو | توانیر",
  "فروشگاه های مارت | جهان آرا",
  "هایپر پرشین | اسدآبادی",
  "سوپر باستان | ونک",
  "فروشگاه ولیعصر | ولیعصر",
  "یاران دریان خدامی نظرلو | خدامی",
  "یاران دریان ملاصدرا | ونک",
  "یاران دریان تک آذربایجان | توانیر شمالی",
  "آدلی مارکت | ونک",
  "فروشگاه باران یوسف آباد | اسدآبادی",
  "یاران دریان سحر | زرگنده",
];
const SPARE_LOGOS = [digikala, proteinArg, orange, hyperplus, lido];
let spare = 0;

/* store info, picked at random per store — seeded, so a store keeps the same numbers on every
   visit and its card and page always agree */
const ETAS = ["۵۵", "۴۵", "۶۰"];                                         // minutes
const FEES = ["رایگان", "۵۵٬۰۰۰", "۴۲٬۰۰۰", "۲۵٬۰۰۰", "۴۶٬۰۰۰"];          // toman
const RATES = [4.6, 4.8, 4.3, 4.2];
const REVIEWS = ["۲۵۸", "۱۰۰۰+", "۲۵۰۰+", "۸۶۶", "۱۱۶"];
let seed = 20261214;                                           // mulberry32 — even spread, fixed order
const rnd = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const pick = (a) => a[Math.floor(rnd() * a.length)];
/* tags use their own seeded stream (so the numbers above stay as they were):
   «زنجیره‌ای» only for the Digikala and Yaran Daryan stores; 0–3 coupons, mostly some (no tag at 0,
   and the store page shows that many offers); third badge «تخفیف ویژه» or «کالابرگ» */
let tseed = 1409;                                  // → 14 stores with 1–3 coupons, 2 without
const trnd = () => {
  tseed = (tseed + 0x6d2b79f5) | 0;
  let t = Math.imul(tseed ^ (tseed >>> 15), 1 | tseed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const tpick = (a) => a[Math.floor(trnd() * a.length)];
const FA = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
export const VENDOR_LIST = STORES.map((line, i) => {
  let [store, area = ""] = line.split("|").map((t) => t.trim());
  const logo = /گندم/.test(store) ? gandom
    : /یاران\s*دریان/.test(store) ? yaranDaryan
    : SPARE_LOGOS[spare++ % SPARE_LOGOS.length];
  if (logo === digikala) store = "سوپرمارکت دیجی‌کالا";     // the Digikala logo always means Digikala's own supermarket
  const chain = logo === digikala || logo === yaranDaryan;
  const coupons = tpick([1, 2, 3, 1, 2, 3, 0]);      // mostly 1–3; about one store in seven has none
  return {
    id: `vendor-${i + 1}`,
    name: `${store} | ${area}`,          // card title, as in Figma («name | area»)
    store,                              // store page: title
    area,                               // store page: location under the title
    logo,
    rate: pick(RATES),
    reviews: pick(REVIEWS),
    eta: `${pick(ETAS)} دقیقه`,
    fee: pick(FEES),                    // "رایگان" or a toman amount (card: «ارسال …ت»)
    coupons,                            // 0–3 offers on the store page
    tags: [
      chain && "زنجیره‌ای",
      coupons > 0 && `${FA(coupons)} کوپن`,
      tpick(["تخفیف ویژه", "کالابرگ"]),
    ].filter(Boolean),
  };
});

/**
 * VendorList — supermarket list page (Figma Vendor-Page 4068:14344).
 * Black page; white content sheet (32px top corners) under the status bar.
 *  TopNavigation  sticky: SearchField (flex, 52, fixed «جستجوی فروشگاه») + back button (52 circle, arrow-right)
 *  ChipGroup      همه · سوپرمارکت · سوپر دیجی‌کالا · زنجیره‌ای (h44, gap 12, scrolls sideways)
 *  SectionHeading «n فروشگاه» (19/30 Bold) · «مرتب‌سازی» + chevron (13/20)
 *  VendorCard ×n  358 × 96, #F6F4F1, radius 16, 16px apart
 */
export default function VendorList({
  vendors = VENDOR_LIST,
  chips = VENDOR_CHIPS,
  count,
  onBack,
  onSearchClick,
  onVoiceClick,
  onSortClick,
  onSelect,
  placeholder = "جستجوی فروشگاه",
  className = "",
}) {
  const [chip, setChip] = useState(chips[0]?.id);
  // like the home page: a 1px line under the header once the content scrolls beneath it.
  // Driven by an IntersectionObserver on a 1px marker at the very top of the content (not by
  // throttled scroll events): it is exact at the top after momentum/bounce on iOS, and after
  // coming back from another page.
  const [scrolled, setScrolled] = useState(false);
  const scrollerRef = useRef(null);
  const markRef = useRef(null);
  useEffect(() => {
    const root = scrollerRef.current, mark = markRef.current;
    if (!root || !mark || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting), { root, threshold: 0 });
    io.observe(mark);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`vlist ${className}`.trim()}>
      <div className="vlist__sheet">
        <div className="vlist__scroller" ref={scrollerRef}>
          <i className="vlist__mark" ref={markRef} aria-hidden="true" />
          {/* TopNavigation — headerFrame 8 · 16 · 12 */}
          <header className={`vlist__top${scrolled ? " is-scrolled" : ""}`}>
            <button type="button" className="vlist__back" onClick={onBack} aria-label="بازگشت">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ARROW} fill="#000" /></svg>
            </button>
            <div className="vlist__field">
              <button type="button" className="vlist__fieldHit" onClick={onSearchClick} aria-label="جستجو" />
              <span className="vlist__fieldIcon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d={SEARCH} fill="currentColor" /></svg>
              </span>
              <span className="vlist__placeholder" aria-hidden="true">{placeholder}</span>
              <button type="button" className="vlist__mic" onClick={onVoiceClick} aria-label="جستجوی صوتی">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={MIC} fill="#999999" /></svg>
              </button>
            </div>
          </header>

          {/* ChipGroup */}
          <div className="vlist__chips" role="tablist" aria-label="نوع فروشگاه">
            {chips.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={chip === c.id}
                className={`vlist__chip${chip === c.id ? " is-selected" : ""}`}
                onClick={() => setChip(c.id)}
              >
                {c.title}
              </button>
            ))}
          </div>

          {/* SectionHeading */}
          <div className="vlist__heading">
            <h1 className="vlist__title">{fa(count ?? vendors.length)} فروشگاه</h1>
            <button type="button" className="vlist__sort" onClick={onSortClick}>
              <span>مرتب‌سازی</span>
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d={CHEVRON_DOWN} fill="#000" /></svg>
            </button>
          </div>

          {/* VendorCards */}
          <div className="vlist__cards">
            {vendors.map((v) => <VendorCard key={v.id} vendor={v} onSelect={onSelect} className="vcard--list" />)}
          </div>
        </div>
      </div>
    </div>
  );
}
