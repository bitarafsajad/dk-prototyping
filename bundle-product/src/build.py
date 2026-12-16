import base64, math
from PIL import Image

import os
HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, "fonts") + "/"
def b64(p): return base64.b64encode(open(p, "rb").read()).decode()

BG = b64(os.path.join(HERE, "assets/home.jpg"))
PROD = b64(os.path.join(HERE, "assets/prod.jpg"))
F = {w: b64(FONTS + f"Digikala-{n}.woff2") for w, n in [(400, "Regular"), (500, "Medium"), (700, "Bold")]}

# ---- squircle path, ported from the component library (Qi / qh) ----
def r3(v): return f"{round(v*1000)/1000:g}"
def qh(s, o, h):
    u = (1 + o) * s; f = h / s - 1; o = min(o, f); u = min(u, h)
    a_ = 90 * (1 - o)
    P = math.sin(math.radians(a_ / 2)) * s * math.sqrt(2)
    E = (90 - a_) / 2
    I = s * math.tan(math.radians(E / 2))
    C = 45 * o
    Y = I * math.cos(math.radians(C))
    H = Y * math.tan(math.radians(C))
    Z = (u - P - Y - H) / 3
    return 2 * Z, Z, Y, H, u, P
def squircle(w, h, r, sm=.6):
    f = min(w, h) / 2; r = min(r, f)
    P, E, I, C, Y, H = qh(r, sm, f)
    A = r3
    return " ".join([
        f"M{A(w-Y)} 0", f"c{A(P)} 0 {A(P+E)} 0 {A(P+E+I)} {A(C)}", f"a{A(r)} {A(r)} 0 0 1 {A(H)} {A(H)}",
        f"c{A(C)} {A(I)} {A(C)} {A(E+I)} {A(C)} {A(P+E+I)}", f"L{A(w)} {A(h-Y)}",
        f"c0 {A(P)} 0 {A(P+E)} {A(-C)} {A(P+E+I)}", f"a{A(r)} {A(r)} 0 0 1 {A(-H)} {A(H)}",
        f"c{A(-I)} {A(C)} {A(-(E+I))} {A(C)} {A(-(P+E+I))} {A(C)}", f"L{A(Y)} {A(h)}",
        f"c{A(-P)} 0 {A(-(P+E))} 0 {A(-(P+E+I))} {A(-C)}", f"a{A(r)} {A(r)} 0 0 1 {A(-H)} {A(-H)}",
        f"c{A(-C)} {A(-I)} {A(-C)} {A(-(E+I))} {A(-C)} {A(-(P+E+I))}", f"L0 {A(Y)}",
        f"c0 {A(-P)} 0 {A(-(P+E))} {A(C)} {A(-(P+E+I))}", f"a{A(r)} {A(r)} 0 0 1 {A(H)} {A(-H)}",
        f"c{A(I)} {A(-C)} {A(E+I)} {A(-C)} {A(P+E+I)} {A(-C)}", "Z"])
def mo(w, h):  # badge gradient line (Mo)
    (u, f, _), (P, E, I) = [[-.748, -.252, 1], [.252, -.252, .5]]
    C = u * E - f * P
    Y = lambda G, z: ((E * (G - _) - f * (z - I)) / C, (u * (z - I) - P * (G - _)) / C)
    H, Z = Y(0, .5); X = (H * w, Z * h); U = u / w; W = f / h; j = 1 / (U * U + W * W)
    return X[0], X[1], X[0] + U * j, X[1] + W * j

THUMB = squircle(120, 120, 24)
FA = "۰۱۲۳۴۵۶۷۸۹"
def fa(n): return "".join(FA[int(c)] if c.isdigit() else c for c in str(n))
def money(n): return fa(f"{n:,}".replace(",", "٬"))
def money_card(n): return fa(f"{n:,}".replace(",", "٬"))

