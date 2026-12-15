import { CHEVRON_DOWN } from "../shared/icons";
import "./ListHeading.css";

/**
 * ListHeading — list title + a small action (SectionHeading with «مرتب‌سازی», Figma 4070:15109).
 *  title (Prominent/Medium 19/30), actionLabel (13/20) + chevron-down 20, onAction
 *  padding 16 · 16 · 8, min-height 48 → 56 tall
 */
export default function ListHeading({ title, actionLabel = "مرتب‌سازی", onAction, as: Tag = "h2", className = "" }) {
  return (
    <div className={`lheading ${className}`.trim()}>
      <Tag className="lheading__title">{title}</Tag>
      {actionLabel && (
        <button type="button" className="lheading__action" onClick={onAction}>
          <span>{actionLabel}</span>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d={CHEVRON_DOWN} fill="#000" /></svg>
        </button>
      )}
    </div>
  );
}
