import { AISLES } from "../Aisle";
import { SECTIONS } from "../Carousel/demoData";
import { VENDOR_DATA } from "../VendorPage/vendorData";
import { VENDOR_LIST } from "../VendorList";
import { VENDORS } from "../Vendor";
import rastgoo from "../Vendor/assets/nuts.webp";
import gandom from "../VendorList/assets/gandom.webp";
import digikala from "../VendorList/assets/digikala.webp";
import hyperplus from "../VendorList/assets/hyperplus.webp";
import prevPeanuto from "./assets/prev-peanuto.webp";
import prevMilk from "./assets/prev-milk.webp";
import prevChipsGarlic from "./assets/prev-chips-garlic.webp";
import prevKetchupSticks from "./assets/prev-ketchup-sticks.webp";
import prevPopcorn from "./assets/prev-popcorn.webp";
import sugBreakfastCheese from "./assets/sug-breakfast-cheese.webp";
import sugProbioticCheese from "./assets/sug-probiotic-cheese.webp";
import sugCreamCheeseVili from "./assets/sug-cream-cheese-vili.webp";
import sugBreakfastCheeseVili from "./assets/sug-breakfast-cheese-vili.webp";
import kallehCubes from "./assets/kalleh-cubes.webp";
import kallehRedPesto from "./assets/kalleh-red-pesto.webp";
import kallehGoudaSlices from "./assets/kalleh-gouda-slices.webp";
import zoomerClassic from "./assets/zoomer-classic.webp";
import zoomerCrunchy from "./assets/zoomer-crunchy.webp";
import zoomerTahini from "./assets/zoomer-tahini.webp";

/* ---------- landing (Figma 865:43374) ---------- */

/** Search History — recent searches, in reading order (RTL, line by line). */
export const RECENT_SEARCHES = ["شیرکاکائو", "چیپس سرکه‌نمکی", "پفک", "تن‌ماهی شیلتون", "پنیر ورقه‌ای کاله"];

/** «خریدهای قبلی» — Product Thumbnail Carousel, in reading order. */
export const PREVIOUS_PURCHASES = [
  { id: "prev-peanuto", title: "پاپ کرن بادام زمینی هاگلز", image: prevPeanuto },
  { id: "prev-milk", title: "شیر کم‌چرب", image: prevMilk },
  { id: "prev-chips-garlic", title: "چیپس سیر و جعفری هاگلز", image: prevChipsGarlic },
  { id: "prev-ketchup-sticks", title: "چوب شور کچاپ هاگلز", image: prevKetchupSticks },
  { id: "prev-popcorn", title: "پاپ کرن هاگلز", image: prevPopcorn },
];

/** «دسته‌بندی‌های پرفروش» — the home aisles, in this page's order (Figma Aisle Grid 865:43386). */
const AISLE_ORDER = [
  "beverages", "fruit", "groceries", "snacks", "breakfast", "protein", "dairy", "condiments", "canned",
  "supplements", "sweets", "nuts", "beauty", "cleaning", "baby", "home", "electrical", "stationery",
  "tobacco", "pet", "bundles", "toys",
];
export const SEARCH_AISLES = AISLE_ORDER
  .map((id) => AISLES.find((a) => a.id === id))
  .filter(Boolean)
  .map((a) => (a.id === "bundles" ? { ...a, title: "پک خرید به‌صرفه" } : a));

/** Placeholder ticker on the search field (same words as the home page). */
export const SEARCH_TICKER = ["شیر کم‌چرب", "پنیر", "تن‌ماهی", "روغن سرخ‌کردنی", "بستنی"];

/** Result tabs (Figma tab 865:43847). */
export const SEARCH_TABS = [
  { id: "all", title: "همه" },
  { id: "supermarket", title: "سوپرمارکت" },
  { id: "protein", title: "پروتئینی" },
  { id: "organic", title: "ارگانیک و لبنیات" },
  { id: "cafe", title: "کافه و بستنی" },
];

/* ---------- a small demo search engine ----------
   It is a prototype: every query gets an answer. Products and stores that match are listed
   first; when nothing (or too little) matches, related-looking items fill in, picked by a
   seed made from the query so the same query always shows the same page. */