TOMAN_SM = 'M8.59401 1.71429H3.76766V0H8.59401V1.71429ZM12.891 2.67669C12.7976 1.93985 12.6575 1.17293 12.4862 0.360902L10.8048 1.02256C11.0228 1.89474 11.194 2.75188 11.3497 3.57895C11.4431 4.10526 11.521 4.57143 11.5832 5.03759C11.0383 5.23308 10.2443 5.41353 9.18563 5.56391C7.83114 5.7594 6.3988 5.84962 4.90419 5.84962C4.06347 5.84962 3.40958 5.80451 2.92695 5.72932C2.44431 5.6391 2.08623 5.47368 1.82156 5.23308C1.55689 4.99248 1.43234 4.61654 1.43234 4.1203C1.43234 3.57895 1.47904 2.93233 1.54132 2.16541L0.311377 2C0.28024 2.09023 0.264671 2.21053 0.249102 2.3609C0.186826 2.79699 0.124551 3.21805 0.0778443 3.60902C0.0311377 4.01504 0 4.37594 0 4.70677C0 5.95489 0.40479 6.81203 1.1988 7.29323C2.00838 7.7594 3.14491 8 4.62395 8C5.82275 8 6.97485 7.92481 8.06467 7.78947C9.17006 7.65414 10.1353 7.44361 10.9449 7.17293C11.4431 6.99248 11.8323 6.79699 12.1281 6.6015C12.424 6.40601 12.6419 6.15038 12.782 5.83459C12.9222 5.5188 13 5.11278 13 4.58647C13 4.03008 12.9533 3.38346 12.8443 2.66165L12.891 2.67669Z'
TOMAN_LG = 'M9.25509 5.42857H4.05749V3.5H9.25509V5.42857ZM13.8826 6.51128C13.782 5.68233 13.6311 4.81955 13.4467 3.90602L11.6359 4.65038C11.8707 5.63158 12.0551 6.59586 12.2228 7.52632C12.3234 8.11842 12.4072 8.64286 12.4743 9.16729C11.8874 9.38722 11.0323 9.59023 9.89221 9.7594C8.43353 9.97932 6.89102 10.0808 5.28144 10.0808C4.37605 10.0808 3.67186 10.0301 3.1521 9.94549C2.63234 9.84398 2.24671 9.65789 1.96168 9.38722C1.67665 9.11654 1.54251 8.69361 1.54251 8.13534C1.54251 7.52632 1.59281 6.79887 1.65988 5.93609L0.335329 5.75C0.301796 5.8515 0.28503 5.98684 0.268263 6.15602C0.201198 6.64662 0.134132 7.1203 0.0838323 7.56015C0.0335329 8.01692 0 8.42293 0 8.79511C0 10.1992 0.435928 11.1635 1.29102 11.7049C2.16287 12.2293 3.38683 12.5 4.97964 12.5C6.27066 12.5 7.51138 12.4154 8.68503 12.2632C9.87545 12.1109 10.915 11.8741 11.7868 11.5695C12.3234 11.3665 12.7425 11.1466 13.0611 10.9267C13.3796 10.7068 13.6144 10.4192 13.7653 10.0639C13.9162 9.70865 14 9.25188 14 8.65977C14 8.03383 13.9497 7.30639 13.8323 6.49436L13.8826 6.51128Z'
CLOSE = 'M13.4101 12.0063L17.7001 7.71626C18.0901 7.32626 18.0901 6.69626 17.7001 6.30626C17.3101 5.91626 16.6801 5.91626 16.2901 6.30626L12.0001 10.5963L7.71006 6.29628C7.32006 5.90628 6.68006 5.90628 6.29006 6.29628C5.90006 6.68628 5.90006 7.32628 6.29006 7.71628L10.5801 12.0063L6.29006 16.2963C5.90006 16.6863 5.90006 17.3163 6.29006 17.7063C6.49006 17.9063 6.74006 17.9963 7.00006 17.9963C7.26006 17.9963 7.51006 17.8963 7.71006 17.7063L12.0001 13.4163L16.2901 17.7063C16.4901 17.9063 16.7401 17.9963 17.0001 17.9963C17.2601 17.9963 17.5101 17.8963 17.7101 17.7063C18.1001 17.3163 18.1001 16.6863 17.7101 16.2963L13.4201 12.0063H13.4101Z'
WAVE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='5' viewBox='0 0 14 5'%3E%3Cpath d='M0 0C1.79986 0 2.7808 0.32172 3.6748 0.577148C4.40766 0.786528 5.22074 1 7 1C8.77926 1 9.59234 0.786528 10.3252 0.577148C11.2192 0.32172 12.2001 0 14 0V4C12.8 4 12.2806 4.17834 11.4248 4.42285C10.4078 4.71344 9.22043 5 7 5C4.77957 5 3.59224 4.71344 2.5752 4.42285C1.71943 4.17834 1.19996 4 0 4V0Z'/%3E%3C/svg%3E\")"

