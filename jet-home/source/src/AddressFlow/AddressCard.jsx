import { useEffect, useRef } from "react";
import CircleButton from "../CircleButton";
import homeMap from "./assets/home_map.webp";
import "../ChipGroup/ChipGroup.css";
import "./AddressCard.css";

const PIN = "M11.99 2.00122C16.65 2.00122 20.5 5.72122 20.5 10.3212C20.5 12.6412 19.66 14.7912 18.27 16.6112C16.74 18.6212 14.85 20.3712 12.73 21.7512C12.24 22.0712 11.81 22.0912 11.27 21.7512C9.13 20.3712 7.25 18.6212 5.73 16.6112C4.34 14.7912 3.5 12.6312 3.5 10.3212C3.5 5.72122 7.34 2.00122 11.99 2.00122ZM11.99 7.78122C10.45 7.78122 9.19 9.05122 9.19 10.5812C9.19 12.1112 10.45 13.3312 11.99 13.3312C13.53 13.3312 14.8 12.1212 14.8 10.5812C14.8 9.04122 13.53 7.78122 11.99 7.78122Z";
const PLUS = "M18 10.5H13.5V6C13.5 5.17 12.83 4.5 12 4.5C11.17 4.5 10.5 5.17 10.5 6V10.5H6C5.17 10.5 4.5 11.17 4.5 12C4.5 12.83 5.17 13.5 6 13.5H10.5V18C10.5 18.83 11.17 19.5 12 19.5C12.83 19.5 13.5 18.83 13.5 18V13.5H18C18.83 13.5 19.5 12.83 19.5 12C19.5 11.17 18.83 10.5 18 10.5Z";   /* Assets «plus-fill» */
const MPIN = "M36 17.9965C36 26.276 30.4053 33.2581 22.7782 35.3505C21.6083 35.673 20.5658 36.3555 19.8759 37.3604L18.5335 39.3178C18.2785 39.6928 17.7235 39.6928 17.461 39.3178L16.1786 37.4504C15.4811 36.4305 14.4537 35.688 13.2613 35.358C5.0192 33.1231 -0.875472 25.1586 0.106974 16.0016C1.00692 7.72203 7.64406 1.0474 15.9236 0.117451C26.7905 -1.10498 36 7.37705 36 18.004V17.9965Z";
const CHEV = "M14.5 6.5 9 12l5.5 5.5";

/**
 * AddressCard — the home's «تحویل به …؟» card (prototype github.com/kamyaryp/address, Figma 1029:5489), in this kit:
 * a map-backed card under the search field with the question, an outline CircleButton (＋ → «افزودن آدرس جدید»)
 * and a row of Chips — the picker's own addresses (icon + title + «(neighbourhood)»), the selected one first and
 * 2px black — then «آدرس‌های من». Data comes from the address picker (askData); taps go back to it (onPick / onAdd /
 * onMgr). Motion (entrance, fold into the line) is askMotion.js, run by the home.
 *  data { word, title, chips: [{ id, title, dist, icon, w }], sel, mgr }
 */
export default function AddressCard({ data, elRef, onPick, onAdd, onMgr }) {
  const rowRef = useRef(null);
  const busy = useRef(false);
  const idle = useRef(0);
  const sync = () => {
    const el = elRef?.current, r = rowRef.current;
    if (!el || !r) return;
    const x = Math.abs(r.scrollLeft), m = r.scrollWidth - r.clientWidth;
    el.classList.toggle("s", x > 2);
    el.classList.toggle("e", x >= m - 2);
  };
  /* the chip row always comes back to its start: at once after an action on the card, softly 5 s after a hand scroll */
  const home = (smooth) => { clearTimeout(idle.current); const r = rowRef.current; if (!r || !r.scrollLeft) return; if (smooth) { try { r.scrollTo({ left: 0, behavior: "smooth" }); return; } catch (e) { /* old Safari */ } } r.scrollLeft = 0; sync(); };
  const onScroll = () => { sync(); clearTimeout(idle.current); idle.current = setTimeout(() => home(true), 5000); };
  useEffect(() => { busy.current = false; if (rowRef.current) rowRef.current.scrollLeft = 0; sync(); }, [data]);
  useEffect(() => () => clearTimeout(idle.current), []);
  if (!data) return null;

  const pick = (id, e) => {
    if (busy.current) return;
    busy.current = true;
    e.currentTarget.parentNode.querySelectorAll(".aq__chip").forEach((c) => c.classList.toggle("is-selected", c === e.currentTarget));
    onPick?.(id);
  };
  return (
    <div className="aq" ref={elRef} role="region" aria-label={data.title}>
      <span className="aq__map" style={{ backgroundImage: `url(${homeMap})` }} aria-hidden="true" />
      <span className="aq__wash" aria-hidden="true" />
      <span className="aq__shim" aria-hidden="true"><i /></span>
      <span className="aq__mp" aria-hidden="true">
        <span className="aq__ring" />
        <svg viewBox="0 0 36 39.6"><path fill="#ED1944" d={MPIN} /><circle cx="18" cy="18" r="7" fill="#fff" /></svg>
      </span>
      <div className="aq__top">
        <svg className="aq__pin" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={PIN} /></svg>
        <h2 className="aq__t">
          {data.word != null ? (<><span className="aq__tq">تحویل به</span> <span className="aq__tw">{data.word}؟</span></>) : data.title}
        </h2>
        <CircleButton size="medium" className="aq__edit" label="افزودن آدرس جدید" onClick={() => { if (busy.current) return; onAdd?.(); setTimeout(() => home(false), 220); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={PLUS} /></svg>
        </CircleButton>
      </div>
      <div className="aq__row" ref={rowRef} onScroll={onScroll}>
        {data.chips.map((c) => (
          <button key={c.id} type="button" className={`chip aq__chip${String(c.id) === String(data.sel) ? " is-selected" : ""}`} data-id={c.id} style={{ width: c.w }} onClick={(e) => pick(c.id, e)}>
            <span className="aq__ic" dangerouslySetInnerHTML={{ __html: c.icon }} />
            <span className="aq__tx"><span className="aq__tn">{c.title}</span><span className="aq__ts"> ({c.dist})</span></span>
          </button>
        ))}
        {data.mgr && (
          <>
            <span className="aq__dv" aria-hidden="true" />
            <button type="button" className="chip aq__mgr" onClick={() => { if (busy.current) return; onMgr?.(); setTimeout(() => home(false), 220); }}>
              <svg className="aq__mi" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={PIN} /></svg>
              <span className="aq__ml">{data.mgr}</span>
              <svg className="aq__mc" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={CHEV} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </>
        )}
      </div>
      <span className="aq__veil" aria-hidden="true" />
      <span className="aq__pshim" aria-hidden="true"><i /></span>
      <span className="aq__edge" aria-hidden="true" />
    </div>
  );
}
