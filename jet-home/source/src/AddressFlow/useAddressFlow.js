import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createAddressPicker } from "./picker";
import { enter, fold, fadeLineOut, lineRoll, bump } from "./askMotion";
import { setDeliveryAddress, registerAddressFlow } from "./deliveryAddress";

/**
 * useAddressFlow — mounts the address picker over the home (homeRef) and runs the home's side of it:
 * the «تحویل به …؟» card (ask), the «تحویل به» line's text (addr) and their motion.
 * The address is the app's one delivery address (deliveryAddress.js) and the flow is the app's one address flow:
 * other pages (useAddressAsk) show the same card over themselves when their «تحویل به» line is tapped. The page
 * showing the card is the flow's «surface»: the card, its line and the picker (whose root moves onto that page,
 * growing out of — and landing back in — that page's card or line) all belong to it.
 *  returns { ask, addr, cardRef, card: { onPick, onAdd, onMgr }, onLine }
 *  flags   { jam, recipient, quickChip } — usability-test switches (settings sheet)
 */
export function useAddressFlow(homeRef, scrollerRef, { cardless = false, flags = {} } = {}) {
  const [ask, setAsk] = useState(null);
  const [addr, setAddr] = useState(null);
  const cardRef = useRef(null);
  const apiRef = useRef(null);
  const toHomeRef = useRef(() => false);   /* makes the home the surface again (true if it wasn't) */
  const onSurfRef = useRef(() => {});      /* keeps the picker on the current surface */
  const fromLineRef = useRef(false);       /* the picker was opened from the (collapsed) line: it grows out of, and lands back in, the line */
  const askRef = useRef(null);
  askRef.current = ask;
  const pendingEnter = useRef(false);
  const cardlessRef = useRef(cardless);
  cardlessRef.current = cardless;

  // every other «تحویل به» line shows the same address
  useEffect(() => { if (addr) setDeliveryAddress(addr); }, [addr]);

  // the card's entrance runs once it is in the DOM
  /* before the first paint of the card, so it never shows a frame at full size */
  useLayoutEffect(() => {
    if (pendingEnter.current && cardRef.current) { pendingEnter.current = false; enter(cardRef.current); }
  });

  /* the card's taps act on the page showing it */
  const card = useMemo(() => ({
    onPick: (id) => { onSurfRef.current(); fromLineRef.current = false; apiRef.current?.fromHome({ t: "pick", id }); },
    onAdd: () => { onSurfRef.current(); fromLineRef.current = false; apiRef.current?.fromHome({ t: "open", add: 1 }); },
    onMgr: () => { onSurfRef.current(); fromLineRef.current = false; apiRef.current?.fromHome({ t: "mgr" }); },
  }), []);

  useEffect(() => {
    const home = homeRef.current;
    if (!home) return;
    const root = document.createElement("div");
    root.className = "af";
    home.appendChild(root);
    const homeSurf = {
      el: () => home, scroller: () => scrollerRef.current, card: () => cardRef.current, ask: () => askRef.current,
      setAsk, queueEnter: () => { pendingEnter.current = true; }, cardless: () => cardlessRef.current,
    };
    let surf = homeSurf;
    const host = () => { const el = surf.el(); if (el && root.parentNode !== el) el.appendChild(root); };
    /* the card and the picker go to another page: the page that was showing the card drops it (it is off screen) */
    const switchTo = (s) => {
      if (s === surf) { host(); return false; }
      if (surf.ask()) surf.setAsk(null);
      surf = s; host(); return true;
    };
    toHomeRef.current = () => switchTo(homeSurf);
    onSurfRef.current = host;
    const rel = (r, o) => ({ l: r.left - o.left, t: r.top - o.top, r: r.right - o.left, b: r.bottom - o.top, w: r.width, h: r.height });
    const foldNow = (id, delay, isTitle) => { const s = surf; fold(s.card(), s.el(), id, delay, isTitle, () => s.setAsk(null)); };
    const askAgain = (d) => {
      const at = surf, s = at.scroller(), t0 = Date.now();
      const go = () => { if (surf !== at) return; at.setAsk({ ...d }); if (d.line) setAddr(d.line); fadeLineOut(at.el()); at.queueEnter(); };
      if (s && s.scrollTop > 2) {
        try { s.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { s.scrollTop = 0; }
        const wait = () => { if (s.scrollTop <= 1 || Date.now() - t0 > 700) { s.scrollTop = 0; requestAnimationFrame(go); } else requestAnimationFrame(wait); };
        wait();
      } else go();
    };
    const handle = (m) => {
      switch (m.t) {
        case "ask": surf.setAsk({ ...m }); if (m.line) setAddr(m.line); break;
        case "noask": foldNow(null, 0, false); break;
        case "drop": surf.setAsk(null); if (m.title != null) setAddr(m.title); break;
        case "askIn": if (surf.card()) enter(surf.card()); else surf.queueEnter(); break;
        case "reask": askAgain(m); break;
        case "title":
          setAddr(m.title);
          if (m.roll && surf.ask() && surf.card()) foldNow(m.id, m.delay || 0, true);
          else if (m.roll) { const el = surf.el(); requestAnimationFrame(() => { lineRoll(el); bump(el); }); }
          break;
        case "bump": bump(surf.el(), m.dur); break;
        default:
      }
    };
    const HOME = {
      msg: handle,
      /* the card while it's up, else the visible «تحویل به» line; ln = the line even while the card hides it */
      rect() {
        const o = root.getBoundingClientRect(), el = surf.el();
        if (!el) return null;
        const lines = [...el.querySelectorAll(".sh__locBtn, .top-nav__location")];
        const shown = (n) => { const r = n.getBoundingClientRect(); return r.width && r.height && getComputedStyle(n.closest(".sh__loc") || n).opacity !== "0"; };
        const vis = lines.find(shown), any = lines.find((n) => n.getBoundingClientRect().width);
        const c = surf.ask() && !surf.cardless() && !(fromLineRef.current && vis) ? surf.card() : null;
        const b = c || vis || any;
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
    const onDown = (e) => { if (e.target && e.target.closest && e.target.closest(OPENERS) && !api.open && surf === homeSurf) api.wake(); };
    home.addEventListener("pointerdown", onDown, { capture: true, passive: true });
    const unreg = registerAddressFlow({
      /* another page's «تحویل به» line: the card, over that page */
      ask(s) { if (api.open) return; switchTo(s); fromLineRef.current = false; api.fromHome({ t: "ask" }); },
      /* that page's line while it is scrolled (collapsed header): the map picker, straight out of the line */
      open(s) { if (api.open) return; switchTo(s); fromLineRef.current = true; api.fromHome({ t: "open", direct: 1 }); },
      /* that page goes away: the home is the surface again */
      leave(s) { if (surf === s && !api.open) switchTo(homeSurf); },
      /* a press on that page's card ＋ / «آدرس‌های من» */
      wake(s, take) { if (api.open) return; if (take) switchTo(s); if (surf === s) { host(); api.wake(); } },
      card,
    });
    return () => { unreg(); cancelAnimationFrame(r); home.removeEventListener("pointerdown", onDown, { capture: true }); api.destroy(); root.remove(); apiRef.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const api = apiRef.current;
    if (!api) return;
    api.setJam(!!flags.jam);
    api.setFeat("recipient", flags.recipient !== false);
    api.setFeat("quickChip", !!flags.quickChip);
  }, [flags.jam, flags.recipient, flags.quickChip]);

  /* the home's line: scrolled (collapsed header) → the map picker straight out of the line; at the top → the card
     (if another page had the card, the home takes it back, and shows it again while unanswered) */
  const onLine = useMemo(() => () => {
    const api = apiRef.current;
    if (!api || api.open) return;
    const moved = toHomeRef.current();
    const home = homeRef.current, collapsed = !!(home && home.querySelector(".sh.is-collapsed"));
    fromLineRef.current = collapsed;
    if (collapsed && !cardlessRef.current) { api.fromHome({ t: "open", direct: 1 }); return; }
    if ((moved || !askRef.current) && api.asking && !cardlessRef.current) { api.fromHome({ t: "ask" }); return; }
    api.fromHome({ t: "open", direct: cardlessRef.current ? 1 : 0 });
  }, []);
  return { ask, addr, cardRef, card, onLine };
}