# qty, unit price, discount %, badge width (from Figma)
CARDS = [(1, 43000, 4, 39), (2, 40000, 11, 38), (3, 38000, 15, 43)]
PREV = 45000

def badge(pct, w):
    x1, y1, x2, y2 = mo(w, 20); p = squircle(w, 20, 12); i = f"b{pct}"
    return f'''<span class="dbadge dbadge--general pcard__discount" style="width:{w}px">
<svg class="dbadge__bg" viewBox="0 0 {w} 20" aria-hidden="true"><defs><linearGradient id="{i}g" gradientUnits="userSpaceOnUse" x1="{x1:.3f}" y1="{y1:.3f}" x2="{x2:.3f}" y2="{y2:.3f}"><stop offset="0" stop-color="#caf200"/><stop offset="1" stop-color="#ffffb2"/></linearGradient><clipPath id="{i}c"><path d="{p}"/></clipPath></defs><path d="{p}" fill="url(#{i}g)"/><path d="{p}" fill="none" stroke="#fff" stroke-width="2" clip-path="url(#{i}c)"/></svg>
<span class="dbadge__label">-{fa(pct)} ٪</span></span>'''

MAX = 10   # highest quantity the counter goes to
PLUS = "M15 9.16666H10.8333V4.99999C10.8333 4.54166 10.4583 4.16666 10 4.16666C9.54167 4.16666 9.16667 4.54166 9.16667 4.99999V9.16666H5.00001C4.54167 9.16666 4.16667 9.54166 4.16667 9.99999C4.16667 10.4583 4.54167 10.8333 5.00001 10.8333H9.16667V15C9.16667 15.4583 9.54167 15.8333 10 15.8333C10.4583 15.8333 10.8333 15.4583 10.8333 15V10.8333H15C15.4583 10.8333 15.8333 10.4583 15.8333 9.99999C15.8333 9.54166 15.4583 9.16666 15 9.16666Z"
MINUS = "M15 10.8333H5.00001C4.54167 10.8333 4.16667 10.4583 4.16667 9.99999C4.16667 9.54166 4.54167 9.16666 5.00001 9.16666H15C15.4583 9.16666 15.8333 9.54166 15.8333 9.99999C15.8333 10.4583 15.4583 10.8333 15 10.8333Z"
def unit_price(n): return 43000 if n == 1 else 40000 if n == 2 else 38000
def card_of(n): return 1 if n <= 1 else 2 if n == 2 else 3

def radio(card_no, n):
    # quantity radio (hidden state holder, kept inside its card)
    chk = " checked" if n == 0 else ""
    return f'<input class="qt qt--{card_no}" type="radio" name="qty" id="q{n}" tabindex="-1" aria-hidden="true"{chk}>'
