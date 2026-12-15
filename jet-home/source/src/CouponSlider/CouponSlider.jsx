import { TICK, LOCK } from "../shared/icons";
import "./CouponSlider.css";

const fa = (v) => String(v).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

/** Coupon — 40 icon (artwork or picture + ✓ / 🔒 badge) + title (Prominent/xSmall) + note (Subtle/xSmall).
 *  coupon { art, kind: "art" | "pic", title, note, locked } — locked = dimmed, grey lock badge */
export function Coupon({ coupon: c }) {
  return (
    <div className={`cslider__slide${c.locked ? " is-locked" : ""}`}>
      <div className="cslider__ic">
        <img className={c.kind === "art" ? "art" : "pic"} src={c.art} alt="" />
        <svg width="19" height="19" viewBox="0 0 19 19" fill="none" aria-hidden="true">
          <circle cx="9.5" cy="9.5" r="8" fill={c.locked ? "#D6D6D6" : "#007F46"} stroke="white" strokeWidth="1.5" />
          {c.locked
            ? <path d={LOCK} fill="#525252" />
            : <path d={TICK} fillRule="evenodd" clipRule="evenodd" fill="white" />}
        </svg>
      </div>
      <div className="cslider__ct"><b>{c.title}</b><small>{c.note}</small></div>
    </div>
  );
}

/** Indicator — «1/n» + dots (brand red), animated in step with the slider (2 or 3 items). */
export function Indicator({ count }) {
  return (
    <div className="cindicator" aria-hidden="true">
      <span className="cindicator__n">
        <span className="cindicator__num">{Array.from({ length: count }, (_, i) => <b key={i}>{fa(i + 1)}</b>)}</span>
        <i>/</i><b>{fa(count)}</b>
      </span>
      <span className="cindicator__dots">{Array.from({ length: count }, (_, i) => <span key={i} />)}</span>
    </div>
  );
}

/**
 * CouponSlider — a store's offers, one at a time, sliding by themselves (CSS only):
 *  1 offer → still, no indicator · 2 → 3s each (6s loop, 1/2) · 3 → 3s each (9s loop, 1/3).
 *  The first slide is repeated at the end so the loop never jumps.
 *  coupons [{ id, art, kind, title, note, locked }] (up to 3)
 */
export default function CouponSlider({ coupons = [] }) {
  const slides = coupons.slice(0, 3);
  if (!slides.length) return null;
  return (
    <div className={`cslider cslider--${slides.length}`} aria-label="پیشنهادها">
      <div className="cslider__vp">
        <div className="cslider__track">
          {slides.map((c) => <Coupon key={c.id} coupon={c} />)}
          {slides.length > 1 && <div aria-hidden="true" className="cslider__clone"><Coupon coupon={slides[0]} /></div>}
        </div>
      </div>
      {slides.length > 1 && <Indicator count={slides.length} />}
    </div>
  );
}
