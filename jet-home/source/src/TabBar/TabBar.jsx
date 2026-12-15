import { useLayoutEffect, useRef, useState } from "react";
import "./TabBar.css";

/**
 * TabBar — text tabs with an underline (Figma tab 1570:13587), scrolls sideways.
 *  padding 12 · 16 0, 24 apart, items 40 tall (15/24), 1px #E8E8E8 line under the bar;
 *  selected: Prominent/Small 15/24 Bold black + 2px black underline; others Medium #737373
 *  The underline is one bar that slides (position + width) to the selected tab, and the
 *  selected tab is scrolled into view.
 *  items [{ id, title }], value (controlled) or defaultValue, onChange(id), label (aria)
 */
export default function TabBar({ items = [], value, defaultValue, onChange, label, className = "" }) {
  const [own, setOwn] = useState(defaultValue ?? items[0]?.id);
  const current = value ?? own;
  const barRef = useRef(null);
  const inkRef = useRef(null);
  const placed = useRef(false);
  useLayoutEffect(() => {
    const bar = barRef.current, ink = inkRef.current;
    const tab = bar && bar.querySelector(".tabbar__item.is-selected");
    if (!tab || !ink) return;
    const place = () => {
      ink.style.width = `${tab.offsetWidth}px`;
      ink.style.transform = `translate3d(${tab.offsetLeft}px, 0, 0)`;
    };
    if (!placed.current) {                       // first paint: in place, no slide
      ink.style.transition = "none"; place(); void ink.offsetWidth; ink.style.transition = "";
      placed.current = true;
    } else {
      place();
      const l = tab.offsetLeft, r = l + tab.offsetWidth;
      if (l < bar.scrollLeft + 16 || r > bar.scrollLeft + bar.clientWidth - 16) {
        tab.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    }
  }, [current, items]);
  return (
    <div ref={barRef} className={`tabbar ${className}`.trim()} role="tablist" aria-label={label}>
      {items.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          aria-selected={current === t.id}
          className={`tabbar__item${current === t.id ? " is-selected" : ""}`}
          onClick={() => { setOwn(t.id); onChange?.(t.id); }}
        >
          {t.title}
        </button>
      ))}
      <i ref={inkRef} className="tabbar__ink" aria-hidden="true" />
    </div>
  );
}
