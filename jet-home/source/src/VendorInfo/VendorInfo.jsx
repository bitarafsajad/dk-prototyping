import { useMemo } from "react";
import { STAR } from "../shared/icons";
import CouponSlider from "../CouponSlider";
import { DeliveryTimeBadge, DeliveryPriceBadge } from "./DeliveryBadge";
import "./VendorInfo.css";

const faNum = (v) => String(v).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
const enNum = (v) => Number(String(v).replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[^\d.]/g, ""));

/**
 * VendorInfo — store info card (Figma VendorInformation, Components 1950:1410).
 *  rating + reviews · delivery time · delivery fee, then (when there are offers) a soft divider
 *  and the CouponSlider. Card: white 80 % → 96 % gradient, 1px white inside stroke, radius 24.
 *  rate (number), reviews («۱۰۰۰+»), eta («۴۵ دقیقه»), fee («رایگان» or «۵۵٬۰۰۰»), plus, coupons [..]
 *  States: paid «۵۵٬۰۰۰ ت» · free (lime) · fast ≤ 30 min (red + lightning) · Plus (violet + icon).
 *  Without offers the card is 64px shorter (68 instead of 132).
 */
export default function VendorInfo({ rate = 4.6, reviews = "۱۰۰۰+", eta = "۴۰ دقیقه", fee = "رایگان", plus = false, coupons = [], className = "" }) {
  const info = useMemo(() => {
    const free = fee === "رایگان";
    return {
      rate: typeof rate === "number" ? faNum(rate) : rate,
      fast: enNum(eta) > 0 && enNum(eta) <= 30,
      free,
      plus: free && !!plus,
      fee: free ? "رایگان" : `${fee} ت`,
    };
  }, [rate, eta, fee, plus]);
  return (
    <div className={`vinfo ${className}`.trim()}>
      <div className="vinfo__row">
        <div className="vinfo__col">
          <span className="vinfo__rate">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d={STAR} fillRule="evenodd" clipRule="evenodd" fill="#000" /></svg>
            <span className="dlvbadge">{info.rate}</span>
          </span>
          <small>{reviews} نظر</small>
        </div>
        <i className="vinfo__vd" />
        <div className="vinfo__col">
          <DeliveryTimeBadge eta={eta} fast={info.fast} />
          <small>زمان ارسال</small>
        </div>
        <i className="vinfo__vd" />
        <div className="vinfo__col">
          <DeliveryPriceBadge fee={info.fee} free={info.free} plus={info.plus} />
          <small>هزینه ارسال</small>
        </div>
      </div>
      {coupons.length > 0 && (
        <>
          <span className="vinfo__hdiv"><i /></span>
          <CouponSlider coupons={coupons} />
        </>
      )}
    </div>
  );
}
