/**
 * Bundle pricing («خرید بصرفه»).
 *
 *  product.bundle = { unit, prices: [x1, x2, x3] }
 *    x1 is the card's own price; x2 / x3 are cheaper per item.
 *    Buying 3 or more costs the x3 price per item.
 *  previousPrice is the undiscounted price of ONE item (the same for every tier).
 *
 * Discount on a tier = floor((previous − unit) / previous · 100) — as in the prototype
 * (۴۵٬۰۰۰ → ۴۳٬۰۰۰ / ۴۰٬۰۰۰ / ۳۸٬۰۰۰ = ۴ / ۱۱ / ۱۵ ٪). x1 keeps the card's own badge.
 */
export const TIERS = 3;

export const tierOf = (n) => Math.min(Math.max(n, 1), TIERS);

export function unitPrice(product, n) {
  const p = product.bundle?.prices;
  if (!p) return product.price;
  return p[tierOf(n) - 1] ?? product.price;
}

export function tierPercent(product, n) {
  const t = tierOf(n);
  if (t === 1 || !product.bundle) return product.discountPercent ?? 0;
  const prev = product.previousPrice, unit = unitPrice(product, t);
  return prev ? Math.floor(((prev - unit) / prev) * 100) : 0;
}

/** The sheet's cards: [{ q, price, percent }] for x1, x2, x3. */
export const tiers = (product) =>
  Array.from({ length: TIERS }, (_, i) => ({ q: i + 1, price: unitPrice(product, i + 1), percent: tierPercent(product, i + 1) }));

/** Total for n items. */
export const totalFor = (product, n) => Math.max(n, 1) * unitPrice(product, n);

/**
 * Savings line of a tier: t · (previous − unit price of t). From the last card on it stays fixed
 * (the prototype: ۲۱٬۰۰۰ for any count of 3 or more), so counting within 3+ doesn't replay it.
 */
export const savingsFor = (product, n) => {
  const t = tierOf(n);
  return Math.max(0, t * ((product.previousPrice ?? unitPrice(product, t)) - unitPrice(product, t)));
};

/** Card price / badge for the quantity in the cart (0 → the x1 price). */
export function cardPricing(product, quantity) {
  if (!product.bundle) return { price: product.price, percent: product.discountPercent ?? 0 };
  const n = Math.max(quantity, 1);
  return { price: unitPrice(product, n), percent: tierPercent(product, n) };
}
