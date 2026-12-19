import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Thumbnail from "../Thumbnail";
import Price, { formatPrice } from "../Price";
import { DiscountBadge, toFa } from "../Badge";
import { tiers, totalFor, savingsFor, tierOf, TIERS } from "./bundle";
import "../ProductModal/ProductModal.css";   // .pdp-close (library close button)
import "./BundleSheet.css";

/**
 * BundleSheet — «انتخاب تعداد» bottom sheet of the «خرید بصرفه» products.
 * A port of the Bundle Product prototype (artifact GL63a8kNcj39pihcPpcLq3 · Figma Sajad 941:24068),
 * driven by the product's data instead of fixed numbers:
 *  - cards x۱ / x۲ / «بیشتر از x۳» and a counter (1 … max) that stay in sync;
 *  - the total rolls like an odometer; the savings line lights up letter by letter with sparkles;
 *  - the card row glides so the chosen card is fully in view;
 *  - tap the title → settings: design «همراه کانتر» (default) / «بدون کانتر», last-card label ثابت / متغیر.
 * «افزودن به سبد» closes the sheet and hands the chosen count back (onAdd).
 *
 * BundleSheetHost provides open(product, onAdd) to every ProductCard below it and mounts the sheet
 * into `containerRef` (the page frame).
 */

const CLOSE = "M13.4101 12.0063L17.7001 7.71626C18.0901 7.32626 18.0901 6.69626 17.7001 6.30626C17.3101 5.91626 16.6801 5.91626 16.2901 6.30626L12.0001 10.5963L7.71006 6.29628C7.32006 5.90628 6.68006 5.90628 6.29006 6.29628C5.90006 6.68628 5.90006 7.32628 6.29006 7.71628L10.5801 12.0063L6.29006 16.2963C5.90006 16.6863 5.90006 17.3163 6.29006 17.7063C6.49006 17.9063 6.74006 17.9963 7.00006 17.9963C7.26006 17.9963 7.51006 17.8963 7.71006 17.7063L12.0001 13.4163L16.2901 17.7063C16.4901 17.9063 16.7401 17.9963 17.0001 17.9963C17.2601 17.9963 17.5101 17.8963 17.7101 17.7063C18.1001 17.3163 18.1001 16.6863 17.7101 16.2963L13.4201 12.0063H13.4101Z";
const TOMAN_LG = "M9.25509 5.42857H4.05749V3.5H9.25509V5.42857ZM13.8826 6.51128C13.782 5.68233 13.6311 4.81955 13.4467 3.90602L11.6359 4.65038C11.8707 5.63158 12.0551 6.59586 12.2228 7.52632C12.3234 8.11842 12.4072 8.64286 12.4743 9.16729C11.8874 9.38722 11.0323 9.59023 9.89221 9.7594C8.43353 9.97932 6.89102 10.0808 5.28144 10.0808C4.37605 10.0808 3.67186 10.0301 3.1521 9.94549C2.63234 9.84398 2.24671 9.65789 1.96168 9.38722C1.67665 9.11654 1.54251 8.69361 1.54251 8.13534C1.54251 7.52632 1.59281 6.79887 1.65988 5.93609L0.335329 5.75C0.301796 5.8515 0.28503 5.98684 0.268263 6.15602C0.201198 6.64662 0.134132 7.1203 0.0838323 7.56015C0.0335329 8.01692 0 8.42293 0 8.79511C0 10.1992 0.435928 11.1635 1.29102 11.7049C2.16287 12.2293 3.38683 12.5 4.97964 12.5C6.27066 12.5 7.51138 12.4154 8.68503 12.2632C9.87545 12.1109 10.915 11.8741 11.7868 11.5695C12.3234 11.3665 12.7425 11.1466 13.0611 10.9267C13.3796 10.7068 13.6144 10.4192 13.7653 10.0639C13.9162 9.70865 14 9.25188 14 8.65977C14 8.03383 13.9497 7.30639 13.8323 6.49436L13.8826 6.51128Z";
const PLUS = "M15 9.16666H10.8333V4.99999C10.8333 4.54166 10.4583 4.16666 10 4.16666C9.54167 4.16666 9.16667 4.54166 9.16667 4.99999V9.16666H5.00001C4.54167 9.16666 4.16667 9.54166 4.16667 9.99999C4.16667 10.4583 4.54167 10.8333 5.00001 10.8333H9.16667V15C9.16667 15.4583 9.54167 15.8333 10 15.8333C10.4583 15.8333 10.8333 15.4583 10.8333 15V10.8333H15C15.4583 10.8333 15.8333 10.4583 15.8333 9.99999C15.8333 9.54166 15.4583 9.16666 15 9.16666Z";
const MINUS = "M15 10.8333H5.00001C4.54167 10.8333 4.16667 10.4583 4.16667 9.99999C4.16667 9.54166 4.54167 9.16666 5.00001 9.16666H15C15.4583 9.16666 15.8333 9.54166 15.8333 9.99999C15.8333 10.4583 15.4583 10.8333 15 10.8333Z";
const X_ICON = "M3.2 2.1 6 4.9l2.8-2.8a.78.78 0 0 1 1.1 1.1L7.1 6l2.8 2.8a.78.78 0 0 1-1.1 1.1L6 7.1 3.2 9.9a.78.78 0 0 1-1.1-1.1L4.9 6 2.1 3.2a.78.78 0 0 1 1.1-1.1Z";
const STAR = "M10 0C10.9 5.4 14.6 9.1 20 10 14.6 10.9 10.9 14.6 10 20 9.1 14.6 5.4 10.9 0 10 5.4 9.1 9.1 5.4 10 0Z";
const FA = "۰۱۲۳۴۵۶۷۸۹";

