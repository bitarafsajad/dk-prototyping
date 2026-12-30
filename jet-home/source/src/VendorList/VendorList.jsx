import { Fragment, useEffect, useRef, useState } from "react";
import { VendorCard, VendorRow } from "../Vendor";
import Carousel from "../Carousel";
import { ProductModalHost } from "../ProductModal";
import PageSheet from "../PageSheet";
import { SearchHeader } from "../TopNavigation";
import NarrowBanner from "../NarrowBanner";
import Banner from "../Banner";
import ChipGroup from "../ChipGroup";
import ListHeading from "../ListHeading";
import { FRUIT_STORE } from "./fruitStore";
import { useDeliveryAddress } from "../AddressFlow/deliveryAddress";
import { useAddressAsk } from "../AddressFlow/useAddressAsk";
import AddressCard from "../AddressFlow/AddressCard";
import gandom from "./assets/gandom.webp";
import yaranDaryan from "./assets/yaran-daryan.webp";
import digikala from "./assets/digikala.webp";
import proteinArg from "./assets/protein-arg.webp";
import orange from "./assets/random-orange.webp";
import hyperplus from "./assets/hyperplus.webp";
import lido from "./assets/lido.webp";
import topBanner from "./assets/top-banner.webp";
import bakeryBanner from "./assets/bakery-banner.webp";
import bakeryJordan from "./assets/bakery-jordan.webp";
import bakeryAtisaz from "./assets/bakery-atisaz.webp";
import bakeryFantasy from "./assets/bakery-fantasy.webp";
import chipLineSuper from "./assets/chips/line-super.webp";
import chipDigiSuper from "./assets/chips/digi-super.webp";
import chipChain from "./assets/chips/chain.webp";
import chipSangak from "./assets/chips/sangak.webp";
import chipBarbari from "./assets/chips/barbari.webp";
import chipBaget from "./assets/chips/baget.webp";
import sangakKonjed from "./assets/sangak-konjed.webp";
import sangakZireh from "./assets/sangak-zireh.webp";
import sangakSabzi from "./assets/sangak-sabzi.webp";
import "./VendorList.css";

const fa = (v) => String(v).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

/* filter chips, 48 tall, each with its 32×32 picture (Figma Vendor-Page 4100:2566 / 4100:2472);
   box / scale / flip follow each picture's crop in Figma */
