import CircleButton from "../CircleButton";
import { ARROW, SEARCH } from "../shared/icons";
import "../shared/surface.css";
import "./VendorHeader.css";

/**
 * VendorHeader — store-page header over the cover (76 tall).
 *  At rest: a glass back button (white arrow) on the cover.
 *  docked (the sheet reached the top): a white bar drops in with a 1px line, the back button
 *  turns outline/black, the name + location rise in and a search pill (64 × 44) appears.
 *  name, address, docked, onBack, onSearch
 * The back button is `.vheader__back` — a page can ink it from a scroll timeline.
 */
export default function VendorHeader({ name, address, docked = false, onBack, onSearch, className = "" }) {
  return (
    <div className={`vheader${docked ? " is-docked" : ""} ${className}`.trim()}>
      <CircleButton variant="glass" className="vheader__back" label="بازگشت" onClick={onBack}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={ARROW} fill="currentColor" /></svg>
      </CircleButton>
      <div className="vheader__title" aria-hidden="true"><b>{name}</b><span>{address}</span></div>
      <CircleButton variant="glass" className="vheader__search" label="جستجو" onClick={onSearch} tabIndex={docked ? 0 : -1}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={SEARCH} fill="currentColor" /></svg>
      </CircleButton>
    </div>
  );
}
