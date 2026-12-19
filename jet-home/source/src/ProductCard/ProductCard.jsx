import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Thumbnail from "../Thumbnail";
import Counter from "../Counter";
import Price from "../Price";
import { DiscountBadge, TextBadge } from "../Badge";
import { squirclePath, useSize, useId } from "../shared/squircle";
import { useBundleSheet, Profit } from "../BundleSheet/BundleSheet";
import { cardPricing, savingsFor } from "../BundleSheet/bundle";
import "./ProductCard.css";

/**
 * ProductCard — built from Thumbnail, Counter, Badge and Price.
 *
 *  product = {
 *    title, supportingText, image, href,
 *    price, previousPrice, discountPercent,      // discountPercent > 0 → hasDiscount
 *    discountVariant: "general" | "amazing",
 *    textBadge,                                  // e.g. "کالابرگ" → hasTextBadge
 *    maxQuantity, state: "available" | "outOfStock", isPricePending
 *  }
 *  appearance   "noBackground" | "whiteBackground"
 *  isPriceOnly  hide title / supporting text
 *  quantity / onQuantityChange   controlled stepper (optional — uncontrolled by default)
 *  loading      stepper loader
 *  width        card width (default 128, responsive)
 *  onOpen(imgEl) tap on the image (not the Counter) → product details modal
 *  fill         stretch to the row height (equal-height cards), price pinned to the bottom
 *  product.bundle («خرید بصرفه»): the first + opens the «انتخاب تعداد» sheet (BundleSheetHost) instead of
 *               adding one; the count chosen there lands on the Counter. The price and discount badge
 *               follow the quantity (x۱ / x۲ / ۳ or more) as it changes. Each + on the card rolls the
 *               green savings line («… تومان سود!», with its letter sweep) up in place of the previous
 *               price; 2 s after the sweep ends the previous price rolls back.
 */
/**
 * Title, max 2 lines, truncated like Figma: the first line wraps at a word, the second line
 * runs on to the edge and is cut mid-word with "…" (a line clamp would end it at a word).
 * The break is found with a Range on the wrapped text; it is measured again when the card's
 * width changes or the font arrives.
 */
let fontTick = 0;
const fontWaiters = new Set();
if (typeof document !== "undefined" && document.fonts && document.fonts.status !== "loaded") {
  document.fonts.ready.then(() => { fontTick += 1; fontWaiters.forEach((f) => f()); });
}
function CardTitle({ text, width }) {
  const ref = useRef(null);
  const [cut, setCut] = useState(null);           // { key, k } — k = index where line 2 starts
  const [tick, setTick] = useState(fontTick);
  useEffect(() => { const f = () => setTick(fontTick); fontWaiters.add(f); return () => fontWaiters.delete(f); }, []);
  const key = `${text}|${width}|${tick}`;
  const ready = cut && cut.key === key;
  useLayoutEffect(() => {
    if (ready) return;
    const el = ref.current, node = el && el.firstChild;
    if (!node || node.nodeType !== 3) return;
    const r = document.createRange();
    const top = (i) => { r.setStart(node, i); r.setEnd(node, i + 1); const b = r.getClientRects()[0]; return b ? b.top : null; };
    const t0 = top(0);
    let k = -1;
    if (t0 != null) for (let i = 1; i < text.length; i++) { const t = top(i); if (t != null && t > t0 + 8) { k = i; break; } }
    setCut({ key, k });
  }, [key, ready, text]);
  if (!ready || cut.k < 0) return <p className="pcard__title" ref={ref}>{text}</p>;
  return (
    <p className="pcard__title pcard__title--cut">
      <span className="pcard__line">{text.slice(0, cut.k)}</span>
      <span className="pcard__line pcard__line--last">{text.slice(cut.k)}</span>
    </p>
  );
}