def card(q, unit, pct, bw):
    last = q == len(CARDS)
    if last:
        num = "".join(f'<span class="c3n c3n--{m}">{fa(m)}</span>' for m in range(q, MAX + 1))
        badges = (f'<span class="bundle bundle--more d-new" aria-hidden="true"><span>بیشتر از</span><b>x{fa(q)}</b></span>'
                  f'<span class="bundle d-old" aria-hidden="true">x{fa(q)}</span>')
        keep = "".join(f'<label class="hit hit--keep hit--q{m}" for="q{m}" aria-hidden="true"></label>' for m in range(q + 1, MAX + 1))
    else:
        num = f'<span>{fa(q)}</span>'
        badges = f'<span class="bundle" aria-hidden="true">x{fa(q)}</span>'
        keep = ""
    return f'''<div class="pcard pcard--white pcard--pad8 qcard qcard--{q}">
<label class="hit" for="q{q}" aria-label="{"بیشتر از " if last else ""}{fa(q)} عدد"></label>{keep}
<div class="pcard__media">
<div class="thumb">
<svg class="thumb__svg" viewBox="0 0 120 120" aria-hidden="true"><path d="{THUMB}" fill="#fff"/></svg>
<img class="thumb__img" src="data:image/jpeg;base64,{{PROD}}" alt="" draggable="false">
<svg class="thumb__svg" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="t{q}g" gradientUnits="objectBoundingBox" cx="0.5" cy="0.5" r="0.5" gradientTransform="translate(0.5 0.5) scale(1.1403 1) translate(-0.5 -0.5)"><stop offset="0" stop-color="rgb(47,43,37)" stop-opacity="0"/><stop offset="1" stop-color="rgb(47,43,37)" stop-opacity="0.06"/></radialGradient><clipPath id="t{q}c"><path d="{THUMB}"/></clipPath></defs><path d="{THUMB}" fill="url(#t{q}g)"/><path d="{THUMB}" fill="none" stroke="#efeeeb" stroke-width="2" clip-path="url(#t{q}c)"/></svg>
</div>
{badges}
{badge(pct, bw)}
</div>
<div class="pcard__text">
<div class="qcard__title">{num}<svg class="qcard__x" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.2 2.1 6 4.9l2.8-2.8a.78.78 0 0 1 1.1 1.1L7.1 6l2.8 2.8a.78.78 0 0 1-1.1 1.1L6 7.1 3.2 9.9a.78.78 0 0 1-1.1-1.1L4.9 6 2.1 3.2a.78.78 0 0 1 1.1-1.1Z" fill="#000"/></svg><span>۳۵ گرمی</span></div>
<div class="price price--rtl">
<div class="price__final"><div class="price__row"><svg class="price__toman" viewBox="0 0 13 8" fill="none" aria-hidden="true"><path d="{TOMAN_SM}" fill="#000"/></svg><span class="price__value">{money_card(unit)}</span></div><span class="price__highlight" aria-hidden="true"></span></div>
<div class="price__prev"><s class="price__prev-value" style="text-decoration:none">{money_card(PREV)}</s><span class="price__strike" aria-hidden="true"></span></div>
</div>
</div>
</div>'''


STAR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0C10.9 5.4 14.6 9.1 20 10 14.6 10.9 10.9 14.6 10 20 9.1 14.6 5.4 10.9 0 10 5.4 9.1 9.1 5.4 10 0Z" fill="currentColor"/></svg>'
# (kind, size, x, y, rotation, color, drift x, drift y, extra delay)  — origin = left end of the text
FX = [
  ("s",14,-30, 15, 40,"#5fdc95",-4, 4,  0),
  ("s", 8,-14,-17,-30,"#13a457",-2,-5, 30),
  ("d", 7, -4,-21,  0,"#c3f23c", 1,-6, 20),
  ("d", 5,-40, -6,  0,"#9be7bf",-5,-3, 60),
  ("s",10,-46, 10, 25,"#b8f0cf",-6, 5, 40),
  ("d", 4,-22, 24,  0,"#13a457",-2, 5, 10),
  ("s", 6,-50,-17,-20,"#13a457",-5,-4, 80),
  ("d", 6, -2, 22,  0,"#c3f23c", 0, 6, 50),
  ("d", 3,-33,-24,  0,"#5fdc95",-3,-6, 90),
  ("s",11, -8,-28, 15,"#d4f7a8", 1,-7, 70),
]
import io as _io, uharfbuzz as _hb
from fontTools.ttLib import TTFont as _TTFont
def _hbfont(name):
    f = _TTFont(FONTS + name); f.flavor = None; bb = _io.BytesIO(); f.save(bb)
    return _hb.Font(_hb.Face(bb.getvalue()))
_HB = {False: _hbfont("Digikala-Medium.woff2"), True: _hbfont("Digikala-Bold.woff2")}
def _shape(text, direction, bold=False):
    b = _hb.Buffer(); b.add_str(text); b.direction = direction; b.script = "Arab"; b.language = "fa"
    _hb.shape(_HB[bold], b, {})
    return [(i.cluster, p.x_advance) for i, p in zip(b.glyph_infos, b.glyph_positions)]