export const VENDOR_CHIPS = [
  { id: "all", title: "همه" },
  { id: "supermarket", title: "سوپرمارکت", image: { src: chipLineSuper, box: 27.294, scale: 1.0667 } },
  { id: "super-digikala", title: "سوپرمارکت دیجی‌کالا", image: { src: chipDigiSuper } },
  { id: "chain", title: "زنجیره‌ای", image: { src: chipChain, flip: true } },
];
export const BAKERY_CHIPS = [
  { id: "all", title: "همه" },
  { id: "sangak", title: "سنگک", image: { src: chipSangak } },
  { id: "barbari", title: "بربری", image: { src: chipBarbari } },
  { id: "fantasy", title: "فانتزی", image: { src: chipBaget } },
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
const SUPERMARKETS = STORES.map((line, i) => {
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

/* the list: the fruit store «سوپر میوه سعید» first (its page lists its own fruit and vegetables), then the supermarkets */
export const VENDOR_LIST = [FRUIT_STORE, ...SUPERMARKETS];
export { FRUIT_STORE };

/* Bakeries (Figma Vendor-Page «Bakery List» 4100:2119): the first three as in Figma, the rest
   more branches of the same bakeries; card info seeded like the supermarkets' */
const BAKERIES = [
  ["سرای پخت جردن (آزاد پز) | بربری", bakeryJordan],
  ["سرای پخت آتی‌ساز | جردن", bakeryAtisaz],
  ["سرای پخت آتی ساز | فانتزی و شیرینی", bakeryFantasy],
  ["سرای پخت جردن (آزاد پز) | سنگک", bakeryJordan],
  ["سرای پخت آتی‌ساز | ونک", bakeryAtisaz],
  ["سرای پخت جردن (آزاد پز) | تافتون", bakeryJordan],
  ["سرای پخت آتی ساز | ملاصدرا", bakeryFantasy],
  ["سرای پخت آتی‌ساز | یوسف آباد", bakeryAtisaz],
];
let bseed = 1403;
const brnd = () => {
  bseed = (bseed + 0x6d2b79f5) | 0;
  let t = Math.imul(bseed ^ (bseed >>> 15), 1 | bseed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const bpick = (a) => a[Math.floor(brnd() * a.length)];
/* the featured store (index 1) keeps Figma's carousel numbers: ارسال ۵۵٬۰۰۰ت */
const FEATURED_FEE = (i, fee) => (i === 1 ? "۵۵٬۰۰۰" : fee);
export const BAKERY_LIST = BAKERIES.map(([line, logo], i) => {
  const [store, area = ""] = line.split("|").map((t) => t.trim());
  const first = i === 0;                         // Figma's card: ۴.۶ · ارسال ۵۵٬۰۰۰ت · ۴۰ دقیقه · زنجیره‌ای · ۵ کوپن · تخفیف ویژه
  const coupons = first ? 5 : bpick([1, 2, 3, 2, 0]);
  return {
    id: `bakery-${i + 1}`,
    name: `${store} | ${area}`,
    store,
    area,
    logo,
    rate: first ? 4.6 : bpick([4.6, 4.8, 4.3, 4.5]),
    reviews: bpick(["۲۵۸", "۱۰۰۰+", "۸۶۶", "۴۱۲"]),
    eta: `${first ? "۴۰" : bpick(["۴۰", "۳۵", "۵۰"])} دقیقه`,
    fee: first ? "۵۵٬۰۰۰" : FEATURED_FEE(i, bpick(["رایگان", "۵۵٬۰۰۰", "۲۵٬۰۰۰", "۳۵٬۰۰۰"])),
    coupons,
    tags: [
      (first || brnd() < 0.5) && "زنجیره‌ای",
      coupons > 0 && `${FA(coupons)} کوپن`,
      first ? "تخفیف ویژه" : bpick(["تخفیف ویژه", "تازه‌پز"]),
    ].filter(Boolean),
  };
});

/* the bakery list's first store as a product carousel (Figma Vendor-Page «Vendor Product Carousel / 01»
   4132:5767): «سرای پخت آتی‌ساز | جردن» (۴.۶ · ۴۰ دقیقه · ارسال ۵۵٬۰۰۰ت) and its sangak */
export const BAKERY_FEATURED = {
  vendor: BAKERY_LIST[1],
  products: [
    { id: "sangak-konjed", title: "نان سنگک پر کنجد بزرگ - یک عدد", image: sangakKonjed, price: 150000, previousPrice: 180000, discountPercent: 16, maxQuantity: 5 },
    { id: "sangak-zireh", title: "نان سنگک زیره متوسط - یک عدد", image: sangakZireh, price: 59000, previousPrice: 77000, discountPercent: 23, maxQuantity: 5 },
    { id: "sangak-sabzi", title: "نان سنگک سبزیجات متوسط - یک عدد", image: sangakSabzi, price: 57000, previousPrice: 77000, discountPercent: 25, maxQuantity: 5 },
  ],
};

/* the two list pages: what differs between them */
export const VENDOR_LISTS = {
  supermarkets: {
    vendors: VENDOR_LIST, chips: VENDOR_CHIPS, topBannerSrc: topBanner, noun: "فروشگاه",
    placeholder: "جستجوی سوپرمارکت", chipsLabel: "نوع فروشگاه",
    topBannerAlt: "از فروشگاه تا خونه، کمتر از یک ساعت — انواع محصولات سوپرمارکتی",
  },
  bakeries: {
    vendors: BAKERY_LIST, chips: BAKERY_CHIPS, featured: BAKERY_FEATURED, topBannerSrc: bakeryBanner, noun: "نانوایی",
    placeholder: "جستجوی نانوایی", chipsLabel: "نوع نان",
    topBannerAlt: "۶۰ هزار تومان تخفیف بیشتر — کد تخفیف YA6B",
  },
};

/* the home header's rule: collapsed past 32px, expanded again under 24px (two states only, so a stopped
   scroll can never leave it half-way) */
function useCollapsed(ref) {
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let on = false, raf = 0;
    const paint = () => {
      raf = 0;
      const y = el.scrollTop, next = on ? y > 24 : y >= 32;
      if (next !== on) { on = next; setCollapsed(next); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
    el.addEventListener("scroll", onScroll, { passive: true });
    paint();
    return () => { el.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [ref]);
  return collapsed;
}

/**
 * VendorList — a list page of stores (Figma Vendor-Page 4114:2653): supermarkets («سوپرهای محل»)
 * or bakeries («نان») — `kind` picks the data, any prop overrides it.
 * On a PageSheet (black page, white sheet with 24px top corners):
 *  TopNavigation  SearchHeader, compact with a back button (`onBack`): back 44×44 at the right,
 *                 SearchField 44 tall beside it (fixed «جستجوی سوپرمارکت» / «جستجوی نانوایی»),
 *                 «تحویل به …» under them → 120. Past 32px of scroll it collapses like home:
 *                 search pill 64×44 at the left, «تحویل به …» between, back at the right → 68,
 *                 1px #E8E8E8 under it. Laid over the scroller (PageSheet overlay): the list never jumps.
 *  topBanner      NarrowBanner, 16px around, 358 × 56 radius 16
 *  ChipGroup      48-tall chips, each with its 32×32 picture
 *  ListHeading    «n فروشگاه» / «n نانوایی» · «مرتب‌سازی»
 *  featured       (bakeries) the first store as a product carousel — VendorRow + its ProductCards
 *                 (Figma 4132:5767), then the home page's Banner carousel, then every store's card
 *  VendorCard ×n  358 × 96, #F6F4F1, radius 16, 16px apart — without `featured`, the home page's
 *                 Banner carousel after the second card
 */
export default function VendorList({
  kind = "supermarkets",
  vendors,
  chips,
  noun,
  count,
  onBack,
  onSearchClick,
  onVoiceClick,
  onLocationClick,
  onSortClick,
  onSelect,
  address,
  topBannerSrc,
  bannerAfter = 2,
  featured,
  onQuantityChange,
  placeholder,
  className = "",
}) {
  const d = VENDOR_LISTS[kind] || VENDOR_LISTS.supermarkets;
  vendors = vendors || d.vendors;
  chips = chips || d.chips;
  featured = featured === undefined ? d.featured : featured;
  const rootRef = useRef(null);
  const scrollerRef = useRef(null);
  /* «تحویل به»: the app's one delivery address (the home's); the line brings up the home's «تحویل به …؟» card here */
  const deliveryAddress = useDeliveryAddress();
  address = address || deliveryAddress;
  const addrAsk = useAddressAsk(rootRef, scrollerRef);
  const onLine = onLocationClick || addrAsk.onLine;
  const [chip, setChip] = useState(chips[0]?.id);
  const collapsed = useCollapsed(scrollerRef);
  return (
    <div ref={rootRef} className="vlist-root" data-ask={addrAsk.ask ? "" : undefined} onPointerDownCapture={addrAsk.onPointerDown}>
    <ProductModalHost containerRef={rootRef}>
    <PageSheet
      className={`vlist vlist--${kind} ${className}`.trim()}
      onBack={onBack}
      scrollerRef={scrollerRef}
      overlay={
        <div className={`vlist__head${collapsed ? " is-collapsed" : ""}`}>
          <span className="vlist__headBg" aria-hidden="true" />
          <SearchHeader
            className="vlist__sh"
            collapsed={collapsed}
            placeholder={placeholder || d.placeholder}
            onBack={onBack}
            {...(address ? { address } : {})}
            onSearchClick={onSearchClick}
            onVoiceClick={onVoiceClick}
            onLocationClick={onLine}
          />
        </div>
      }
    >
      <div className="vlist__spacer" aria-hidden="true" />
      {/* «تحویل به …؟» — in place of the header's «تحویل به» line, 16 under the search field (AddressFlow) */}
      {addrAsk.ask && <AddressCard data={addrAsk.ask} elRef={addrAsk.cardRef} {...addrAsk.card} />}
      <NarrowBanner className="vlist__top" src={topBannerSrc || d.topBannerSrc} alt={d.topBannerAlt} />

      <ChipGroup items={chips} value={chip} onChange={setChip} label={d.chipsLabel} size="large" />

      <ListHeading as="h1" title={`${fa(count ?? vendors.length)} ${noun || d.noun}`} actionLabel="مرتب‌سازی" onAction={onSortClick} />

      {featured && (
        <>
          <Carousel
            className="vlist__featured"
            title={featured.vendor.name}
            heading={<VendorRow vendor={featured.vendor} onSelect={onSelect} />}
            cardWidth={128}
            products={featured.products}
            onQuantityChange={onQuantityChange}
          />
          <Banner className="vlist__banner vlist__banner--featured" />
        </>
      )}

      {/* VendorCards, with the Banner carousel after the second (when no featured store) */}
      <div className="vlist__cards">
        {vendors.map((v, i) => (
          <Fragment key={v.id}>
            <VendorCard vendor={v} onSelect={onSelect} className="vcard--list" />
            {!featured && i === bannerAfter - 1 && <Banner className="vlist__banner" />}
          </Fragment>
        ))}
      </div>
    </PageSheet>
    </ProductModalHost>
    </div>
  );
}
