import { CHEV } from "../shared/icons";
import { useLogoCover } from "../shared/logoCover";
import "./VendorHero.css";

/**
 * VendorHero — top of a store page: a cover tinted from the store's logo (blurred 5 × 5 sample
 * + 32 % brown overlay, 32px corners, as tall as the screen is wide, max 430), with the logo
 * (44, round), the name + chevron (Base/Medium) and the location under it (Subtle/Small), centred.
 *  name, address, logo
 *  uploaded     the logo is a user image → fill the circle
 *  inputId      a file input (hidden) on the logo: tap the logo to try another image
 *  onLogoFile   change handler for that input
 * Sits inside a container with container-type: inline-size (the cover height is 100cqw).
 */
export default function VendorHero({ name, address, logo, uploaded = false, inputId, onLogoFile }) {
  const cover = useLogoCover(logo);
  return (
    <>
      <div className="vhero__cover" style={cover ? { "--cover-bg": cover } : undefined} aria-hidden="true" />
      <div className="vhero">
        <label className="vhero__logo" title="تغییر لوگو">
          {inputId && <input id={inputId} type="file" accept="image/*" hidden onChange={onLogoFile} />}
          {logo && <img className={uploaded ? "up" : ""} src={logo} alt="" />}
        </label>
        <div className="vhero__txt">
          <span className="vhero__title">
            <span className="vhero__name">{name}</span>
            <svg className="vhero__chev" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <rect width="20" height="20" rx="10" fill="white" fillOpacity="0.12" />
              <path d={CHEV} fill="white" />
            </svg>
          </span>
          <span className="vhero__address">{address}</span>
        </div>
      </div>
    </>
  );
}
