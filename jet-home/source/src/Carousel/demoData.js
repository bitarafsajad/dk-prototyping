import amazingArtwork from "./assets/amazing-artwork.webp";
import shegeftangiz10 from "./assets/shegeft-angiz-10.webp";
import shegeftangiz11 from "./assets/shegeft-angiz-11.webp";
import shegeftangiz12 from "./assets/shegeft-angiz-12.webp";
import shegeftangiz25 from "./assets/shegeft-angiz-25.webp";
import shegeftangiz26 from "./assets/shegeft-angiz-26.webp";
import shegeftangiz6 from "./assets/shegeft-angiz-6.webp";
import shegeftangiz7 from "./assets/shegeft-angiz-7.webp";
import shegeftangiz9 from "./assets/shegeft-angiz-9.webp";
import kharbar17 from "./assets/kharbar-17.webp";
import kharbar18 from "./assets/kharbar-18.webp";
import kharbar19 from "./assets/kharbar-19.webp";
import kharbar20 from "./assets/kharbar-20.webp";
import labaniat13 from "./assets/labaniat-13.webp";
import labaniat14 from "./assets/labaniat-14.webp";
import labaniat15 from "./assets/labaniat-15.webp";
import labaniat16 from "./assets/labaniat-16.webp";
import meat21 from "./assets/meat-21.webp";
import meat22 from "./assets/meat-22.webp";
import meat23 from "./assets/meat-23.webp";
import meat24 from "./assets/meat-24.webp";
import nivea6 from "./assets/nivea-6.webp";
import nivea7 from "./assets/nivea-7.webp";
import nivea8 from "./assets/nivea-8.webp";
import nivea9 from "./assets/nivea-9.webp";
import nivea10 from "./assets/nivea-10.webp";
import nivea11 from "./assets/nivea-11.webp";
import nivea12 from "./assets/nivea-12.webp";
import nivea13 from "./assets/nivea-13.webp";
import niveaArtwork from "./assets/nivea-artwork.webp";
import bundle1 from "./assets/bundle-1.webp";
import bundle2 from "./assets/bundle-2.webp";
import bundle3 from "./assets/bundle-3.webp";
import bundle4 from "./assets/bundle-4.webp";
import bundle5 from "./assets/bundle-5.webp";
import bundle6 from "./assets/bundle-6.webp";
import bundle7 from "./assets/bundle-7.webp";
import bundle8 from "./assets/bundle-8.webp";
import bundle9 from "./assets/bundle-9.webp";
import bundle10 from "./assets/bundle-10.webp";
import bundleArtwork from "./assets/bundle-artwork.webp";

const inHours = (h) => Date.now() + h * 3600 * 1000;

