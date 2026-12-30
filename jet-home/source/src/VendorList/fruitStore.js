import fruitLogo from "./assets/fruit-saeed.webp";
import grapeRed from "../VendorPage/assets/fruit/grape-red.webp";
import pomegranate from "../VendorPage/assets/fruit/pomegranate.webp";
import bellPepper from "../VendorPage/assets/fruit/bell-pepper.webp";
import pomegranateDamavand from "../VendorPage/assets/fruit/pomegranate-damavand.webp";
import pearDargaz from "../VendorPage/assets/fruit/pear-dargaz.webp";
import persimmonKan from "../VendorPage/assets/fruit/persimmon-kan.webp";
import onionWhite from "../VendorPage/assets/fruit/onion-white.webp";
import persimmonNorth from "../VendorPage/assets/fruit/persimmon-north.webp";
import tangerine from "../VendorPage/assets/fruit/tangerine.webp";
import appleSemirom from "../VendorPage/assets/fruit/apple-semirom.webp";
import sweetLemonNorth from "../VendorPage/assets/fruit/sweet-lemon-north.webp";
import pearBeiruti from "../VendorPage/assets/fruit/pear-beiruti.webp";
import cucumber from "../VendorPage/assets/fruit/cucumber.webp";
import orangeShahsavari from "../VendorPage/assets/fruit/orange-shahsavari.webp";
import appleDamavand from "../VendorPage/assets/fruit/apple-damavand.webp";
import pomegranateSaveh from "../VendorPage/assets/fruit/pomegranate-saveh.webp";
import appleYellow from "../VendorPage/assets/fruit/apple-yellow.webp";
import sweetLemon from "../VendorPage/assets/fruit/sweet-lemon.webp";
import sweetLemonPremium from "../VendorPage/assets/fruit/sweet-lemon-premium.webp";
import lime from "../VendorPage/assets/fruit/lime.webp";
import squashMosama from "../VendorPage/assets/fruit/squash-mosama.webp";
import zucchini from "../VendorPage/assets/fruit/zucchini.webp";
import carrot from "../VendorPage/assets/fruit/carrot.webp";
import turnip from "../VendorPage/assets/fruit/turnip.webp";
import potato from "../VendorPage/assets/fruit/potato.webp";
import sugarCubes from "../VendorPage/assets/fruit/sugar-cubes.webp";
import eggs from "../VendorPage/assets/fruit/eggs.webp";
import lettuce from "../VendorPage/assets/fruit/lettuce.webp";
import honey from "../VendorPage/assets/fruit/honey.webp";
import lavash from "../VendorPage/assets/fruit/lavash.webp";
import grapeSyrup from "../VendorPage/assets/fruit/grape-syrup.webp";

/** «سوپر میوه سعید | اختیاریه شمالی» — a fruit & vegetable store. Its page shows its own rows in place of the
 *  supermarkets' ones: amazing offers, fruit, «صیفی‌جات و سبزیجات», staples. Products, prices and pictures as
 *  listed by a Digikala Jet fruit store (shop 96611874072), Dec 2026. */