def profit(num, new=False):
    # The text is never split, so Persian letters keep their joins on every browser.
    # Each letter is animated through its own full copy of the text, clipped to that letter's slice
    # and scaled around it. Slice positions are measured with HarfBuzz from the same font file.
    rest = " تومان سود!" if new else " تومان سود"
    words = num + rest
    runs = [(rest, _shape(rest, "rtl", new), len(num)), (num, _shape(num, "ltr", new), 0)]  # visual order, left → right
    x = 0; ext = {}
    for text, glyphs, off in runs:
        for cl, adv in glyphs:
            li = off + cl; s0, s1 = ext.get(li, (x, x)); ext[li] = (min(s0, x), max(s1, x + adv)); x += adv
    total = x
    slices = sorted(((s0, s1) for li, (s0, s1) in ext.items() if words[li] != " "), key=lambda t: -t[0])  # right → left
    sl = "".join(
        f'<span class="sl" style="--i:{k};--l:{s0/total*100:.3f}%;--r:{(total-s1)/total*100:.3f}%;--cx:{(s0+s1)/2/total*100:.3f}%">{words}</span>'
        for k, (s0, s1) in enumerate(slices))
    fx = "".join(
        (f'<i style="--z:{z}px;--x:{x}px;--y:{y}px;--r:{r}deg;--c:{c};--dx:{dx}px;--dy:{dy}px;--d:{d}ms">{STAR}</i>' if k == "s"
         else f'<i class="dot" style="--z:{z}px;--x:{x}px;--y:{y}px;--r:0deg;--c:{c};--dx:{dx}px;--dy:{dy}px;--d:{d}ms"></i>')
        for k, z, x, y, r, c, dx, dy, d in FX)
    return (f'<span class="profit{" profit--new" if new else ""}" style="--n:{len(slices)-1}"><span class="base">{words}</span>'
            f'<span aria-hidden="true">{sl}</span><span class="fx" aria-hidden="true">{fx}</span></span>')