/** Demo content for the home page carousels (sample data, Digikala Jet style). */
export const SECTIONS = [
  {
    id: "amazing",
    appearance: "promotion",
    line: "double",
    color: "#ed1944",
    title: "شگفت انگیز",
    description: "تخفیف‌ها رو از دست نده!",
    visual: { src: amazingArtwork, alt: "" },   // Figma 2621:4316 — isVisualized, simple heading
    products: [
      { id: "shegeft-angiz-10", title: "پاپ کورن پنیری مزپاف ۹۰ گرم", image: shegeftangiz10, price: 48500, previousPrice: 69000, discountPercent: 30, maxQuantity: 3 },
      { id: "shegeft-angiz-11", title: "مایع لباسشویی رنگی تست ۲.۵ لیتر", image: shegeftangiz11, price: 289000, previousPrice: 412000, discountPercent: 30, maxQuantity: 3 },
      { id: "shegeft-angiz-12", title: "نوشابه لیمویی فانتا ۱.۵ لیتر", image: shegeftangiz12, price: 42900, previousPrice: 52000, discountPercent: 17, maxQuantity: 3 },
      { id: "shegeft-angiz-25", title: "نوار بهداشتی بالدار شبانه تافته ۱۰ عدد", image: shegeftangiz25, price: 96500, previousPrice: 129000, discountPercent: 25, maxQuantity: 3 },
      { id: "shegeft-angiz-26", title: "اسنک حلقه‌ای بستنی ۵۰ گرم", image: shegeftangiz26, price: 23800, previousPrice: 29000, discountPercent: 18, maxQuantity: 3 },
      { id: "shegeft-angiz-6", title: "شیر کم‌چرب روزانه ۱ لیتر", image: shegeftangiz6, price: 54900, previousPrice: 61000, discountPercent: 10, maxQuantity: 3 },
      { id: "shegeft-angiz-7", title: "پنیر سفید فتا پگاه ۴۰۰ گرم", image: shegeftangiz7, price: 128000, previousPrice: 152000, discountPercent: 16, maxQuantity: 3 },
      { id: "shegeft-angiz-9", title: "پفک نمکی چی‌توز ۹۰ گرم", image: shegeftangiz9, price: 36500, previousPrice: 44000, discountPercent: 17, maxQuantity: 3 }
    ],
  },
  {
    id: "kharbar", appearance: "default", title: "خواربار",
    products: [
      { id: "kharbar-17", title: "اسپاگتی قطر ۱.۲ ماک", supportingText: "۷۰۰ گرم", image: kharbar17, price: 58000, maxQuantity: 5 },
      { id: "kharbar-18", title: "ماکارونی پیچی تک ماکارون", supportingText: "۵۰۰ گرم", image: kharbar18, price: 47500, previousPrice: 56000, discountPercent: 15, maxQuantity: 5 },
      { id: "kharbar-19", title: "روغن مایع سرخ کردنی لادن", supportingText: "۸۱۰ گرم", image: kharbar19, price: 129000, maxQuantity: 5 },
      { id: "kharbar-20", title: "ماکارونی فرمی تک ماکارون", supportingText: "۵۰۰ گرم", image: kharbar20, price: 47500, previousPrice: 56000, discountPercent: 15, maxQuantity: 5 }
    ],
  },
  {
    id: "labaniat", appearance: "default", title: "لبنیات",
    products: [
      { id: "labaniat-13", title: "کره حیوانی آذربایجان", supportingText: "۱۰۰ گرم", image: labaniat13, price: 98000, previousPrice: 115000, discountPercent: 15, maxQuantity: 5 },
      { id: "labaniat-14", title: "شیر کم‌چرب کاله", supportingText: "۹۴۵ میلی‌لیتر", image: labaniat14, price: 62500, maxQuantity: 5 },
      { id: "labaniat-15", title: "ماست یونانی کیبی", supportingText: "۴۰۰ گرم", image: labaniat15, price: 119000, previousPrice: 140000, discountPercent: 15, maxQuantity: 5 },
      { id: "labaniat-16", title: "ماست سون پرچرب کاله", supportingText: "۹۰۰ گرم", image: labaniat16, price: 86900, previousPrice: 99000, discountPercent: 12, maxQuantity: 5 }
    ],
  },
  {
    id: "meat", appearance: "default", title: "گوشت و پروتئین",
    products: [
      { id: "meat-21", title: "گوشت گوساله خورشتی", supportingText: "۵۰۰ گرم", image: meat21, price: 489000, previousPrice: 545000, discountPercent: 10, maxQuantity: 5 },
      { id: "meat-22", title: "ران گوسفندی تازه", supportingText: "۱ کیلوگرم", image: meat22, price: 1290000, maxQuantity: 5 },
      { id: "meat-23", title: "گوشت گوساله مخلوط", supportingText: "۱ کیلوگرم", image: meat23, price: 929000, previousPrice: 1050000, discountPercent: 12, maxQuantity: 5 },
      { id: "meat-24", title: "فیله گوساله ممتاز", supportingText: "۵۰۰ گرم", image: meat24, price: 745000, maxQuantity: 5 }
    ],
  },
  {
    id: "nivea",
    appearance: "promotion",
    color: "#003eff",
    title: "محصولات نیوآ",
    description: "مراقبت روزانه با تخفیف ویژه",
    visual: { src: niveaArtwork, alt: "محصولات نیوآ" },
    products: [
      { id: "nivea-6", title: "رول ضد تعریق مردانه نیوآ دیپ", supportingText: "۵۰ میلی‌لیتر", image: nivea6, price: 215000, previousPrice: 269000, discountPercent: 20, maxQuantity: 5 },
      { id: "nivea-7", title: "اسپری ضد تعریق زنانه نیوآ درای کامفورت", supportingText: "۱۵۰ میلی‌لیتر", image: nivea7, price: 239000, previousPrice: 299000, discountPercent: 20, maxQuantity: 5 },
      { id: "nivea-8", title: "کرم مرطوب‌کننده نیوآ سافت", supportingText: "۱۰۰ میلی‌لیتر", image: nivea8, price: 189000, previousPrice: 236000, discountPercent: 20, maxQuantity: 5 },
      { id: "nivea-9", title: "کرم مرطوب‌کننده نیوآ سافت میکس‌می", supportingText: "۱۰۰ میلی‌لیتر", image: nivea9, price: 199000, previousPrice: 249000, discountPercent: 20, maxQuantity: 5 },
      { id: "nivea-10", title: "لوسیون بدن نیوآ مدل اکسپرس", supportingText: "۴۰۰ میلی‌لیتر", image: nivea10, price: 329000, previousPrice: 412000, discountPercent: 20, maxQuantity: 5 },
      { id: "nivea-11", title: "اسپری ضد تعریق نیوآ بلک‌اند‌وایت", supportingText: "۱۵۰ میلی‌لیتر", image: nivea11, price: 239000, previousPrice: 299000, discountPercent: 20, maxQuantity: 5 },
      { id: "nivea-12", title: "کرم دست و صورت نیوآ سافت", supportingText: "۷۵ میلی‌لیتر", image: nivea12, price: 149000, previousPrice: 186000, discountPercent: 20, maxQuantity: 5 },
      { id: "nivea-13", title: "استیک ضد تعریق نیوآ من دیپ", supportingText: "۵۰ میلی‌لیتر", image: nivea13, price: 259000, previousPrice: 324000, discountPercent: 20, maxQuantity: 5 }
    ],
  },
];

