import pastry from "./assets/pastry.webp";
import milk from "./assets/milk.webp";
import chaarbaan from "./assets/chaarbaan.webp";
import promoPeanuto from "./assets/promo-peanuto.webp";
import promoPopcorn from "./assets/promo-popcorn.webp";
import promoPopcornVinegar from "./assets/promo-popcorn-vinegar.webp";
import promoYogurt from "./assets/promo-yogurt.webp";
import promoMilk from "./assets/promo-milk.webp";
import nutsMix from "./assets/nuts-mix.webp";
import nutsAlmond from "./assets/nuts-almond.webp";
import nutsRaisin from "./assets/nuts-raisin.webp";
import visual from "./assets/visual.webp";
import couponDrink from "./assets/coupon-drink.webp";
import couponDiscount from "./assets/coupon-discount.webp";
import couponDelivery from "./assets/coupon-delivery.webp";

/** Vendor-page content (same data as the standalone vendor page). The sections themselves are
 *  the home page's Carousel; the amazing section gets these products in front + the visual. */
export const VENDOR_DATA = {
  prevTitle: "خرید‌های قبلی شما",
  prev: [
    { id: "v-prev-1", title: "شیرینی لایه‌ای معینی‌پور ۷۰ گرم", image: pastry, price: 66000, maxQuantity: 5 },
    { id: "v-prev-2", title: "شیر کاکائو ماهشام مقدار ۰.۲ لیتر", image: milk, price: 59000, maxQuantity: 5 },
    { id: "v-prev-3", title: "غلات صبحانه فوری جو دو سر چاربان ۵۵ گرم", image: chaarbaan, price: 195000, maxQuantity: 5 },
  ],
  amazing: [
    { id: "v-amz-peanuto", title: "پاپ کرن بادام زمینی هاگلز ۶۰ گرم", image: promoPeanuto, price: 45000, maxQuantity: 3, previousPrice: 90000, discountPercent: 50 },
    { id: "v-amz-popcorn", title: "پاپ کرن پنیری هاگلز ۶۰ گرم", image: promoPopcorn, price: 45000, maxQuantity: 3, previousPrice: 90000, discountPercent: 50 },
    { id: "v-amz-popcorn-vinegar", title: "پاپ کرن سرکه‌ای هاگلز", image: promoPopcornVinegar, price: 45000, maxQuantity: 3, previousPrice: 90000, discountPercent: 50 },
    { id: "v-amz-yogurt", title: "ماست موسیر ماهشام ۵۰۰ گرم", image: promoYogurt, price: 132088, maxQuantity: 3, previousPrice: 196600, discountPercent: 32 },
    { id: "v-amz-milk", title: "شیر کم چرب ماهشام ۱ لیتری", image: promoMilk, price: 79500, maxQuantity: 3, previousPrice: 138000, discountPercent: 42 },
  ],
  nutsTitle: "آجیل و خشکبار پُرتخفیف",
  nuts: [
    { id: "v-nuts-1", title: "آجیل چایی - ۵۰۰ گرم", image: nutsMix, price: 750000, maxQuantity: 5, previousPrice: 1000000, discountPercent: 25 },
    { id: "v-nuts-2", title: "مغز بادام خارجی خام - ۲۵۰ گرم", image: nutsAlmond, price: 750000, maxQuantity: 5, previousPrice: 1000000, discountPercent: 25 },
    { id: "v-nuts-3", title: "مویز بدون هسته کشمش شاهانی ۵۰۰ گرم", image: nutsRaisin, price: 800000, maxQuantity: 5, previousPrice: 1050000, discountPercent: 23 },
  ],
  visual,
};

/** Store-info card (rating · delivery time · delivery fee) and the auto-sliding offers. */
export const VENDOR_INFO = { rate: "۴.۶", reviews: "۱۰۰۰+ نظر", eta: "۴۰ دقیقه", fee: "رایگان" };
export const VENDOR_COUPONS = [
  { id: "c1", art: couponDrink, kind: "art", title: "نوشابه انرژی‌زا وان‌ دی - ۲۷۰ میلی لیتر", note: "مخصوص اولین سفارش" },
  { id: "c2", art: couponDiscount, kind: "pic", locked: true, title: "۱۰٪ تخفیف تا سقف ۱٬۰۰۰٬۰۰۰ تومان", note: "مخصوص دومین سفارش" },
  { id: "c3", art: couponDelivery, kind: "pic", title: "ارسال رایگان", note: "خرید بالای ۳ میلیون و ۵۰۰ هزار تومان" },
];
export const VENDOR_SEARCH = ["شیر کم‌چرب", "پنیر", "تن‌ماهی", "روغن سرخ‌کردنی", "بستنی"];