const FIGMA_PRODUCTS = [
  // Product Suggestions (865:43716)
  { id: "s-breakfast-cheese", title: "پنیر صبحانه", shelf: "قفسه صبحانه", image: sugBreakfastCheese, price: 89000, maxQuantity: 5 },
  { id: "s-probiotic-cheese", title: "پنیر پروبیوتیک آلیما", shelf: "قفسه لبنیات", image: sugProbioticCheese, price: 112000, maxQuantity: 5 },
  { id: "s-cream-cheese-vili", title: "پنیر خامه‌ای ویلی", shelf: "قفسه لبنیات", image: sugCreamCheeseVili, price: 76500, maxQuantity: 5 },
  { id: "s-breakfast-cheese-vili", title: "پنیر صبحانه ویلی", shelf: "قفسه لبنیات", image: sugBreakfastCheeseVili, price: 68000, maxQuantity: 5 },
  // Results by Vendor (865:43848)
  { id: "r-kalleh-cubes", title: "پنیر مکعبی میکس پستو و گودا کاله", shelf: "قفسه لبنیات", image: kallehCubes, price: 298000, previousPrice: 365000, discountPercent: 18, maxQuantity: 5 },
  { id: "r-kalleh-red-pesto", title: "پنیر پستو قرمز کاله ۱۸۰ گرم", shelf: "قفسه لبنیات", image: kallehRedPesto, price: 214000, previousPrice: 259000, discountPercent: 17, maxQuantity: 5 },
  { id: "r-kalleh-gouda", title: "پنیر گودا ورقه‌ای کاله ۱۸۰ گرم", shelf: "قفسه لبنیات", image: kallehGoudaSlices, price: 189000, previousPrice: 225000, discountPercent: 16, maxQuantity: 5 },
  { id: "r-zoomer-classic", title: "کره بادام زمینی ساده زومر ۲۵۰ گرم", shelf: "قفسه صبحانه", image: zoomerClassic, price: 1199000, previousPrice: 1350000, discountPercent: 11, maxQuantity: 5 },
  { id: "r-zoomer-crunchy", title: "کره بادام زمینی کرانچی زومر", shelf: "قفسه صبحانه", image: zoomerCrunchy, price: 1259000, previousPrice: 1590000, discountPercent: 21, maxQuantity: 5 },
  { id: "r-zoomer-tahini", title: "ارده کنجد بدون شکر زومر ۲۵۰ گرم", shelf: "قفسه صبحانه", image: zoomerTahini, price: 1189000, previousPrice: 1399000, discountPercent: 15, maxQuantity: 5 },
];
const SHELF = { amazing: "قفسه شگفت‌انگیز", kharbar: "قفسه خواربار", labaniat: "قفسه لبنیات", meat: "قفسه پروتئین", nivea: "قفسه آرایشی و بهداشتی" };
const CATALOG = (() => {
  const seen = new Set();
  const all = [
    ...FIGMA_PRODUCTS,
    ...SECTIONS.flatMap((s) => s.products.map((p) => ({ ...p, shelf: SHELF[s.id] || `قفسه ${s.title}` }))),
    ...Object.values(VENDOR_DATA).flatMap((v) => (Array.isArray(v) ? v : v?.products || []))
      .filter((p) => p && p.title && p.image).map((p) => ({ ...p, shelf: "قفسه سوپرمارکت" })),
  ];
  return all.filter((p) => !seen.has(p.title) && seen.add(p.title));
})();

/** Popular searches — the query chips come from here first (Suggested Query Chips 865:43710). */
const PHRASES = [
  "پنیر ورقه‌ای کاله", "پنیر گودا", "پنیر تبریز", "پنیر صبحانه ماهشام", "پنیر پیتزا", "پنیر خامه‌ای",
  "شیر کم‌چرب", "شیرکاکائو", "شیر پرچرب", "شیر بدون لاکتوز", "ماست پرچرب", "ماست یونانی", "ماست موسیر",
  "کره حیوانی", "کره بادام زمینی", "تخم مرغ", "نان تست", "نان سنگک", "روغن سرخ‌کردنی", "روغن زیتون",
  "برنج ایرانی", "برنج هندی", "ماکارونی", "اسپاگتی", "رب گوجه", "تن‌ماهی شیلتون", "تن‌ماهی", "حبوبات",
  "چیپس سرکه‌نمکی", "چیپس پیاز و جعفری", "پفک", "پفک نمکی", "پاپ کرن", "بیسکویت", "شکلات", "آجیل",
  "آب معدنی", "نوشابه", "دوغ", "آبمیوه", "قهوه", "چای", "بستنی", "بستنی وانیلی", "میوه", "سبزیجات",
  "گوشت گوساله", "مرغ", "فیله مرغ", "سوسیس", "کالباس", "پوشک", "دستمال کاغذی", "مایع ظرفشویی",
  "شامپو", "خمیر دندان", "غذای گربه",
];
const BRANDS = ["کاله", "ماهشام", "پگاه", "دامداران", "میهن"];

/** Stores for the store suggestions (Vendor Suggestions 865:43738), with what they sell. */
const STORE_SUGGESTIONS = [
  { id: "st-rastgoo", name: "لبنیات محلی راستگو", logo: rastgoo, words: "لبنیات پنیر شیر ماست کره دوغ خامه" },
  { id: "st-gandom", name: "لبنیات و پنیر گندوم", logo: gandom, words: "لبنیات پنیر شیر ماست کره دوغ نان" },
  { id: "st-rastgoo-nuts", name: "آجیل و خشکبار راستگو", logo: rastgoo, words: "آجیل خشکبار بادام پسته کشمش مویز گردو تخمه" },
  { id: "st-digikala", name: "سوپرمارکت دیجی‌کالا", logo: digikala, words: "" },
  { id: "st-hyperplus", name: "هایپر پلاس", logo: hyperplus, words: "" },
];