/**
 * «خرید بصرفه» (Figma Sajad 962:36447) — on the HOME page it takes the place of
 * «محصولات نیوآ». Promotion, two rows; every item is discounted.
 * Rows: the first half of `products` is the top row, the rest the bottom row.
 * Visible cards: texts from Figma. Cards only reached by scrolling (milk, tuna):
 * titles and prices from digikalajet.com.
 * `bundle` → tapping the card's + opens the «انتخاب تعداد» sheet (BundleSheet):
 *   unit    the size shown on the sheet's cards («۲ × ۶۴ گرمی»)
 *   prices  unit price for 1 / 2 / 3-or-more (x1 = the card's own price)
 */
export const BUNDLE_SECTION = {
  id: "bundle",
  appearance: "promotion",
  line: "single",   /* one row of cards that scrolls */
  color: "#289e5f",
  title: "خرید بصرفه",
  description: "چندتا بخر، ارزون‌تر حساب کن!",
  visual: { src: bundleArtwork, alt: "" },
  products: [
    { id: "bundle-1", title: "نوشابه انرژی زا بدون شکر هپی لایف ۲۵۰ میلی لیتر", image: bundle1, price: 130000, previousPrice: 135000, discountPercent: 4, maxQuantity: 10, bundle: { unit: "۲۵۰ سی‌سی", prices: [130000, 125000, 118000] } },
    { id: "bundle-2", title: "پاستیل شیبا طرح ترش - ۹۰ گرم", image: bundle2, price: 114000, previousPrice: 120000, discountPercent: 5, maxQuantity: 10, bundle: { unit: "۹۰ گرمی", prices: [114000, 109000, 104000] } },
    { id: "bundle-3", title: "پک 2 تایی بستنی عروسکی چوبی دومینو ۵۰ گرم", image: bundle3, price: 92000, previousPrice: 100000, discountPercent: 8, maxQuantity: 10, bundle: { unit: "پک ۲ تایی", prices: [92000, 88000, 84000] } },
    { id: "bundle-4", title: "کره پاستوریزه پاک وزن ۱۰۰ گرم", image: bundle4, price: 148000, previousPrice: 153000, discountPercent: 3, maxQuantity: 10, bundle: { unit: "۱۰۰ گرمی", prices: [148000, 143000, 138000] } },
    { id: "bundle-5", title: "شیر پر چرب پگاه - ۱ لیتر", image: bundle5, price: 159505, previousPrice: 167900, discountPercent: 5, maxQuantity: 10, bundle: { unit: "۱ لیتری", prices: [159505, 153000, 148000] } },
    { id: "bundle-6", title: "بستنی چوبی یخی موهیتو الکترولیت بدون قند کاله پرو ۶۴ گرم", image: bundle6, price: 43000, previousPrice: 45000, discountPercent: 4, maxQuantity: 10, bundle: { unit: "۶۴ گرمی", prices: [43000, 40000, 38000] } },
    { id: "bundle-7", title: "رنگارنگ مینو یک عدد ۱۴ گرم", image: bundle7, price: 10000, previousPrice: 12000, discountPercent: 16, maxQuantity: 10, bundle: { unit: "۱۴ گرمی", prices: [10000, 9500, 9000] } },
    { id: "bundle-8", title: "شیر پرومیلک کاله پرو با طعم قهوه - ۳۳۰ میلی لیتر", image: bundle8, price: 175000, previousPrice: 189000, discountPercent: 7, maxQuantity: 10, bundle: { unit: "۳۳۰ سی‌سی", prices: [175000, 168000, 162000] } },
    { id: "bundle-9", title: "نکتار آناناس سن ایچ حجم ۷۵۰ میلی لیتر", image: bundle9, price: 215000, previousPrice: 227000, discountPercent: 5, maxQuantity: 10, bundle: { unit: "۷۵۰ سی‌سی", prices: [215000, 207000, 199000] } },
    { id: "bundle-10", title: "کنسرو ماهی تن در روغن تحفه - ۱۸۰ گرم", image: bundle10, price: 285000, previousPrice: 300000, discountPercent: 5, maxQuantity: 10, bundle: { unit: "۱۸۰ گرمی", prices: [285000, 274000, 265000] } }
  ],
};
