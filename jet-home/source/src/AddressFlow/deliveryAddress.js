import { useEffect, useState } from "react";

/**
 * deliveryAddress — the one «تحویل به» address of the app, and the one address flow behind every «تحویل به» line.
 * The home's address flow (useAddressFlow) owns both: it writes every change of the address here, and registers
 * itself so other pages (useAddressAsk) can show the same «تحویل به …؟» card over themselves.
 */
let line = null;
const subs = new Set();
let flow = null;

export function getDeliveryAddress() { return line; }
export function setDeliveryAddress(v) {
  if (!v || v === line) return;
  line = v;
  subs.forEach((f) => f(v));
}
export function useDeliveryAddress(fallback) {
  const [v, setV] = useState(line);
  useEffect(() => { subs.add(setV); setV(line); return () => { subs.delete(setV); }; }, []);
  return v ?? fallback;
}

/* the flow: { ask(surface), leave(surface), wake(), card: { onPick, onAdd, onMgr } } */
export function registerAddressFlow(f) { flow = f; return () => { if (flow === f) flow = null; }; }
export function addressFlow() { return flow; }