export default function ProductCard({
  product,
  appearance = "noBackground",
  isPriceOnly = false,
  quantity: controlledQty,
  onQuantityChange,
  loading = false,
  width = 128,
  fill = false,
  onOpen,
  className = "",
  style,
}) {
  const [innerQty, setInnerQty] = useState(0);
  const quantity = controlledQty ?? innerQty;
  const commit = (q) => {
    if (controlledQty === undefined) setInnerQty(q);
    onQuantityChange?.(q, product);
  };
  const bundleSheet = useBundleSheet();
  // savings swap on the card (bundle products): "idle" | "in" | "out"; key restarts the sweep on every +
  const [swap, setSwap] = useState({ state: "idle", key: 0, q: 0 });
  const swapTimer = useRef(0);
  useEffect(() => () => clearTimeout(swapTimer.current), []);
  const showSavings = (q) => {
    clearTimeout(swapTimer.current);
    setSwap((s) => ({ state: "in", key: s.key + 1, q }));
  };
  const savingsDone = () => {
    clearTimeout(swapTimer.current);
    swapTimer.current = setTimeout(() => {
      setSwap((s) => ({ ...s, state: "out" }));
      swapTimer.current = setTimeout(() => setSwap((s) => (s.state === "out" ? { ...s, state: "idle" } : s)), 400);
    }, 2000);
  };
  const setQty = (q) => {
    if (product.bundle && bundleSheet && quantity <= 0 && q > 0) { bundleSheet.open(product, commit); return; }
    if (product.bundle && quantity > 0 && q > quantity) showSavings(q);
    else if (product.bundle && q <= 0) { clearTimeout(swapTimer.current); setSwap((s) => ({ ...s, state: "idle" })); }
    commit(q);
  };

  const {
    title, supportingText, image, href,
    previousPrice, discountVariant = "general",
    textBadge, maxQuantity = Infinity, state = "available", isPricePending = false,
  } = product;
  // bundle products: price and badge of the tier the cart quantity is in
  const { price, percent: discountPercent = 0 } = cardPricing(product, quantity);

  const hasDiscount = discountPercent > 0;
  const white = appearance === "whiteBackground";

  // card background (white appearance): squircle + white → 90% white below the image
  const ref = useRef(null);
  const { w, h } = useSize(ref);
  const id = useId();
  const d = white ? squirclePath(w, h, 24, 0.6) : "";
  const fadeStart = Math.max((w || 128) - 4, 0); // px — starts right under the image (124 on a 128 card)

  const cls = [
    "pcard",
    white ? "pcard--white" : "pcard--noBg",
    white && hasDiscount && !isPriceOnly ? "pcard--pad8" : "",
    !white && hasDiscount && !isPriceOnly ? "pcard--pad4b" : "",
    fill ? "pcard--fill" : "",
    className,
  ].filter(Boolean).join(" ");

  return (
    <article ref={ref} className={cls} data-pid={product.id} style={{ width, ...style }}>
      {white && (
        <svg className="pcard__bg" viewBox={`0 0 ${w || 1} ${h || 1}`} aria-hidden="true">
          <defs>
            <linearGradient id={`${id}g`} gradientUnits="userSpaceOnUse" x1="0" y1={fadeStart} x2="0" y2={h || 1}>
              <stop offset="0" stopColor="#fff" />
              <stop offset="1" stopColor="#fff" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path d={d} fill={`url(#${id}g)`} />
        </svg>
      )}

      {href && <a className="pcard__link" href={href} aria-label={title} />}

      <div className="pcard__media">
        {onOpen ? (
          <div
            className="pcard__open"
            role="button"
            tabIndex={0}
            aria-label={`جزئیات ${title}`}
            onClick={(e) => onOpen(e.currentTarget.querySelector(".thumb__img"))}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(e.currentTarget.querySelector(".thumb__img")); } }}
          >
            <Thumbnail src={image} alt={title} hasBackground={!white} />
          </div>
        ) : (
          <Thumbnail src={image} alt={title} hasBackground={!white} />
        )}
        {state !== "outOfStock" && (
          <div className="pcard__stepper">
            <Counter
              variant="float"
              quantity={quantity}
              max={maxQuantity}
              loading={loading}
              fluid
              backdrop={image}
              onChange={setQty}
            />
          </div>
        )}
        {hasDiscount && (
          <DiscountBadge className="pcard__discount" percent={discountPercent} variant={discountVariant} />
        )}
        {textBadge && <TextBadge className="pcard__tag">{textBadge}</TextBadge>}
      </div>

      <div className="pcard__text">
        {!isPriceOnly && (
          <div className="pcard__textFrame">
            <CardTitle text={title} width={w} />
            {supportingText && <p className="pcard__support">{supportingText}</p>}
          </div>
        )}
        <Price
          direction="rtl"
          finalPrice={price}
          previousPrice={previousPrice}
          hasDiscount={hasDiscount}
          state={state}
          isPricePending={isPricePending}
          alt={product.bundle ? (swap.key > 0 ? <Profit key={swap.key} amount={savingsFor(product, swap.q)} isNew size="small" start=".3s" onDone={savingsDone} /> : <span />) : undefined}
          altState={swap.state}
        />
      </div>
    </article>
  );
}