/* sparkles: (kind, size, x, y, rotation, color, drift x, drift y, extra delay) — origin = left end of the text */
const FX = [
  ["s", 14, -30, 15, 40, "#5fdc95", -4, 4, 0],
  ["s", 8, -14, -17, -30, "#13a457", -2, -5, 30],
  ["d", 7, -4, -21, 0, "#c3f23c", 1, -6, 20],
  ["d", 5, -40, -6, 0, "#9be7bf", -5, -3, 60],
  ["s", 10, -46, 10, 25, "#b8f0cf", -6, 5, 40],
  ["d", 4, -22, 24, 0, "#13a457", -2, 5, 10],
  ["s", 6, -50, -17, -20, "#13a457", -5, -4, 80],
  ["d", 6, -2, 22, 0, "#c3f23c", 0, 6, 50],
  ["d", 3, -33, -24, 0, "#5fdc95", -3, -6, 90],
  ["s", 11, -8, -28, 15, "#d4f7a8", 1, -7, 70],
];

/* ---------------------------------------------------------------- savings line */
/** The text is never split, so Persian letters keep their joins: every letter is animated through its
 *  own full copy of the text, clipped to that letter (measured with a Range) and scaled around it. */
export function Profit({ amount, isNew, start, size, onDone }) {
  const words = `${formatPrice(amount)} ${isNew ? "تومان سود!" : "تومان سود"}`;
  const ref = useRef(null);
  const [sl, setSl] = useState(null);
  useLayoutEffect(() => {
    let alive = true;
    const measure = () => {
      const el = ref.current;
      if (!alive || !el || !el.firstChild) return;
      const box = el.getBoundingClientRect();
      const r = document.createRange();
      const out = [];
      for (let i = 0; i < words.length; i++) {
        if (words[i] === " ") continue;
        r.setStart(el.firstChild, i); r.setEnd(el.firstChild, i + 1);
        const rc = r.getBoundingClientRect();
        if (rc.width > 0) out.push([rc.left - box.left, rc.right - box.left]);
      }
      out.sort((a, b) => b[0] - a[0]);                 // right → left
      setSl({ w: box.width, list: out });
    };
    measure();
    if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(measure);
    return () => { alive = false; };
  }, [words]);
  const n = sl ? sl.list.length - 1 : 0;
  return (
    <span className={`bs-profit${isNew ? " bs-profit--new" : ""}${size === "small" ? " bs-profit--sm" : ""}`} style={{ "--n": n, "--start": start }}>
      <span className="bs-profit__base" ref={ref}>{words}</span>
      {sl && (
        <span aria-hidden="true">
          {sl.list.map(([l, r], i) => (
            <span key={i} className="bs-profit__sl" onAnimationEnd={i === n && onDone ? onDone : undefined} style={{ "--i": i, "--l": `${l}px`, "--r": `${sl.w - r}px`, "--cx": `${(l + r) / 2}px` }}>{words}</span>
          ))}
        </span>
      )}
      {sl && (
        <span className="bs-fx" aria-hidden="true">
          {FX.map(([k, z, x, y, r, c, dx, dy, d], i) => (
            <i key={i} className={k === "d" ? "dot" : undefined}
              style={{ "--z": `${z}px`, "--x": `${x}px`, "--y": `${y}px`, "--r": `${r}deg`, "--c": c, "--dx": `${dx}px`, "--dy": `${dy}px`, "--d": `${d}ms` }}>
              {k === "s" && <svg viewBox="0 0 20 20" aria-hidden="true"><path d={STAR} fill="currentColor" /></svg>}
            </i>
          ))}
        </span>
      )}
    </span>
  );
}