/* ---------- helpers ---------- */
const norm = (s) => String(s || "")
  .replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[‌‏‎]/g, " ")
  .replace(/[ً-ٟ]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
const words = (q) => norm(q).split(" ").filter(Boolean);
const matches = (text, q) => {
  const t = norm(text), ws = words(q);
  return ws.length > 0 && ws.every((w) => t.includes(w));
};
/* seeded shuffle (mulberry32 on a hash of the query) — stable per query */
const hash = (s) => { let h = 2166136261; for (const c of norm(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const seeded = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const shuffle = (arr, key) => {
  const r = seeded(hash(key)), a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const fill = (list, n, key) => {
  const out = [...list];
  for (const p of shuffle(CATALOG, key)) { if (out.length >= n) break; if (!out.includes(p)) out.push(p); }
  return out.slice(0, n);
};

/** Products whose title has every word of the query (Figma's own suggestions first). */
export function findProducts(q) {
  return CATALOG.filter((p) => matches(p.title, q));
}

/** Suggested query chips: popular searches, then product names, then «query + brand». */
export function querySuggestions(q, n = 6) {
  const nq = norm(q);
  if (!nq) return [];
  const out = [];
  const add = (t) => { const k = norm(t); if (k && k !== nq && !out.some((o) => norm(o) === k)) out.push(t.trim()); };
  PHRASES.filter((p) => matches(p, q)).forEach(add);
  findProducts(q).forEach((p) => add(p.title.split(" ").slice(0, 3).join(" ").replace(/\s*[۰-۹0-9].*$/, "")));
  for (const b of BRANDS) { if (out.length >= 4) break; add(`${q.trim()} ${b}`); }
  return out.slice(0, n);
}

/** Product suggestions (4 rows): matches first, related products after. */
export function productSuggestions(q, n = 4) {
  return fill(findProducts(q), n, `p:${q}`);
}

/** Store suggestions (2 rows): stores that sell it, else two stores picked for the query. */
export function storeSuggestions(q, n = 2) {
  const hit = STORE_SUGGESTIONS.filter((s) => matches(`${s.name} ${s.words}`, q) || words(q).some((w) => s.words.includes(w)));
  const rest = shuffle(STORE_SUGGESTIONS.filter((s) => !hit.includes(s)), `s:${q}`);
  return [...hit, ...rest].slice(0, n);
}

/**
 * Results by vendor (865:43848): three stores — a VendorRow, a featured (promotion) band and
 * a compact VendorCard — each with a carousel of what it has for the query.
 */
const FIGMA_QUERY = "پنیر";
const byId = (id) => FIGMA_PRODUCTS.find((p) => p.id === id);
export function searchResults(q, tab = "all") {
  // the design's own example (frame 04): Kalleh cheeses · Zoomer band · Kalleh again
  if (norm(q) === FIGMA_QUERY && tab === "all") {
    const kalleh = ["r-kalleh-gouda", "r-kalleh-red-pesto", "r-kalleh-cubes"].map(byId);
    const zoomer = ["r-zoomer-tahini", "r-zoomer-crunchy", "r-zoomer-classic"].map(byId);
    const more = findProducts(q).filter((p) => !kalleh.includes(p));
    const [dkJordan, , , , dkVanak, hyperplusStore] = VENDORS;
    return [
      { id: "fq-a", kind: "row", vendor: dkJordan, products: [...kalleh, ...more.slice(0, 3)] },
      { id: "fq-b", kind: "featured", vendor: dkVanak, products: zoomer },
      { id: "fq-c", kind: "compact", vendor: hyperplusStore, products: [...kalleh, ...more.slice(3, 6)] },
    ];
  }
  const found = findProducts(q);
  const key = `${q}|${tab}`;
  const stores = shuffle(VENDOR_LIST, `v:${key}`).slice(0, 3);
  const base = fill(found, Math.max(6, found.length), `r:${key}`);
  const deals = [...base].sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0));
  const take = (list, start, n) => Array.from({ length: Math.min(n, list.length) }, (_, i) => list[(start + i) % list.length]);
  return [
    { id: `${stores[0].id}-a`, kind: "row", vendor: stores[0], products: take(base, 0, 8) },
    { id: `${stores[1].id}-b`, kind: "featured", vendor: stores[1], products: take(deals, 0, 8) },
    { id: `${stores[2].id}-c`, kind: "compact", vendor: stores[2], products: take(base, 3, 8) },
  ];
}
