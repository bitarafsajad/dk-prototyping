import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Counter, Thumbnail, Price, DiscountBadge, TextBadge, ProductCard, BottomNavigation, Carousel, SECTIONS, Category, Banner, Pillars, TopNavigation, SearchHeader, CategoryRow, NarrowBanner, Vendor, DEFAULT_TABS, Aisle,
  SearchField, CircleButton, ChipGroup, ListHeading, Grabber, SwitchRow, VendorHero, VendorHeader, VendorInfo, CouponSlider, DeliveryTimeBadge, DeliveryPriceBadge,
  VENDOR_COUPONS, VENDOR_LIST, VENDOR_CHIPS, VendorCard, VendorRow, TabBar, RECENT_SEARCHES, SEARCH_TABS, icons, BundleSheetHost, BUNDLE_SECTION } from "../src";
import sunscreen from "../src/assets/product-sunscreen.webp";
import shampoo from "../src/assets/product-shampoo.webp";
import cereal from "../src/assets/product-cereal.webp";
import "./preview.css";

const P = {
  sunscreen: {
    title: "فلوئید ضد آفتاب ویتامین سی", supportingText: "SPF ۵۰", image: sunscreen,
    price: 1399000, previousPrice: 1636830, discountPercent: 17, maxQuantity: 3,
  },
  shampoo: {
    title: "شامپو روزانه مردانه ضد شوره مدل آبرسان", supportingText: "۴۰۰ میلی‌لیتر", image: shampoo,
    price: 289000, previousPrice: 349000, discountPercent: 17, discountVariant: "amazing", maxQuantity: 5,
  },
  cereal: {
    title: "کورن فلکس صبحانه با عسل", supportingText: "۳۷۵ گرم", image: cereal,
    price: 245000, maxQuantity: 4,
  },
};
const noDisc = { ...P.sunscreen, discountPercent: 0 };

function Section({ title, children, note }) {
  return (
    <section className="pv-section">
      <h2>{title}</h2>
      {note && <p className="pv-note">{note}</p>}
      <div className="pv-row">{children}</div>
    </section>
  );
}
function Cell({ label, children }) {
  const white = label.includes("white");
  return (
    <div className={`pv-cell${white ? " pv-cell--tint" : ""}`}>
      <div className="pv-label">{label}</div>
      {children}
    </div>
  );
}

function LiveCounter({ variant, unit }) {
  const [q, setQ] = useState(0);
  const [loading, setLoading] = useState(false);
  const change = (n) => {
    setLoading(true);
    setTimeout(() => { setQ(n); setLoading(false); }, 600);
  };
  return <Counter variant={variant} quantity={q} max={3} loading={loading} unit={unit} onChange={change} />;
}

function Phone({ variant }) {
  const [active, setActive] = useState("home");
  const items = [P.sunscreen, P.shampoo, P.cereal, { ...P.shampoo, textBadge: "پرفروش" }, P.sunscreen, P.cereal, P.shampoo, P.sunscreen, P.cereal, P.shampoo, P.sunscreen, P.cereal];
  return (
    <div className="pv-phone">
      <div className="pv-phone__scroll">
        <div className="pv-grid">{items.map((p, i) => <ProductCard key={i} product={p} width={112} />)}</div>
      </div>
      <BottomNavigation variant={variant} activeId={active} onSelect={setActive} style={{ position: "absolute" }} />
    </div>
  );
}


/** «خرید بصرفه»: the first + opens the «انتخاب تعداد» sheet inside this phone frame. */
function BundleDemo() {
  const frame = useRef(null);
  return (
    <div ref={frame} className="pv-home" style={{ position: "relative", height: 700, overflow: "hidden" }}>
      <BundleSheetHost containerRef={frame}>
        <Carousel {...BUNDLE_SECTION} />
      </BundleSheetHost>
    </div>
  );
}

