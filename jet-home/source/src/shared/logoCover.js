import { useEffect, useState } from "react";

/* Cover gradient from the logo — same algorithm as the vendor service: the logo on white,
   Gaussian-blurred (σ = 134/390 of the side), sampled on a 5 × 5 grid and stretched;
   the 32 % brown overlay is in CSS. */
function blurSample(d, S, n, sig) {
  const R = Math.ceil(sig * 3), k = [];
  for (let i = -R; i <= R; i++) k.push(Math.exp((-i * i) / (2 * sig * sig)));
  const pts = [...Array(n)].map((_, i) => Math.round((i / (n - 1)) * (S - 1))), out = [];
  for (const y of pts) for (const x of pts) {
    const c = [0, 0, 0]; let ws = 0;
    for (let j = Math.max(-R, -y); j <= Math.min(R, S - 1 - y); j++) {
      const wy = k[j + R];
      for (let i = Math.max(-R, -x); i <= Math.min(R, S - 1 - x); i++) {
        const w = wy * k[i + R], p = ((y + j) * S + x + i) * 4;
        c[0] += d[p] * w; c[1] += d[p + 1] * w; c[2] += d[p + 2] * w; ws += w;
      }
    }
    out.push(c.map((v) => Math.round(v / ws)));
  }
  return out;
}
export function coverFrom(img, n = 5) {
  const S = 96, c = document.createElement("canvas");
  c.width = c.height = S;
  const x = c.getContext("2d");
  x.fillStyle = "#fff"; x.fillRect(0, 0, S, S);
  const w = img.naturalWidth, h = img.naturalHeight, m = Math.min(w, h);
  x.drawImage(img, (w - m) / 2, (h - m) / 2, m, m, 0, 0, S, S);
  const cols = blurSample(x.getImageData(0, 0, S, S).data, S, n, (S * 134) / 390);
  const t = document.createElement("canvas"); t.width = t.height = n;
  const tx = t.getContext("2d");
  cols.forEach((v, i) => { tx.fillStyle = `rgb(${v})`; tx.fillRect(i % n, Math.floor(i / n), 1, 1); });
  const z = Math.round((n / (n - 1)) * 1e4) / 100;
  return `url(${t.toDataURL()}) center / ${z}% ${z}% no-repeat`;
}

/** useLogoCover(logoSrc) → CSS background for the cover (null until the logo has loaded,
 *  or when the image can't be read — the cover then keeps its fallback colour). */
export function useLogoCover(logo) {
  const [cover, setCover] = useState(null);
  useEffect(() => {
    if (!logo) return;
    let off = false;
    const im = new Image();
    im.onload = () => { if (!off) { try { setCover(coverFrom(im)); } catch { /* tainted canvas → fallback colour */ } } };
    im.src = logo;
    return () => { off = true; };
  }, [logo]);
  return cover;
}
