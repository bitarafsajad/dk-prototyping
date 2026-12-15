import { LIGHTNING, PLUS } from "../shared/icons";

/** DeliveryTimeBadge — «۴۵ دقیقه»; fast (≤ 30 min) → red + lightning on a soft red pill. */
export function DeliveryTimeBadge({ eta, fast = false }) {
  return fast
    ? <span className="dlvbadge dlvbadge--fast">{eta}<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d={LIGHTNING} fill="#ED1944" /></svg></span>
    : <span className="dlvbadge">{eta}</span>;
}

/** DeliveryPriceBadge — «۵۵٬۰۰۰ ت»; free → lime «رایگان»; plus → violet «رایگان» + Plus icon. */
export function DeliveryPriceBadge({ fee, free = false, plus = false }) {
  if (plus) return <span className="dlvbadge dlvbadge--plus">{fee}<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d={PLUS} fill="#9747FF" /></svg></span>;
  return <span className={`dlvbadge${free ? " dlvbadge--free" : ""}`}>{fee}</span>;
}