/* ---------------------------------------------------------------- odometers */
let DIGW = null;   // advance of each digit / the separator, Digikala Bold 19px
function digitWidths() {
  if (DIGW) return DIGW;
  try {
    const ctx = document.createElement("canvas").getContext("2d");
    ctx.font = '700 19px "Digikala"';
    const w = [...FA].map((d) => Math.round(ctx.measureText(d).width * 100) / 100);
    const sep = Math.round(ctx.measureText("٬").width * 100) / 100;
    if (document.fonts?.check?.('700 19px "Digikala"')) DIGW = { w, sep };
    return { w, sep };
  } catch { return { w: Array(10).fill(10), sep: 4 }; }
}

const REPS = 12;                       // each column: ۰–۹ repeated, moved with translateY
const STRIP = Array.from({ length: REPS * 10 }, (_, i) => FA[i % 10]).join("\n");

/**
 * Total that rolls like a mechanical counter: a column's position follows the whole value at its place
 * (thousands column = value ÷ 1000), so a rise always rolls up and a drop always rolls down
 * (as in the prototype). Columns are as wide as the digit they show; leading columns collapse.
 */
function TotalOdo({ value, maxValue }) {
  const places = [];
  for (let p = 1; p <= Math.max(maxValue, value, 1); p *= 10) places.unshift(p);
  const cols = useRef([]);              // DOM strips (high → low)
  const st = useRef(null);              // { k: [...], pos: [...] }
  const [, force] = useState(0);
  useEffect(() => {                      // widths again once the font is in
    if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => { DIGW = null; force((x) => x + 1); });
  }, []);
  const ks = places.map((p) => Math.floor(value / p));
  useLayoutEffect(() => {
    const prev = st.current;
    const pos = places.map((p, j) => {
      const k = ks[j], d = k % 10;
      if (!prev) return d + 50;
      const ok = prev.k[j], od = ok % 10, dk = k - ok;
      let steps = 0;
      if (dk !== 0) steps = Math.abs(dk) < 100 ? dk : dk > 0 ? (d - od + 10) % 10 : -((od - d + 10) % 10);
      let from = prev.pos[j];
      const target = from + steps;
      const el = cols.current[j];
      if (el && (target < 0 || target > REPS * 10 - 1)) {        // out of the strip: jump to the same digit elsewhere first
        from = steps > 0 ? od : od + (REPS - 1) * 10;
        el.style.transition = "none";
        el.style.transform = `translateY(${-from * 30}px)`;
        void el.offsetHeight;
        el.style.transition = "";
        return from + steps;
      }
      return target;
    });
    pos.forEach((p, j) => { const el = cols.current[j]; if (el) el.style.transform = `translateY(${-p * 30}px)`; });
    st.current = { k: ks, pos };
  });
  const { w, sep } = digitWidths();
  const out = [];
  places.forEach((p, j) => {
    const shown = value >= p || p === 1;
    out.push(
      <span key={`c${p}`} className="bs-odo__col" style={{ "--w": `${shown ? w[ks[j] % 10] : 0}px`, opacity: shown ? 1 : 0 }}>
        <span className="bs-odo__strip" ref={(el) => (cols.current[j] = el)}>{STRIP}</span>
      </span>
    );
    const rest = places.length - 1 - j;                       // digits to the right of this column
    if (rest > 0 && rest % 3 === 0) {
      const on = value >= p;
      out.push(<span key={`s${p}`} className="bs-odo__sep" style={{ "--w": `${on ? sep : 0}px`, opacity: on ? 1 : 0 }}>٬</span>);
    }
  });
  return <b className="bs-total bs-odo" aria-label={formatPrice(value)}>{out}</b>;
}