const AMAZING = [
  { id: "fr-amz-1", title: "انگور بیدانه قرمز ۵۰۰ گرم", image: grapeRed, price: 359000, maxQuantity: 3, previousPrice: 649000, discountPercent: 44 },
  { id: "fr-amz-2", title: "انار ۵۰۰ گرم", image: pomegranate, price: 53000, maxQuantity: 3, previousPrice: 113000, discountPercent: 53 },
  { id: "fr-amz-3", title: "فلفل دلمه‌ای سبز گلخانه‌ای یک عدد ۵۰ تا ۱۰۰ گرم", image: bellPepper, price: 19000, maxQuantity: 3, previousPrice: 39000, discountPercent: 51 },
  { id: "fr-amz-4", title: "انار دماوند یک عدد ۱۰۰ تا ۱۵۰ گرم", image: pomegranateDamavand, price: 208000, maxQuantity: 3, previousPrice: 398000, discountPercent: 47 },
  { id: "fr-amz-5", title: "گلابی درگز ۵۰۰ گرم", image: pearDargaz, price: 208000, maxQuantity: 3, previousPrice: 398000, discountPercent: 47 },
  { id: "fr-amz-6", title: "خرمالو کن ۵۰۰ گرم", image: persimmonKan, price: 102500, maxQuantity: 3, previousPrice: 185000, discountPercent: 44 },
  { id: "fr-amz-7", title: "پیاز سفید یک عدد ۵۰ تا ۱۰۰ گرم", image: onionWhite, price: 21000, maxQuantity: 3, previousPrice: 36000, discountPercent: 41 },
  { id: "fr-amz-8", title: "خرمالو شمال یک کیلوگرم", image: persimmonNorth, price: 155000, maxQuantity: 3, previousPrice: 255000, discountPercent: 39 },
  { id: "fr-amz-9", title: "نارنگی برگی یک کیلوگرم", image: tangerine, price: 125000, maxQuantity: 3, previousPrice: 205000, discountPercent: 39 },
  { id: "fr-amz-10", title: "سیب زرد سمیرم ۵۰۰ گرم", image: appleSemirom, price: 80000, maxQuantity: 3, previousPrice: 130000, discountPercent: 38 },
];
const FRUIT = [
  { id: "fr-fruit-1", title: "خرمالو شمال یک کیلوگرم", image: persimmonNorth, price: 255000, maxQuantity: 5 },
  { id: "fr-fruit-2", title: "انگور بیدانه قرمز ۵۰۰ گرم", image: grapeRed, price: 459000, maxQuantity: 5, previousPrice: 649000, discountPercent: 29 },
  { id: "fr-fruit-3", title: "لیمو شیرین شمال یک کیلوگرم", image: sweetLemonNorth, price: 281000, maxQuantity: 5 },
  { id: "fr-fruit-4", title: "گلابی بیروتی یک کیلوگرم", image: pearBeiruti, price: 598000, maxQuantity: 5 },
  { id: "fr-fruit-5", title: "نارنگی برگی یک کیلوگرم", image: tangerine, price: 205000, maxQuantity: 5 },
  { id: "fr-fruit-6", title: "انار دماوند یک عدد ۱۰۰ تا ۱۵۰ گرم", image: pomegranateDamavand, price: 298000, maxQuantity: 5, previousPrice: 398000, discountPercent: 25 },
  { id: "fr-fruit-7", title: "انار ۵۰۰ گرم", image: pomegranate, price: 113000, maxQuantity: 5 },
  { id: "fr-fruit-8", title: "گلابی درگز ۵۰۰ گرم", image: pearDargaz, price: 298000, maxQuantity: 5, previousPrice: 398000, discountPercent: 25 },
  { id: "fr-fruit-9", title: "خرمالو کن ۵۰۰ گرم", image: persimmonKan, price: 158000, maxQuantity: 5, previousPrice: 185000, discountPercent: 14 },
  { id: "fr-fruit-10", title: "خیار درختی ۵۰۰ گرم", image: cucumber, price: 189000, maxQuantity: 5 },
  { id: "fr-fruit-11", title: "پرتقال شهسواری ۵۰۰ گرم", image: orangeShahsavari, price: 89000, maxQuantity: 5 },
  { id: "fr-fruit-12", title: "سیب زرد دماوند ۵۰۰ گرم", image: appleDamavand, price: 198000, maxQuantity: 5 },
  { id: "fr-fruit-13", title: "سیب زرد سمیرم ۵۰۰ گرم", image: appleSemirom, price: 130000, maxQuantity: 5 },
  { id: "fr-fruit-14", title: "انار ساوه یک کیلوگرم", image: pomegranateSaveh, price: 212000, maxQuantity: 5 },
  { id: "fr-fruit-15", title: "سیب زرد یک کیلوگرم", image: appleYellow, price: 299000, maxQuantity: 5 },
  { id: "fr-fruit-16", title: "لیمو شیرین یک کیلوگرم", image: sweetLemon, price: 274000, maxQuantity: 5 },
  { id: "fr-fruit-17", title: "لیمو شیرین ممتاز ۵۰۰ گرم", image: sweetLemonPremium, price: 140000, maxQuantity: 5 },
];
const VEG = [
  /* sold by weight or by the piece — «وزنی / دانه‌ای» on its card (Figma Sajad 1101:40559) */
  { id: "fr-veg-pepper", title: "فلفل دلمه‌ای سبز گلخانه‌ای", image: bellPepper, maxQuantity: 5,
    supportingText: "۱ کیلوگرم", price: 195000, previousPrice: 220000, discountPercent: 11,   /* the default (by weight), for the modal and cart */
    units: [
      { id: "weight", label: "وزنی", unit: "کیلو", supportingText: "۱ کیلوگرم", price: 195000, previousPrice: 220000, discountPercent: 11 },
      { id: "piece", label: "دانه‌ای", unit: "دانه", supportingText: "دانه‌ای (تا ۱۰۰ گرم)", price: 24000, previousPrice: 39000, discountPercent: 38 },
    ] },
  { id: "fr-veg-1", title: "پیاز سفید یک عدد ۵۰ تا ۱۰۰ گرم", image: onionWhite, price: 31000, maxQuantity: 5, previousPrice: 36000, discountPercent: 13 },
  { id: "fr-veg-2", title: "لیمو ترش سنگی یک کیلوگرم", image: lime, price: 454000, maxQuantity: 5, previousPrice: 458000, discountPercent: 1 },
  { id: "fr-veg-3", title: "کدو مسمایی ۵۰۰ گرم", image: squashMosama, price: 189000, maxQuantity: 5 },
  { id: "fr-veg-5", title: "کدو سبز ۵۰۰ گرم", image: zucchini, price: 155000, maxQuantity: 5 },
  { id: "fr-veg-6", title: "هویج ۵۰۰ گرم", image: carrot, price: 120000, maxQuantity: 5 },
  { id: "fr-veg-7", title: "شلغم ۵۰۰ گرم", image: turnip, price: 75000, maxQuantity: 5, previousPrice: 85000, discountPercent: 11 },
  { id: "fr-veg-8", title: "سیب زمینی تازه یک کیلوگرم", image: potato, price: 265000, maxQuantity: 5 },
  { id: "fr-veg-9", title: "کاهو پیچ ۹۰۰ گرم تا یک کیلوگرم", image: lettuce, price: 189000, maxQuantity: 5 },
];
const STAPLES = [
  { id: "fr-basic-1", title: "قند شکسته ۲ کیلوگرم", image: sugarCubes, price: 698000, maxQuantity: 5 },
  { id: "fr-basic-2", title: "تخم مرغ فله ۶ عدد", image: eggs, price: 180000, maxQuantity: 5, previousPrice: 185000, discountPercent: 2 },
  { id: "fr-basic-3", title: "نان لواش ۴ عدد", image: lavash, price: 65000, maxQuantity: 5 },
  { id: "fr-basic-4", title: "عسل طبیعی ۵۰۰ گرم", image: honey, price: 946000, maxQuantity: 5 },
  { id: "fr-basic-5", title: "شیره انگور یک کیلوگرم", image: grapeSyrup, price: 412000, maxQuantity: 5, previousPrice: 474000, discountPercent: 13 },
];

export const FRUIT_STORE = {
  id: "fruit-saeed",
  name: "سوپر میوه سعید | اختیاریه شمالی",
  store: "سوپر میوه سعید",
  area: "اختیاریه شمالی",
  logo: fruitLogo,
  rate: 4.8,
  reviews: "۱۰۰۰+",
  eta: "۵۵ دقیقه",
  fee: "۲۸٬۰۰۰",
  coupons: 2,
  offers: ["c2", "c3"],                 /* its two offers: 10٪ off, free delivery */
  tags: ["میوه و سبزی", "۲ کوپن", "تا ۵۳٪ تخفیف"],
  search: ["سیب زرد", "انار", "خرمالو", "پرتقال", "هویج"],
  /* the store page's rows (VendorPage `sections`); the one with `amazing` wears the amazing-offers look */
  sections: [
    /* a white row first, right under the search field (its first card: «وزنی / دانه‌ای»), then the amazing offers */
    { key: "veg", title: "صیفی‌جات و سبزیجات", products: VEG },
    { key: "amazing", amazing: true, products: AMAZING },
    { key: "fruit", title: "میوه", products: FRUIT },
    { key: "staples", title: "کالاهای اساسی و خواروبار", products: STAPLES },
  ],
};