function SearchBlocks({ dk, yd }) {
  const [q, setQ] = useState("");
  const [pop, setPop] = useState(0);
  return (
    <div className="pv-home">
      <div style={{ padding: 16 }}>
        <SearchField shadow={false} suggestions={["شیر کم‌چرب", "پنیر", "تن‌ماهی", "روغن سرخ‌کردنی", "بستنی"]} inputId="pv-live"
          value={q} onValueChange={setQ} onClear={() => setQ("")} onSubmit={() => {}} />
      </div>
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        <ChipGroup key={pop} className="pv-recent" items={RECENT_SEARCHES.map((t) => ({ id: t, title: t }))} size="small" wrap selectable={false} pop label="جستجوهای اخیر" />
        <button type="button" onClick={() => setPop((n) => n + 1)} style={{ margin: 16, font: "inherit" }}>↻</button>
      </div>
      <TabBar items={SEARCH_TABS} label="دسته‌بندی نتایج" />
      <VendorRow vendor={dk} />
      <VendorRow vendor={yd} compact />
    </div>
  );
}

/* ---------- new building blocks: supermarket list · vendor page · settings ---------- */
function NewBlocks() {
  const [sw, setSw] = useState({ a: true, b: false });
  const dk = VENDOR_LIST.find((v) => /دیجی/.test(v.store)) || VENDOR_LIST[0];
  const yd = VENDOR_LIST.find((v) => /یاران/.test(v.store)) || VENDOR_LIST[1];
  return (
    <>
      <section className="pv-section">
        <h2>SearchField — the home search field: fixed placeholder, shadow off · rotating suggestion, shadow on (real input)</h2>
        <div className="pv-home" style={{ padding: 16, display: "grid", gap: 16 }}>
          <SearchField placeholder="جستجوی فروشگاه" shadow={false} onClick={() => {}} />
          <SearchField suggestions={["شیر کم‌چرب", "پنیر", "تن‌ماهی", "روغن سرخ‌کردنی", "بستنی"]} inputId="pv-q" />
        </div>
      </section>
      <section className="pv-section">
        <h2>CircleButton — outline 52 (search-field surface) · glass 44 (on a cover)</h2>
        <div className="pv-row">
          <Cell label="outline"><CircleButton variant="outline" label="بازگشت"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons.ARROW} fill="#000" /></svg></CircleButton></Cell>
          <Cell label="glass">
            <div style={{ background: "#6b3a5a", padding: 12, borderRadius: 16, display: "flex", gap: 12 }}>
              <CircleButton variant="glass" label="بازگشت"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons.ARROW} fill="currentColor" /></svg></CircleButton>
              <CircleButton variant="glass" label="جستجو"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons.SEARCH} fill="currentColor" /></svg></CircleButton>
            </div>
          </Cell>
        </div>
      </section>
      <section className="pv-section">
        <h2>ChipGroup · ListHeading · VendorCard (list)</h2>
        <div className="pv-home">
          <ChipGroup items={VENDOR_CHIPS} label="نوع فروشگاه" />
          <ListHeading title="۱۶ فروشگاه" actionLabel="مرتب‌سازی" />
          <div style={{ display: "grid", gap: 16, padding: "0 16px 16px" }}>
            <VendorCard vendor={dk} className="vcard--list" />
            <VendorCard vendor={yd} className="vcard--list" />
          </div>
        </div>
      </section>
      <section className="pv-section">
        <h2>VendorInfo — paid · free · fast · Plus · 0 / 1 / 2 / 3 offers</h2>
        <p className="pv-note">Fast = delivery ≤ 30 min. Plus = free delivery for Plus members. Without offers the card is 64px shorter.</p>
        <div className="pv-home" style={{ background: "#7a5a64", padding: 16, display: "grid", gap: 16 }}>
          <VendorInfo rate={4.8} reviews="۸۶۶" eta="۶۰ دقیقه" fee="۴۶٬۰۰۰" coupons={[]} />
          <VendorInfo rate={4.3} reviews="۲۵۰۰+" eta="۴۵ دقیقه" fee="رایگان" coupons={VENDOR_COUPONS.slice(0, 1)} />
          <VendorInfo rate={4.6} reviews="۱۰۰۰+" eta="۲۵ دقیقه" fee="۵۵٬۰۰۰" coupons={VENDOR_COUPONS.slice(0, 2)} />
          <VendorInfo rate={4.2} reviews="۱۱۶" eta="۴۰ دقیقه" fee="رایگان" plus coupons={VENDOR_COUPONS} />
        </div>
      </section>
      <section className="pv-section">
        <h2>DeliveryTimeBadge · DeliveryPriceBadge · CouponSlider</h2>
        <div className="pv-row">
          <Cell label="time"><DeliveryTimeBadge eta="۴۵ دقیقه" /></Cell>
          <Cell label="time · fast"><DeliveryTimeBadge eta="۲۵ دقیقه" fast /></Cell>
          <Cell label="fee"><DeliveryPriceBadge fee="۵۵٬۰۰۰ ت" /></Cell>
          <Cell label="fee · free"><DeliveryPriceBadge fee="رایگان" free /></Cell>
          <Cell label="fee · Plus"><DeliveryPriceBadge fee="رایگان" free plus /></Cell>
        </div>
        <div className="pv-home" style={{ marginTop: 12, padding: "8px 0" }}><CouponSlider coupons={VENDOR_COUPONS} /></div>
      </section>
      <section className="pv-section">
        <h2>VendorHero + VendorHeader — cover from the logo · docked header</h2>
        <div className="pv-row" style={{ justifyContent: "center" }}>
          {[dk, yd].map((v) => (
            <div key={v.id} style={{ position: "relative", width: 390, height: 300, overflow: "hidden", borderRadius: 32, background: "#000", containerType: "inline-size" }}>
              <VendorHero name={v.store} address={v.area} logo={v.logo} />
              <VendorHeader name={v.store} address={v.area} />
            </div>
          ))}
          <Cell label="VendorHeader · docked (sheet at the top)">
            <div style={{ position: "relative", width: 390, height: 76, overflow: "hidden", borderRadius: "32px 32px 0 0", background: "#fff" }}>
              <VendorHeader name={yd.store} address={yd.area} docked />
            </div>
          </Cell>
        </div>
      </section>
      <section className="pv-section">
        <h2>Search page blocks — SearchField (live: type, clear) · small chips with Chip - Pop (tap ↻) · TabBar · VendorRow (row · compact)</h2>
        <SearchBlocks dk={dk} yd={yd} />
      </section>
      <section className="pv-section">
        <h2>Grabber · SwitchRow</h2>
        <div className="pv-home" style={{ padding: 16 }}>
          <div style={{ display: "flex", justifyContent: "center", paddingBottom: 12 }}><Grabber /></div>
          <SwitchRow label="حالت تیره" hint="پس‌زمینه‌ی مشکی و شیت سفید" checked={sw.a} onChange={(a) => setSw({ ...sw, a })} />
          <SwitchRow label="Grabber" checked={sw.b} onChange={(b) => setSw({ ...sw, b })} />
          <SwitchRow label="غیرفعال" hint="فقط در حالت تیره" checked={false} disabled />
        </div>
      </section>
    </>
  );
}

