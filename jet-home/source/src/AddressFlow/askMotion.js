/**
 * Motion of the «تحویل به …؟» card (port of the prototype's home/ask.js), on our HomePage DOM.
 *  enter(card)                    the card opens as a window out of the line's spot (52 → H), the content under it
 *                                 riding down with it; title, chips (one by one) and pin settle in
 *  fold(card, home, id, onDone)   card → «تحویل به» line: the question turns into the answer — «تحویل به» shrinks into
 *                                 the line's small label and the picked chip's title flies into the address
 *                                 (shared elements) while the card folds away; else a plain fold + roll.
 *  lineRoll(home) / bump(home)    the line's own little motions
 * Every step is guarded and a watchdog finishes the job, so the line always comes back.
 */
export const EASE = "cubic-bezier(.4,0,.2,1)", OUT = "cubic-bezier(.22,1,.36,1)";
export const GO = 500, FD = 400, H = 136, HB = 52;

const anim = (n, kf, o) => (n && n.animate ? n.animate(kf, o) : null);
/* one-shot on the home's own elements: cancelled once done, so nothing lingers */
const once = (n, kf, o) => { const a = anim(n, kf, o); if (a) a.addEventListener("finish", () => { try { a.cancel(); } catch (e) { /* gone */ } }); return a; };

/* the card opens as a window out of the line's spot: its clip grows down from the line's 52 to its full height on the
   sheet curve while everything under it rides down by the same amount (transforms only, no layout per frame); the
   title row settles in, then the chips one after another, then the map pin drops. Predictable: one curve, one
   direction, nothing pops. Cancelled on finish, and by fold(). */
