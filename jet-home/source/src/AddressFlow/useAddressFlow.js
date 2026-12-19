import { useEffect, useMemo, useRef, useState } from "react";
import { createAddressPicker } from "./picker";
import { enter, fold, fadeLineOut, lineRoll, bump } from "./askMotion";

/**
 * useAddressFlow — mounts the address picker over the home (homeRef) and runs the home's side of it:
 * the «تحویل به …؟» card (ask), the «تحویل به» line's text (addr) and their motion.
 *  returns { ask, addr, cardRef, card: { onPick, onAdd, onMgr }, onLine }
 *  flags   { jam, recipient, quickChip } — usability-test switches (settings sheet)
 */
export function useAddressFlow(homeRef, scrollerRef, { cardless = false, flags = {} } = {}) {
  const [ask, setAsk] = useState(null);
  const [addr, setAddr] = useState(null);
  const cardRef = useRef(null);
  const apiRef = useRef(null);
  const askRef = useRef(null);
  askRef.current = ask;
  const pendingEnter = useRef(false);
  const cardlessRef = useRef(cardless);
  cardlessRef.current = cardless;

  // the card's entrance runs once it is in the DOM
  useEffect(() => {
    if (pendingEnter.current && cardRef.current) { pendingEnter.current = false; enter(cardRef.current); }
  });

  useEffect(() => {
    const home = homeRef.current;
    if (!home) return;
    const root = document.createElement("div");
    root.className = "af";
    home.appendChild(root);
    const rel = (r, o) => ({ l: r.left - o.left, t: r.top - o.top, r: r.right - o.left, b: r.bottom - o.top, w: r.width, h: r.height });
    const foldNow = (id, delay, isTitle) => fold(cardRef.current, home, id, delay, isTitle, () => setAsk(null));
    const askAgain = (d) => {
      const s = scrollerRef.current, t0 = Date.now();
      const go = () => { setAsk({ ...d }); if (d.line) setAddr(d.line); fadeLineOut(home); pendingEnter.current = true; };
      if (s && s.scrollTop > 2) {
        try { s.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { s.scrollTop = 0; }
        const wait = () => { if (s.scrollTop <= 1 || Date.now() - t0 > 700) { s.scrollTop = 0; requestAnimationFrame(go); } else requestAnimationFrame(wait); };
        wait();
      } else go();
    };
    const handle = (m) => {
      switch (m.t) {
        case "ask": setAsk({ ...m }); if (m.line) setAddr(m.line); break;
        case "noask": foldNow(null, 0, false); break;
        case "drop": setAsk(null); if (m.title != null) setAddr(m.title); break;
        case "askIn": if (cardRef.current) enter(cardRef.current); else pendingEnter.current = true; break;
        case "reask": askAgain(m); break;
        case "title":
          setAddr(m.title);
          if (m.roll && askRef.current && cardRef.current) foldNow(m.id, m.delay || 0, true);
          else if (m.roll) requestAnimationFrame(() => { lineRoll(home); bump(home); });
          break;
        case "bump": bump(home, m.dur); break;
        default:
      }
    };
    const HOME = {
      msg: handle,
      /* the card while it's up, else the visible «تحویل به» line; ln = the line even while the card hides it */
      rect() {
        const o = root.getBoundingClientRect();
        const lines = [...home.querySelectorAll(".sh__locBtn, .top-nav__location")];
        const shown = (n) => { const r = n.getBoundingClientRect(); return r.width && r.height && getComputedStyle(n.closest(".sh__loc") || n).opacity !== "0"; };
        const vis = lines.find(shown), any = lines.find((n) => n.getBoundingClientRect().width);
        const card = askRef.current && !cardlessRef.current ? cardRef.current : null;
        const b = card || vis || any;
        if (!b) return null;
        const out = rel(b.getBoundingClientRect(), o);
        if (any) out.ln = rel(any.getBoundingClientRect(), o);
        return out;
      },
    };
    const api = createAddressPicker(root, HOME, flags);
    apiRef.current = api;
    const r = requestAnimationFrame(() => requestAnimationFrame(() => api.start()));
    /* press on the card's ＋ / «آدرس‌های من» or the «تحویل به» line → the picker gets ready during the press (api.wake) */
    const OPENERS = ".aq__edit, .aq__mgr, .sh__locBtn, .top-nav__location, .home__loc";
    const onDown = (e) => { if (e.target && e.target.closest && e.target.closest(OPENERS)) api.wake(); };
    home.addEventListener("pointerdown", onDown, { capture: true, passive: true });
    return () => { cancelAnimationFrame(r); home.removeEventListener("pointerdown", onDown, { capture: true }); api.destroy(); root.remove(); apiRef.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const api = apiRef.current;
    if (!api) return;
    api.setJam(!!flags.jam);
    api.setFeat("recipient", flags.recipient !== false);
    api.setFeat("quickChip", !!flags.quickChip);
  }, [flags.jam, flags.recipient, flags.quickChip]);

  const card = useMemo(() => ({
    onPick: (id) => apiRef.current?.fromHome({ t: "pick", id }),
    onAdd: () => apiRef.current?.fromHome({ t: "open", add: 1 }),
    onMgr: () => apiRef.current?.fromHome({ t: "mgr" }),
  }), []);
  const onLine = useMemo(() => () => apiRef.current?.fromHome({ t: "open", direct: cardlessRef.current ? 1 : 0 }), []);
  return { ask, addr, cardRef, card, onLine };
}