_UPEM = _TTFont(FONTS + "Digikala-Bold.woff2")["head"].unitsPerEm
DIGW = [round(_shape(FA[d], "ltr", True)[0][1] * 19 / _UPEM, 2) for d in range(10)]   # advance of each digit, Bold 19px
def odo_total():
    vmax = MAX * unit_price(MAX)
    col = lambda k, place: f'<span class="odo__col odo__c{k}"><span class="odo__strip">' + "\n".join(fa((i) % 10) for i in range(vmax // place + 1)) + '</span></span>'
    return f'<b class="total odo">{col(5, 100000)}{col(4, 10000)}{col(3, 1000)}<span>٬۰۰۰</span></b>'
def tier(n): return min(max(n, 1), len(CARDS))
def save_of(t): return t * PREV - t * unit_price(t)   # savings is fixed from the last card on (۲۱٬۰۰۰ for 3+)
def footprice(new):
    # one total that counts up/down to the new value (registered --v transitions; digits drawn with CSS counters)
    totals = f'<div class="pdp-final"><div class="pdp-finalRow">{odo_total()}<svg class="pdp-toman" width="14" height="9" viewBox="0 3.5 14 9" role="img" aria-label="تومان"><path fill="#000" d="{TOMAN_LG}"/></svg></div><span class="pdp-highlight" aria-hidden="true"></span></div>'
    # one savings line per tier: changing the count within 3+ keeps the same element on screen, so it doesn't replay
    saves = "".join(f'<div class="pr pr--{t}">{profit(money(save_of(t)), new)}</div>' for t in range(1, len(CARDS) + 1))
    return f'<div class="pdp-price">{totals}{saves}</div>'

def icon(d, color="#000"):
    return f'<svg class="counter__icon" width="24" height="24" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="{d}" fill="{color}"/></svg>'   # 24px (Figma 952:35031 / 952:35035)
def counter():
    minus = "".join(
        (f'<label class="counter__btn qb-{n}" for="q{n-1}" aria-label="کم کردن">{icon(MINUS)}</label>' if n > 1
         else f'<span class="counter__btn is-off qb-{n}">{icon(MINUS, "#bdbdbd")}</span>') for n in range(1, MAX + 1))
    plus = "".join(
        (f'<label class="counter__btn qb-{n}" for="q{n+1}" aria-label="افزایش">{icon(PLUS)}</label>' if n < MAX
         else f'<span class="counter__btn is-off qb-{n}">{icon(PLUS, "#bdbdbd")}</span>') for n in range(1, MAX + 1))
    strip = "\n".join(fa(n) for n in range(1, MAX + 1))
    qty = f'<span class="odo qtyodo" aria-hidden="true"><span class="odo__col"><span class="odo__strip">{strip}</span></span></span>'
    return f'<div class="counter counter--fixed counter--added qty">{minus}<span class="counter__quantity">{qty}</span>{plus}</div>'

def inputs():
    # quantity radios sit outside the scrolling row, so no browser can scroll the row when one is focused
    return ("".join("\n  " + radio(card_of(n), n) for n in range(0, MAX + 1)) +
            '\n  <input class="qradio" type="radio" name="design" id="dsg-new" checked>'
            '\n  <input class="qradio" type="radio" name="design" id="dsg-old">'
            '\n  <input class="qradio" type="radio" name="badge" id="bdg-fixed" checked>'
            '\n  <input class="qradio" type="radio" name="badge" id="bdg-grow">'
            '\n  <input class="qradio" type="checkbox" id="set">')

def state_css():
    out = []
    for n in range(0, MAX + 1):
        # state lives in the URL hash (#q1 … #q10); no hash = first load (behaves as 1)
        s = f".screen:has(#q{n}:checked) .sheet-wrap"
        N = max(n, 1); c = card_of(n); v = N * unit_price(N)
        out.append(f"{s} .qcard--{c}::after{{box-shadow:inset 0 0 0 2px #000}}")
        out.append(f"{s} .qcard--{c}{{box-shadow:var(--card-shadow)}}")
        out.append(f"{s} .qcard--{c} .price__prev{{opacity:1}}")
        out.append(f"{s} .pr--{tier(N)}{{display:block}}")
        out.append(f"{s} .qb-{N}{{display:flex}}")
        out.append(f"{s} .c3n--{max(N, len(CARDS))}{{display:inline}}")
        out.append(f"{s} .qtyodo .odo__strip{{--k:{N - 1}}}")
        shift = {1: "0px", 2: "max(0px, (440px - 100cqw) / 2)", 3: "max(0px, 440px - 100cqw)"}[c]
        out.append(f"{s} .carousel__track{{--shift:{shift}}}")
        for k, place in ((3, 1000), (4, 10000), (5, 100000)):
            out.append(f"{s} .total .odo__c{k}{{--w:{DIGW[(v // place) % 10]}px}}")
        out.append(f"{s} .total .odo__c3 .odo__strip{{--k:{v // 1000}}}")
        out.append(f"{s} .total .odo__c4 .odo__strip{{--k:{v // 10000}}}")
        out.append(f"{s} .total .odo__c5 .odo__strip{{--k:{v // 100000}}}")
        if v < 100000: out.append(f"{s} .total .odo__c5{{--w:0px;opacity:0}}")
        if n > len(CARDS): out.append(f"{s} .hit--q{n}{{display:block}}")
        if n > len(CARDS): out.append(f"{s} .bundle--more{{width:104px;gap:7px;padding:0 6px 2px}}{s} .bundle--more span{{max-width:60px;opacity:1;transition:max-width .35s cubic-bezier(.2,.75,.25,1),opacity .25s ease .1s}}")
    out.append(".screen:has(#q0:checked) .profit{--start:.9s}   /* first load: the opening sweep waits a little longer */")
    return "\n".join(out)

cards = "\n".join(card(*c) for c in CARDS).replace("{PROD}", PROD)
fab_new = footprice(True)
fab_old = footprice(False)
tpl = open(os.path.join(HERE, "template.html"), encoding="utf-8").read()
out = (tpl.replace("%%F400%%", F[400]).replace("%%F500%%", F[500]).replace("%%F700%%", F[700])
          .replace("%%BG%%", BG).replace("%%CARDS%%", cards).replace("%%FAB_NEW%%", fab_new).replace("%%FAB_OLD%%", fab_old)
          .replace("%%COUNTER%%", counter()).replace("%%INPUTS%%", inputs()).replace("%%STATE_CSS%%", state_css())
          .replace("%%CLOSE%%", CLOSE).replace("%%WAVE%%", WAVE))
assert "%%" not in out
open(os.path.join(HERE, "..", "index.html"), "w", encoding="utf-8").write(out)
print(len(out))