function QtyOdo({ n, max }) {
  const strip = Array.from({ length: max }, (_, i) => toFa(i + 1)).join("\n");
  return (
    <span className="bs-odo bs-qtyodo" aria-hidden="true">
      <span className="bs-odo__col"><span className="bs-odo__strip" style={{ transform: `translateY(${-(n - 1) * 32}px)` }}>{strip}</span></span>
    </span>
  );
}

function Icon({ d, color = "#000" }) {
  return (
    <svg className="bs-counter__icon" width="24" height="24" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d={d} fill={color} /></svg>
  );
}

function FootPrice({ product, n, isNew, start }) {
  const t = tierOf(n);
  let max = 0;
  for (let i = 1; i <= (product.maxQuantity ?? 10); i++) max = Math.max(max, totalFor(product, i));
  return (
    <div className="bs-price">
      <div className="bs-final">
        <div className="bs-finalRow">
          <TotalOdo value={totalFor(product, n)} maxValue={max} />
          <svg className="bs-toman" width="14" height="9" viewBox="0 3.5 14 9" role="img" aria-label="تومان"><path fill="#000" d={TOMAN_LG} /></svg>
        </div>
        <span className="bs-highlight" aria-hidden="true" />
      </div>
      {/* one savings line per tier: within 3+ the same element stays, so it doesn't replay */}
      <Profit key={`${t}-${isNew}`} amount={savingsFor(product, t)} isNew={isNew} start={start} />
    </div>
  );
}

/* ---------------------------------------------------------------- the sheet */
const load = (k, d, ok) => { try { const v = localStorage.getItem(k); return ok.includes(v) ? v : d; } catch { return d; } };

