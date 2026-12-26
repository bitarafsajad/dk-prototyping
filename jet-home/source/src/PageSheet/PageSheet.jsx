import { useEffect, useRef, useState } from "react";
import CircleButton from "../CircleButton";
import { ARROW } from "../shared/icons";
import "./PageSheet.css";

/**
 * PageSheet — the frame of every pushed page (supermarket list, search):
 * black page (status bar), a white sheet with 32px top corners right under it, the page
 * scrolls inside the sheet, and a sticky TopNavigation at its top:
 *   bar    headerFrame 8 · 16 · 12 → [CircleButton back 52] 12 [bar content, e.g. SearchField]
 *   below  more sticky header content under the bar (chips, tabs …)
 * Like the home page, a 1px #DAD7D3 line shows under the header once the content scrolls
 * beneath it — driven by an IntersectionObserver on a 1px marker at the very top of the content
 * (exact at the top after momentum/bounce on iOS, and after coming back from another page).
 *  onBack, backLabel, bar, below, children, className, scrollerRef, scrollerProps
 *  overlay  a header of the page's own, laid over the scroller (not scrolled with it); with no
 *           bar and no below, the sticky TopNavigation (and its back button) is left out
 */
export default function PageSheet({
  onBack,
  backLabel = "بازگشت",
  bar,
  below,
  children,
  className = "",
  scrollerRef,
  scrollerProps,
  overlay,
}) {
  const [scrolled, setScrolled] = useState(false);
  const ownRef = useRef(null);
  const markRef = useRef(null);
  const setScroller = (el) => {
    ownRef.current = el;
    if (typeof scrollerRef === "function") scrollerRef(el);
    else if (scrollerRef) scrollerRef.current = el;
  };
  useEffect(() => {
    const root = ownRef.current, mark = markRef.current;
    if (!root || !mark || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting), { root, threshold: 0 });
    io.observe(mark);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`psheet ${className}`.trim()}>
      <div className="psheet__sheet">
        <div className="psheet__scroller" ref={setScroller} {...scrollerProps}>
          <i className="psheet__mark" ref={markRef} aria-hidden="true" />
          {(bar != null || below != null) && (
            <header className={`psheet__top${scrolled ? " is-scrolled" : ""}`}>
              <div className="psheet__bar">
                <CircleButton variant="outline" label={backLabel} onClick={onBack}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ARROW} fill="#000" /></svg>
                </CircleButton>
                {bar}
              </div>
              {below}
            </header>
          )}
          {children}
        </div>
        {overlay}
      </div>
    </div>
  );
}