function App() {
  return (
    <div className="pv">
      <NewBlocks />
      <section className="pv-section">
        <h2>TopNavigation — homePage ⇄ homePageScroll</h2>
        <p className="pv-note">Expanded and collapsed states of the new search-first header.</p>
        <div className="pv-home"><SearchHeader /></div>
        <div className="pv-home" style={{ marginTop: 12, height: 64, overflow: "hidden" }}><SearchHeader collapsed /></div>
      </section>
      <section className="pv-section">
        <h2>Aisle — AisleGrid</h2>
        <div className="pv-home"><Aisle /></div>
      </section>
      <section className="pv-section">
        <h2>Vendor — ShopCarousel</h2>
        <div className="pv-home"><Vendor /></div>
      </section>
      <section className="pv-section">
        <h2>BottomNavigation — badges · Plus · safe area</h2>
        <p className="pv-note">Dot · numeral · Plus (5.2 s loop). Safe area = env(safe-area-inset-bottom).</p>
        {[
          { cart: { type: "dot" } },
          { cart: { type: "numeral", value: 1 } },
          { plus: true },
        ].map((v, i) => (
          <div key={i} className="pv-home" style={{ position: "relative", height: 64, marginTop: i ? 12 : 0, overflow: "hidden" }}>
            <BottomNavigation
              variant="simple"
              fixed={false}
              tabs={DEFAULT_TABS.map((t) => ({ ...t, badge: t.id === "cart" ? v.cart : undefined, plus: t.id === "profile" && v.plus }))}
            />
          </div>
        ))}
      </section>
      <section className="pv-section">
        <h2>NarrowBanner</h2>
        <p className="pv-note">Banner / Narrow — animated GIF 358×55, radius 16.</p>
        <div className="pv-home"><NarrowBanner /></div>
      </section>
      <section className="pv-section">
        <h2>CategoryRow</h2>
        <p className="pv-note">large = 2 × small + gap at every width; both rows scroll together.</p>
        <div className="pv-home"><CategoryRow /></div>
      </section>
      <section className="pv-section">
        <h2>Pillars</h2>
        <div className="pv-home"><Pillars /></div>
        <div className="pv-home" style={{ marginTop: 12 }}><Pillars collapsed /></div>
      </section>
      <section className="pv-section">
        <h2>TopNavigation</h2>
        <div className="pv-home"><TopNavigation /></div>
      </section>
      <section className="pv-section">
        <h2>Banner</h2>
        <p className="pv-note">Auto-scrolls every 2.5s, loops forever.</p>
        <div className="pv-home"><Banner /></div>
      </section>
      <section className="pv-section">
        <h2>Category — V1 · V2</h2>
        <div className="pv-home"><Category variant="v1" /></div>
        <div className="pv-home" style={{ marginTop: 12 }}><Category variant="v2" /></div>
      </section>
      <section className="pv-section">
        <h2>Category — V3</h2>
        <div className="pv-home"><Category variant="v3" /></div>
      </section>
      <section className="pv-section">
        <h2>BundleSheet — «خرید بصرفه»: tap + → «انتخاب تعداد» (x۱ / x۲ / بیشتر از x۳, counter, rolling total, savings sweep) → افزودن به سبد; tap the sheet title for its settings</h2>
        <BundleDemo />
      </section>
      <section className="pv-section">
        <h2>Carousel — home page sections (390px)</h2>
        <p className="pv-note">Swipe the rows · countdown is live · tap + to add.</p>
        <div className="pv-home" id="home">
          {SECTIONS.map(({ id, ...s }) => <Carousel key={id} {...s} />)}
        </div>
      </section>
      <Section title="BottomNavigation" note="Scroll inside the phones: products fade under the white gradient blur. Tap the tabs.">
        <Cell label="simple"><Phone variant="simple" /></Cell>
        <Cell label="with assistant"><Phone variant="assistant" /></Cell>
      </Section>
      <h1>Odds &amp; ends — Counter · Thumbnail · Price · Badge · ProductCard</h1>

      <Section title="Counter — float" note="Over imagery. Background shows the glass/blur effect.">
        <div className="pv-photo">
          {["add", "added", "max", "addedLoading", "addLoading", "collapsed"].map((s) => (
            <Cell key={s} label={s}><Counter variant="float" state={s} quantity={1} /></Cell>
          ))}
        </div>
      </Section>
      <Section title="Counter — fixed">
        {["add", "added", "max", "addedLoading", "addLoading"].map((s) => (
          <Cell key={s} label={s}><Counter variant="fixed" state={s} quantity={1} /></Cell>
        ))}
        <Cell label="added + unit"><Counter variant="fixed" state="added" quantity={1} unit="ورق" /></Cell>
        <Cell label="collapsed + unit"><Counter variant="fixed" state="collapsed" quantity={1} unit="ورق" /></Cell>
      </Section>
      <Section title="Counter — live" note="Tap + / − (fake 600 ms request shows the loader). Max = 3.">
        <div className="pv-photo pv-photo--small"><Cell label="float"><LiveCounter variant="float" /></Cell></div>
        <Cell label="fixed"><LiveCounter variant="fixed" /></Cell>
        <Cell label="fixed + unit"><LiveCounter variant="fixed" unit="ورق" /></Cell>
      </Section>

      <Section title="Thumbnail">
        <Cell label="hasBackground = true"><div style={{ width: 128 }}><Thumbnail src={sunscreen} /></div></Cell>
        <Cell label="hasBackground = false"><div style={{ width: 128 }}><Thumbnail src={sunscreen} hasBackground={false} /></div></Cell>
      </Section>

      <Section title="Price">
        <Cell label="rtl · discount"><Price /></Cell>
        <Cell label="rtl · no discount"><Price hasDiscount={false} /></Cell>
        <Cell label="rtl · out of stock"><Price state="outOfStock" /></Cell>
        <Cell label="rtl · pending"><Price isPricePending /></Cell>
        <Cell label="ltr · discount"><Price direction="ltr" /></Cell>
        <Cell label="ltr · no discount"><Price direction="ltr" hasDiscount={false} /></Cell>
        <Cell label="ltr · out of stock"><Price direction="ltr" state="outOfStock" /></Cell>
        <Cell label="ltr · pending"><Price direction="ltr" isPricePending /></Cell>
      </Section>

      <Section title="Badge">
        <Cell label="general"><DiscountBadge percent={17} /></Cell>
        <Cell label="amazing"><DiscountBadge percent={71} variant="amazing" /></Cell>
        <Cell label="text"><TextBadge>کالا‌برگ</TextBadge></Cell>
        <Cell label="text"><TextBadge>پرفروش</TextBadge></Cell>
        <Cell label="text"><TextBadge>یسنا</TextBadge></Cell>
      </Section>

      <Section title="ProductCard — variants (128px)" note="Tap + on any card to add it to the cart.">
        <Cell label="noBg · discount"><ProductCard product={P.sunscreen} /></Cell>
        <Cell label="white · discount"><ProductCard product={P.sunscreen} appearance="whiteBackground" /></Cell>
        <Cell label="noBg · discount · price only"><ProductCard product={P.sunscreen} isPriceOnly /></Cell>
        <Cell label="white · discount · price only"><ProductCard product={P.sunscreen} appearance="whiteBackground" isPriceOnly /></Cell>
        <Cell label="noBg · no discount"><ProductCard product={noDisc} /></Cell>
        <Cell label="white · no discount"><ProductCard product={noDisc} appearance="whiteBackground" /></Cell>
        <Cell label="noBg · no discount · price only"><ProductCard product={noDisc} isPriceOnly /></Cell>
        <Cell label="white · no discount · price only"><ProductCard product={noDisc} appearance="whiteBackground" isPriceOnly /></Cell>
      </Section>

      <Section title="ProductCard — text badges & supporting text">
        <Cell label="کالابرگ"><ProductCard product={{ ...P.sunscreen, textBadge: "کالا‌برگ" }} /></Cell>
        <Cell label="پرفروش"><ProductCard product={{ ...P.sunscreen, textBadge: "پرفروش" }} /></Cell>
        <Cell label="یسنا"><ProductCard product={{ ...P.sunscreen, textBadge: "یسنا" }} /></Cell>
        <Cell label="no supporting text"><ProductCard product={{ ...P.sunscreen, supportingText: null }} /></Cell>
        <Cell label="max 2 lines"><ProductCard product={{ ...P.sunscreen, title: "فلوئید ضد آفتاب ویتامین سی مناسب پوست چرب و مختلط حجم ۵۰ میلی‌لیتر" }} /></Cell>
      </Section>

      <Section title="ProductCard — responsive sizes">
        {[112, 128, 152, 184].map((w) => (
          <Cell key={w} label={`${w}px`}><ProductCard product={P.sunscreen} width={w} /></Cell>
        ))}
      </Section>

      <Section title="ProductCard — sample products">
        <div className="pv-shelf">
          {[P.sunscreen, P.shampoo, P.cereal, { ...P.shampoo, textBadge: "پرفروش" }, { ...P.cereal, state: "outOfStock" }].map((p, i) => (
            <ProductCard key={i} product={p} />
          ))}
        </div>
      </Section>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