export function BundleSheet({ open, product, onClose, onAdd }) {
  const max = Math.max(product?.maxQuantity ?? 10, TIERS);
  const [n, setN] = useState(1);
  const [first, setFirst] = useState(true);       // first look: the opening sweep waits a little longer
  const [design, setDesign] = useState(() => load("jet.bundle.design", "new", ["new", "old"]));
  const [badge, setBadge] = useState(() => load("jet.bundle.badge", "fixed", ["fixed", "grow"]));
  const [settings, setSettings] = useState(false);
  const [openKey, setOpenKey] = useState(0);
  const rowRef = useRef(null);
  const sheetRef = useRef(null);
  const anim = useRef(0);
  const isNew = design === "new";
  // opening: render closed first, then slide in on the next frames (the sheet mounts with the product)
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!open) { setShown(false); return; }
    let r2 = 0;
    const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => setShown(true)); });
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); };
  }, [open, product]);

  useEffect(() => { try { localStorage.setItem("jet.bundle.design", design); localStorage.setItem("jet.bundle.badge", badge); } catch { /* private mode */ } }, [design, badge]);

  // every opening starts at x۱ with the row at its start
  useLayoutEffect(() => {
    if (!open) return;
    setN(1); setFirst(true); setSettings(false); setOpenKey((k) => k + 1);
    const row = rowRef.current;
    if (row) { cancelAnimationFrame(anim.current); row.scrollLeft = 0; }
    const t = setTimeout(() => sheetRef.current?.focus({ preventScroll: true }), 60);
    return () => clearTimeout(t);
  }, [open, product]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") (settings ? setSettings(false) : onClose()); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, settings, onClose]);

  /* card row glide (0.48s, ease-out): x۱ → row start, x۲ → centred, last card → row end */
  const stop = () => { if (anim.current) { cancelAnimationFrame(anim.current); anim.current = 0; } };
  const glideTo = (k) => {
    const row = rowRef.current;
    if (!row) return;
    const maxS = row.scrollWidth - row.clientWidth;
    if (maxS <= 0) return;
    const rtl = getComputedStyle(row).direction === "rtl";
    const lo = rtl ? -maxS : 0, hi = rtl ? 0 : maxS;
    let to;
    if (k === 1) to = rtl ? hi : lo;
    else if (k === TIERS) to = rtl ? lo : hi;
    else {
      const r = row.getBoundingClientRect(), c = row.querySelector(`.bs-qcard--${k}`).getBoundingClientRect();
      to = Math.min(hi, Math.max(lo, row.scrollLeft + (c.left + c.width / 2) - (r.left + r.width / 2)));
    }
    stop();
    const from = row.scrollLeft, d = to - from;
    if (Math.abs(d) < 1) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { row.scrollLeft = to; return; }
    const t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / 480);
      row.scrollLeft = from + d * (1 - Math.pow(1 - t, 3));
      anim.current = t < 1 ? requestAnimationFrame(step) : 0;
    };
    anim.current = requestAnimationFrame(step);
  };
  const choose = (v) => {
    const next = Math.min(Math.max(v, 1), isNew ? max : TIERS);
    setFirst(false);
    setN(next);
    glideTo(tierOf(next));
  };
  const onCard = (q) => (q === TIERS && n >= TIERS ? (setFirst(false), glideTo(TIERS)) : choose(q));   // last card keeps a count above 3
  useEffect(() => { if (!isNew && n > TIERS) setN(TIERS); }, [isNew, n]);

  const add = () => onAdd?.(n);

  if (!product) return null;
  const t = tierOf(n);
  const cards = tiers(product);
  const start = first ? ".9s" : ".2s";
  const title = [product.title, product.supportingText].filter(Boolean).join(" - ");

  return (
    <div
      className={`bs${shown ? " is-open" : ""}${isNew ? " bs--new" : " bs--old"}${badge === "grow" && n <= TIERS ? " bs--grow" : ""}${settings ? " bs--set" : ""}`}
      aria-hidden={!open || undefined}
      inert={open ? undefined : true}
    >
      <div className="bs__scrim" onClick={onClose} />
      <div className="bs__wrap">
        <section className="bs__sheet" role="dialog" aria-modal="true" aria-labelledby="bs-title" tabIndex={-1} ref={sheetRef}>
          <header className="bs__nav">
            <h1 className="bs__title" id="bs-title" onClick={() => setSettings(true)}>{title}</h1>
            <button className="pdp-close" type="button" aria-label="بستن" onClick={onClose}>
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill="#000" d={CLOSE} /></svg>
            </button>
          </header>

          <div className="bs__content">
            <div className="bs__heading"><h2 className="bs__htitle">انتخاب تعداد</h2></div>
            <div className="bs__scroller" ref={rowRef} onTouchStart={stop} onPointerDown={stop} onWheel={stop}>
              <div className="bs__track">
                {cards.map(({ q, price, percent }) => {
                  const last = q === TIERS;
                  const sel = t === q;
                  return (
                    <div key={q} className={`pcard pcard--white bs-qcard bs-qcard--${q}${sel ? " is-sel" : ""}`} onTouchStart={() => {}}>
                      <button type="button" className="bs-qcard__hit" aria-label={`${last ? "بیشتر از " : ""}${toFa(q)} عدد`} aria-pressed={sel} onClick={() => onCard(q)} />
                      <div className="pcard__media">
                        <Thumbnail src={product.image} alt="" />
                        {last && isNew ? (
                          <span className="bs-bundle bs-bundle--more" aria-hidden="true"><span>بیشتر از</span><b>x{toFa(q)}</b></span>
                        ) : (
                          <span className="bs-bundle" aria-hidden="true">x{toFa(q)}</span>
                        )}
                        {percent > 0 && <DiscountBadge className="pcard__discount" percent={percent} />}
                      </div>
                      <div className="pcard__text">
                        <div className="bs-qcard__title">
                          <span>{toFa(last ? Math.max(n, TIERS) : q)}</span>
                          <svg className="bs-qcard__x" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d={X_ICON} fill="#000" /></svg>
                          <span>{product.bundle?.unit}</span>
                        </div>
                        <Price direction="rtl" finalPrice={price} previousPrice={product.previousPrice} hasDiscount={!!product.previousPrice} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {isNew ? (
            <div className="bs__foot" key={`new-${openKey}`}>
              <div className="bs__priceRow"><div className="bs__priceCol"><FootPrice product={product} n={n} isNew start={start} /></div></div>
              <div className="bs__fab bs__fab--new">
                <div className="bs-counter" aria-label={`تعداد ${toFa(n)}`}>
                  <button type="button" className="bs-counter__btn" onClick={() => choose(n - 1)} disabled={n <= 1} aria-label="کم کردن"><Icon d={MINUS} color={n <= 1 ? "#bdbdbd" : "#000"} /></button>
                  <span className="bs-counter__quantity"><QtyOdo n={n} max={max} /></span>
                  <button type="button" className="bs-counter__btn" onClick={() => choose(n + 1)} disabled={n >= max} aria-label="افزایش"><Icon d={PLUS} color={n >= max ? "#bdbdbd" : "#000"} /></button>
                </div>
                <button className="bs-cart" type="button" onClick={add}><span>افزودن به سبد</span></button>
              </div>
            </div>
          ) : (
            <div className="bs__fab bs__fab--old" key={`old-${openKey}`}>
              <div className="bs__priceCol"><FootPrice product={product} n={n} isNew={false} start={start} /></div>
              <button className="bs-cart" type="button" onClick={add}><span>افزودن به سبد</span></button>
            </div>
          )}
        </section>
      </div>

      {/* settings (tap the sheet title) */}
      <div className="bs-set" inert={settings ? undefined : true}>
        <div className="bs-set__scrim" onClick={() => setSettings(false)} />
        <section className="bs-set__sheet" role="dialog" aria-label="تنظیمات">
          <header className="bs__nav">
            <h2 className="bs__title" style={{ cursor: "default" }}>تنظیمات</h2>
            <button className="pdp-close" type="button" aria-label="بستن" onClick={() => setSettings(false)}>
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill="#000" d={CLOSE} /></svg>
            </button>
          </header>
          <div className="bs-set__group">
            <div className="bs-set__label">دیزاین</div>
            <button type="button" className={`bs-opt${isNew ? " is-on" : ""}`} onClick={() => { setDesign("new"); setFirst(false); }}><span className="bs-opt__radio" /><span>همراه کانتر</span><span className="bs-opt__hint">پیش‌فرض</span></button>
            <button type="button" className={`bs-opt${!isNew ? " is-on" : ""}`} onClick={() => { setDesign("old"); setFirst(false); }}><span className="bs-opt__radio" /><span>بدون کانتر</span></button>
          </div>
          <div className={`bs-set__group bs-set__group--badge${isNew ? "" : " is-off"}`}>
            <div className="bs-set__label">برچسب کارت آخر</div>
            <button type="button" className={`bs-opt${badge === "fixed" ? " is-on" : ""}`} onClick={() => setBadge("fixed")}><span className="bs-opt__radio" /><span>ثابت</span><span className="bs-opt__hint">پیش‌فرض</span></button>
            <button type="button" className={`bs-opt${badge === "grow" ? " is-on" : ""}`} onClick={() => setBadge("grow")}><span className="bs-opt__radio" /><span>متغیر</span></button>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- host */
const Ctx = createContext(null);
/** open(product, onAdd(count)) — or null outside a host */
export const useBundleSheet = () => useContext(Ctx);

export function BundleSheetHost({ containerRef, children }) {
  const [state, setState] = useState({ open: false, product: null });
  const cb = useRef(null);
  const timer = useRef(0);
  const [target, setTarget] = useState(null);
  useEffect(() => { setTarget(containerRef?.current || null); }, [containerRef]);
  const [api] = useState(() => ({
    open: (product, onAdd) => { clearTimeout(timer.current); cb.current = onAdd; setState({ open: true, product }); },
  }));
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);
  const add = useCallback((count) => {
    const fn = cb.current;
    setState((s) => ({ ...s, open: false }));
    timer.current = setTimeout(() => fn?.(count), 200);   // the card's counter opens as the sheet slides away
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <Ctx.Provider value={api}>
      {children}
      {target && createPortal(<BundleSheet open={state.open} product={state.product} onClose={close} onAdd={add} />, target)}
    </Ctx.Provider>
  );
}

export default BundleSheet;
