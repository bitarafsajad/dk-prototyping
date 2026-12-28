import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { enter } from "./askMotion";
import { addressFlow } from "./deliveryAddress";

/**
 * useAddressAsk — the home's «تحویل به …؟» card on another page (a list page, …). Tapping the page's «تحویل به» line
 * brings the card up in place of the line, as on the home: the page scrolls to the top, the line fades and the card
 * opens; a chip folds it back into the line; ＋ / «آدرس‌های من» open the address picker out of the card, over this page.
 * The flow behind it is the home's (useAddressFlow), so the address changes on every page at once.
 *  rootRef      the page's root (positioned, full size): hosts the picker while this page has the card
 *  scrollerRef  the page's scroller (brought to the top before the card opens)
 *  returns { ask, cardRef, card: { onPick, onAdd, onMgr }, onLine, onPointerDown }
 */
export function useAddressAsk(rootRef, scrollerRef) {
  const [ask, setAsk] = useState(null);
  const cardRef = useRef(null);
  const askRef = useRef(null);
  askRef.current = ask;
  const pendingEnter = useRef(false);

  /* before the first paint of the card, so it never shows a frame at full size */
  useLayoutEffect(() => {
    if (pendingEnter.current && cardRef.current) { pendingEnter.current = false; enter(cardRef.current); }
  });

  const surface = useMemo(() => ({
    el: () => rootRef.current, scroller: () => scrollerRef.current, card: () => cardRef.current, ask: () => askRef.current,
    setAsk, queueEnter: () => { pendingEnter.current = true; }, cardless: () => false,
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), []);
  useEffect(() => () => { const f = addressFlow(); if (f) f.leave(surface); }, [surface]);

  const card = useMemo(() => ({
    onPick: (id) => addressFlow()?.card.onPick(id),
    onAdd: () => addressFlow()?.card.onAdd(),
    onMgr: () => addressFlow()?.card.onMgr(),
  }), []);
  /* the line: scrolled (collapsed header) → the map picker straight out of the line; at the top → the card */
  const onLine = useMemo(() => () => {
    const root = rootRef.current, f = addressFlow();
    if (!f) return;
    if (root && root.querySelector(".sh.is-collapsed")) f.open(surface);
    else if (!askRef.current) f.ask(surface);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [surface]);
  /* a press on the card's ＋ / «آدرس‌های من» or the collapsed line: the picker gets ready during the press */
  const onPointerDown = useMemo(() => (e) => {
    const t = e.target && e.target.closest ? e.target : null;
    if (!t) return;
    if (t.closest(".aq__edit, .aq__mgr")) addressFlow()?.wake(surface);
    else if (t.closest(".sh.is-collapsed .sh__locBtn")) addressFlow()?.wake(surface, true);   /* the map picker is next */
  }, [surface]);
  return { ask, cardRef, card, onLine, onPointerDown };
}
