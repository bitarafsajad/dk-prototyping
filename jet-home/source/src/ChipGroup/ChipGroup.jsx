import { useRef, useState } from "react";
import "../shared/surface.css";
import "./ChipGroup.css";

/**
 * Chip — pill on the action surface (#F5F5F5, 1px #D6D6D6, white inner shadow).
 *  size      "medium" 44 tall, min 80, 15/24 (Figma 4070:14413)
 *            "large"  48 tall (the list pages' filter chips, Figma Vendor-Page 4100:2566)
 *            "small"  32 tall, 6 + 6 padding, 13/20 (Recent Search Chip, Figma 865:43380)
 *  selected  2px black stroke, no glow (omit it for an action chip — no tab role then)
 *  pop       appear with the Chip - Pop motion (Foundation 263:2) after `delay` ms
 *  image     { src, box = 32, scale = 1, flip } — a 32×32 picture before the text (on the right):
 *            chip padding 8, text 8 either side (Figma 4100:2599). `box` crops it to a centred
 *            square of that size, `scale` sizes the picture inside the box, `flip` mirrors it.
 */
export function ChipImage({ src, box = 32, scale = 1, flip = false }) {
  const s = Math.round(box * scale * 100) / 100;
  return (
    <span className="chip__img" aria-hidden="true">
      <span className="chip__imgBox" style={{ width: `${box}px`, height: `${box}px` }}>
        <img src={src} alt="" draggable="false" style={{ width: `${s}px`, height: `${s}px`, transform: flip ? "scaleX(-1)" : undefined }} />
      </span>
    </span>
  );
}
export function Chip({ selected, size = "medium", image, pop = false, delay = 0, children, onClick, className = "", style, ...rest }) {
  const tab = selected !== undefined;
  return (
    <button
      type="button"
      role={tab ? "tab" : undefined}
      aria-selected={tab ? !!selected : undefined}
      className={`chip${size === "small" ? " chip--small" : size === "large" ? " chip--large" : ""}${image ? " chip--img" : ""}${selected ? " is-selected" : ""}${pop ? " chip--pop" : ""} ${className}`.trim()}
      style={pop ? { "--d": `${Math.round(delay)}ms`, ...style } : style}
      onClick={onClick}
      {...rest}
    >
      {image ? <><ChipImage {...image} /><span className="chip__text">{children}</span></> : children}
    </button>
  );
}

/* Chip - Pop: each chip waits a random 60–330ms, in shuffled order; the delay is kept per chip
   (by id) so a chip that stays on screen never pops twice */
const popDelay = () => 60 + Math.random() * 270;

/**
 * ChipGroup — a row of chips, 12 apart, padding 8 · 16, scrolls sideways (Figma 4070:14423).
 *  items [{ id, title, image? }], value (controlled) or defaultValue, onChange(id), label (aria)
 *  size        "medium" | "large" | "small"
 *  wrap        chips wrap onto more lines (12 apart both ways) instead of scrolling
 *  selectable  false → action chips (no selected state); onChange(id) still fires on tap
 *  pop         new chips pop in (Chip - Pop); `popBase` ms is added to every delay
 */
export default function ChipGroup({
  items = [],
  value,
  defaultValue,
  onChange,
  label,
  size = "medium",
  wrap = false,
  selectable = true,
  pop = false,
  popBase = 0,
  className = "",
}) {
  const [own, setOwn] = useState(defaultValue ?? items[0]?.id);
  const current = value ?? own;
  const pick = (id) => { setOwn(id); onChange?.(id); };
  const delays = useRef(new Map());
  const delayOf = (id) => {
    if (!delays.current.has(id)) delays.current.set(id, popBase + popDelay());
    return delays.current.get(id);
  };
  return (
    <div
      className={`chipgroup${wrap ? " chipgroup--wrap" : ""} ${className}`.trim()}
      role={selectable ? "tablist" : "list"}
      aria-label={label}
    >
      {items.map((c) => (
        <Chip
          key={c.id}
          size={size}
          image={c.image}
          selected={selectable ? current === c.id : undefined}
          pop={pop}
          delay={pop ? delayOf(c.id) : 0}
          {...(selectable ? null : { role: "listitem" })}
          onClick={() => (selectable ? pick(c.id) : onChange?.(c.id))}
        >
          {c.title}
        </Chip>
      ))}
    </div>
  );
}
