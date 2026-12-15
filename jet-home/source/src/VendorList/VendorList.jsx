import { useState } from "react";
import { VendorCard } from "../Vendor";
import PageSheet from "../PageSheet";
import SearchField from "../SearchField";
import ChipGroup from "../ChipGroup";
import ListHeading from "../ListHeading";
import gandom from "./assets/gandom.webp";
import yaranDaryan from "./assets/yaran-daryan.webp";
import digikala from "./assets/digikala.webp";
import proteinArg from "./assets/protein-arg.webp";
import orange from "./assets/random-orange.webp";
import hyperplus from "./assets/hyperplus.webp";
import lido from "./assets/lido.webp";
import "./VendorList.css";

const fa = (v) => String(v).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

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
 * On a PageSheet (black page, white sheet with 32px top corners, sticky TopNavigation):
 *  TopNavigation  CircleButton (outline, back) + SearchField (no shadow, «جستجوی فروشگاه»)
 *  ChipGroup      همه · سوپرمارکت · سوپر دیجی‌کالا · زنجیره‌ای
 *  ListHeading    «n فروشگاه» · «مرتب‌سازی»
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
  return (
    <PageSheet
      className={`vlist ${className}`.trim()}
      onBack={onBack}
      bar={<SearchField placeholder={placeholder} shadow={false} onClick={onSearchClick} onVoiceClick={onVoiceClick} />}
    >
      <ChipGroup items={chips} value={chip} onChange={setChip} label="نوع فروشگاه" />

      <ListHeading as="h1" title={`${fa(count ?? vendors.length)} فروشگاه`} actionLabel="مرتب‌سازی" onAction={onSortClick} />

      {/* VendorCards */}
      <div className="vlist__cards">
        {vendors.map((v) => <VendorCard key={v.id} vendor={v} onSelect={onSelect} className="vcard--list" />)}
      </div>
    </PageSheet>
  );
}