export const OPEN = 560, OPEN_EASE = "cubic-bezier(.32,.72,0,1)";
export function enter(el) {
  if (!el || !el.animate) return;
  stopEnter(el);
  const A = [];
  const add = (a) => { if (a) A.push(a); };
  let reduce = false;
  try { reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { /* old engine */ }
  if (reduce) { add(anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "linear" })); el.__enter = A; return; }
  const cs = getComputedStyle(el), h = el.offsetHeight;
  const dy = h + (parseFloat(cs.marginTop) || 0) + (parseFloat(cs.marginBottom) || 0);   /* how far the content under it moves */
  const r = cs.borderTopLeftRadius || "24px";
  add(anim(el, [{ clipPath: `inset(0px 0px ${Math.max(0, h - HB)}px 0px round ${r})` }, { clipPath: `inset(0px 0px 0px 0px round ${r})` }], { duration: OPEN, easing: OPEN_EASE }));
  add(anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: "linear" }));
  const vh = innerHeight + 200;
  for (let n = el.nextElementSibling; n; n = n.nextElementSibling) {
    if (n.getBoundingClientRect().top - dy > vh) break;   /* off screen even before the move: nothing to see */
    add(anim(n, [{ translate: `0px ${-dy}px` }, { translate: "0px 0px" }], { duration: OPEN, easing: OPEN_EASE }));
  }
  add(anim(el.querySelector(".aq__top"), [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 320, delay: 70, easing: OUT, fill: "backwards" }));
  [...el.querySelectorAll(".aq__row > .chip, .aq__row > .aq__dv")].slice(0, 8).forEach((c, i) =>
    add(anim(c, [{ opacity: 0, transform: "translateY(10px) scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 380, delay: 150 + i * 40, easing: OUT, fill: "backwards" })));
  add(anim(el.querySelector(".aq__mp"), [{ opacity: 0, transform: "translateY(-8px)" }, { opacity: 0.6, transform: "none" }], { duration: 480, delay: 320, easing: "cubic-bezier(.34,1.3,.64,1)", fill: "backwards" }));
  A.forEach((a) => a.addEventListener("finish", () => { try { a.cancel(); } catch (e) { /* gone */ } }));
  el.__enter = A;
}
export function stopEnter(el) { if (el && el.__enter) { el.__enter.forEach((a) => { try { a.cancel(); } catch (e) { /* gone */ } }); el.__enter = null; } }

const lineEls = (home, q) => (home ? [...home.querySelectorAll(q)] : []);
export function fadeLineOut(home) {
  lineEls(home, ".sh:not(.is-collapsed) .sh__loc").forEach((l) => once(l, [{ opacity: 1 }, { opacity: 0 }], { duration: 100, easing: "ease-out" }));
}
function lineIn(home, withText) {
  lineEls(home, withText ? ".sh__label, .sh__address" : ".sh__label").forEach((l) =>
    once(l, [{ opacity: 0, transform: "translateY(4px)" }, { opacity: 1, transform: "none" }], { duration: withText ? 200 : 260, delay: l.classList.contains("sh__label") ? 40 : 0, easing: OUT, fill: "backwards" }));
}
export function lineRoll(home) {
  lineEls(home, ".sh__addressText, .top-nav__address").forEach((l) => once(l, [{ transform: "translateY(16px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, easing: OUT }));
}
export function bump(home, d) {
  const b = lineEls(home, ".sh__locBtn, .top-nav__location").find((n) => n.getBoundingClientRect().width);
  once(b, [{ transform: "scale(1)" }, { transform: "scale(1.05)" }, { transform: "scale(1)" }], { duration: d || 480, easing: "cubic-bezier(.34,1.56,.64,1)", delay: d ? 0 : 160 });
}
function ghost(text, font, r) {
  const g = document.createElement("p");
  g.className = "aq-ghost"; g.textContent = text;
  g.style.font = font + " Digikala,system-ui,sans-serif"; g.style.color = "#000";
  g.style.top = r.top + "px"; g.style.right = (innerWidth - r.right) + "px"; g.style.height = r.height + "px";
  document.body.appendChild(g);
  return g;
}

/** card → line. onDone() removes the card (the line is already showing the new title underneath). */
export function fold(el, home, id, delay, isTitle, onDone) {
  if (!el) { onDone(); return; }
  stopEnter(el);
  if (id != null) el.querySelectorAll(".aq__chip").forEach((c) => c.classList.toggle("is-selected", c.getAttribute("data-id") == id));
  setTimeout(() => {
    let done = 0, ghosts = [];
    const clear = () => { ghosts.forEach((g) => g && g.parentNode && g.remove()); ghosts = []; };
    const plain = () => {
      if (done) return; done = 1; clear(); onDone();
      if (!isTitle) return;
      try { lineIn(home, false); lineRoll(home); } catch (e) { /* guarded */ }
    };
    const shared = () => {
      if (done) return; done = 1; onDone();
      try { lineEls(home, ".sh__label, .sh__address").forEach((l) => once(l, [{ opacity: 0 }, { opacity: 1 }], { duration: 110, easing: "ease-out", fill: "backwards" })); } catch (e) { /* guarded */ }
      /* the real line comes in under the ghosts; then they go — the address one at once (pixel-identical), the label softly */
      setTimeout(() => {
        if (ghosts[0]) ghosts[0].remove();
        const g2 = ghosts[1];
        if (g2) { let f = null; try { f = anim(g2, [{ opacity: 1 }, { opacity: 0 }], { duration: 110, easing: "linear", fill: "forwards" }); } catch (e) { /* guarded */ } if (f) f.onfinish = () => g2.remove(); else g2.remove(); }
      }, 115);
    };
    setTimeout(() => { if (!done) plain(); }, 1400);   /* watchdog */
    try {
      const chip = id != null && el.querySelector(`.aq__chip[data-id="${id}"]`), tn = chip && chip.querySelector(".aq__tn");
      const tgt = home && home.querySelector('.home[data-mode="top"] .sh__addressText, .home[data-mode="top"].home .sh__addressText');
      /* the line is on screen in its open place: the home at its top, or another page (vlist-root, …) not collapsed */
      const homeTop = home && (home.classList.contains("home") ? home.getAttribute("data-mode") === "top" : !!home.querySelector(".sh:not(.is-collapsed) .sh__addressText"));
      const t0 = homeTop ? home.querySelector(".sh__addressText") : tgt;
      const cr = el.getBoundingClientRect(), s = tn && tn.getBoundingClientRect(), t = t0 && t0.getBoundingClientRect();
      const ok = !!(s && t && t.width && s.right <= cr.right && s.left >= cr.left + 8 && el.animate);
      const fd = anim(el, [{ height: H + "px", marginBottom: getComputedStyle(el).marginBottom }, { height: HB + "px", marginBottom: "0px" }], { duration: FD, easing: EASE, fill: "forwards" });
      if (!fd) { plain(); return; }
      fd.onfinish = () => (ok ? shared() : plain());
      if (!ok) { anim(el, [{ opacity: 1 }, { opacity: 1, offset: 0.55 }, { opacity: 0 }], { duration: FD, easing: "linear", fill: "forwards" }); return; }
      el.querySelectorAll(".aq__top > svg, .aq__tw, .aq__edit, .aq__mp, .aq__row, .aq__veil, .aq__shim, .aq__pshim").forEach((k) =>
        anim(k, [{ opacity: 1 }, { opacity: 0 }], { duration: 90, easing: "ease-out", fill: "forwards" }));   /* the card's content clears first */
      anim(el, [{ opacity: 1 }, { opacity: 1, offset: 0.55 }, { opacity: 0 }], { duration: FD, easing: "linear", fill: "forwards" });
      const g1 = ghost(tn.textContent, "700 15px/24px", t); ghosts[0] = g1; tn.style.visibility = "hidden";
      const sx = s.right - t.right, sy = (s.top + s.height / 2) - (t.top + t.height / 2);
      anim(g1, [{ transform: `translate(${sx}px,${sy}px)` }, { transform: "none" }], { duration: FD, easing: EASE, fill: "backwards" });
      const tq = el.querySelector(".aq__tq"), lb = homeTop ? home.querySelector(".sh__label") : null;
      const q = tq && tq.getBoundingClientRect(), l = lb && lb.getBoundingClientRect();
      if (q && l && l.width) {
        const g2 = ghost(tq.textContent, "700 19px/30px", q); ghosts[1] = g2; tq.style.visibility = "hidden";
        const k = 13 / 19, lx = l.right - q.right, ly = (l.top + l.height / 2) - (q.top + q.height / 2);
        anim(g2, [{ transform: "none", color: "#000" }, { transform: `translate(${lx}px,${ly}px) scale(${k})`, color: "#525252" }], { duration: FD, easing: EASE, fill: "forwards" });
      }
    } catch (err) { plain(); }
  }, delay || 0);
}
