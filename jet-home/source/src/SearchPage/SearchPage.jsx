import { useEffect, useMemo, useRef, useState } from "react";
import PageSheet from "../PageSheet";
import SearchField from "../SearchField";
import ChipGroup from "../ChipGroup";
import Thumbnail from "../Thumbnail";
import SectionHeading from "../Carousel/SectionHeading";
import Carousel from "../Carousel";
import Aisle from "../Aisle";
import TabBar from "../TabBar";
import { VendorRow } from "../Vendor";
import { ProductModalHost } from "../ProductModal";
import {
  RECENT_SEARCHES, PREVIOUS_PURCHASES, SEARCH_AISLES, SEARCH_TICKER, SEARCH_TABS,
  querySuggestions, productSuggestions, storeSuggestions, searchResults,
} from "./searchData";
import "./SearchPage.css";

const chipItems = (list) => list.map((t) => ({ id: t, title: t }));

/**
 * SearchPage — the search page (Figma Search Page 865:45215), opened from the home search field.
 * On a PageSheet (black page, white sheet with 24px top corners, sticky TopNavigation: back + field).
 * Its states (one per Figma frame):
 *  01 landing            field empty, keyboard down — recent searches (chips pop in), «خریدهای
 *                        قبلی», «دسته‌بندی‌های پرفروش»
 *  02 landing, typing    the same, field focused (the phone's own keyboard is up)
 *  03 is typing          text in the field → clear button; query chips (pop in) under the
 *                        field; product suggestions, a divider, store suggestions
 *  04 word applied       keyboard down, the word stays in the field; tabs; results by store
 * The search is a demo: every query gets suggestions and results (searchData.js).
 *  onBack, openKey (changes every time the page opens: fresh page, chips pop again),
 *  inputId, onQuantityChange
 */
export default function SearchPage({ onBack, openKey = 0, inputId = "search-q", onQuantityChange, className = "" }) {
  const [query, setQuery] = useState("");
  const [applied, setApplied] = useState(null);       // the word whose results are shown
  const [editing, setEditing] = useState(false);      // field focused / typed since applying
  const [tab, setTab] = useState(SEARCH_TABS[0].id);
  const [recent, setRecent] = useState(RECENT_SEARCHES);
  const inputRef = useRef(null);
  const scrollerRef = useRef(null);
  const rootRef = useRef(null);

  const q = query.trim();
  const mode = applied !== null && !editing && query === applied ? "results" : q ? "typing" : "landing";

  // a fresh page every time it opens
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setQuery(""); setApplied(null); setEditing(false); setTab(SEARCH_TABS[0].id);
    if (scrollerRef.current) scrollerRef.current.scrollTop = 0;
  }, [openKey]);

  const toTop = () => { if (scrollerRef.current) scrollerRef.current.scrollTop = 0; };
  const submit = (text) => {
    const t = String(text ?? "").trim();
    if (!t) return;
    setQuery(t); setApplied(t); setEditing(false); setTab(SEARCH_TABS[0].id);
    setRecent((r) => [t, ...r.filter((x) => x !== t)].slice(0, 8));
    inputRef.current?.blur();
    toTop();
  };
  const clear = () => {
    setQuery(""); setApplied(null); setEditing(true);
    inputRef.current?.focus({ preventScroll: true });
    toTop();
  };
  // scrolling the page puts the keyboard away (as in the app)
  const dismiss = () => { if (document.activeElement === inputRef.current) inputRef.current.blur(); };

  const chips = useMemo(() => (mode === "typing" ? chipItems(querySuggestions(q)) : []), [mode, q]);
  const products = useMemo(() => (mode === "typing" ? productSuggestions(q) : []), [mode, q]);
  const stores = useMemo(() => (mode === "typing" ? storeSuggestions(q) : []), [mode, q]);
  const results = useMemo(() => (mode === "results" ? searchResults(applied, tab) : []), [mode, applied, tab]);

  const field = (
    <SearchField
      shadow={false}
      suggestions={SEARCH_TICKER}
      inputId={inputId}
      inputRef={inputRef}
      inputLabel="جستجو در سوپرمارکت"
      value={query}
      onValueChange={(v) => { setQuery(v); setEditing(true); }}
      onSubmit={submit}
      onClear={clear}
      onFocus={() => setEditing(true)}
    />
  );

  const below =
    mode === "typing" ? (
      <ChipGroup
        className="srch__qchips"
        items={chips}
        size="small"
        selectable={false}
        pop
        onChange={submit}
        label="پیشنهاد جستجو"
      />
    ) : mode === "results" ? (
      <TabBar items={SEARCH_TABS} value={tab} onChange={(id) => { setTab(id); toTop(); }} label="دسته‌بندی نتایج" />
    ) : null;

  return (
    <div ref={rootRef} className={`srch srch--${mode} ${className}`.trim()}>
      <ProductModalHost containerRef={rootRef}>
        <PageSheet
          onBack={onBack}
          bar={field}
          below={below}
          scrollerRef={scrollerRef}
          scrollerProps={{ onTouchMove: dismiss, onWheel: dismiss }}
        >
          {mode === "landing" && (
            <div className="srch__discovery">
              {/* Search History — recent searches, popping in (held while the page slides in:
                  the router pauses animations on a page that is still inert) */}
              <ChipGroup
                key={`recent-${openKey}`}
                className="srch__recent"
                items={chipItems(recent)}
                size="small"
                wrap
                selectable={false}
                pop
                onChange={submit}
                label="جستجوهای اخیر"
              />
              {/* Product Thumbnail Carousel — «خریدهای قبلی» */}
              <section className="srch__prev" aria-label="خریدهای قبلی">
                <SectionHeading title="خریدهای قبلی" hasArrowIcon={false} />
                <div className="srch__thumbs">
                  <div className="srch__track">
                    {PREVIOUS_PURCHASES.map((p) => (
                      <button key={p.id} type="button" className="srch__thumb" aria-label={p.title} onClick={() => submit(p.title)}>
                        <Thumbnail src={p.image} alt="" />
                      </button>
                    ))}
                  </div>
                </div>
              </section>
              {/* Popular Aisles */}
              <Aisle className="srch__aisles" aisles={SEARCH_AISLES} onSelect={(a) => submit(a.title)} />
            </div>
          )}

          {mode === "typing" && (
            <div className="srch__lists">
              <div className="srch__group">
                {products.map((p) => (
                  <button key={p.id} type="button" className="srch__prow" onClick={() => submit(p.title)}>
                    <Thumbnail className="srch__pthumb" src={p.image} alt="" radius={12} inset={6} />
                    <span className="srch__ptext">
                      <span className="srch__ptitle">{p.title}</span>
                      <span className="srch__pshelf">{p.shelf}</span>
                    </span>
                  </button>
                ))}
              </div>
              <i className="srch__divider" aria-hidden="true" />
              <div className="srch__group">
                {stores.map((s) => (
                  <button key={s.id} type="button" className="srch__srow" onClick={() => submit(s.name)}>
                    <img className="srch__slogo" src={s.logo} alt="" width="42" height="42" draggable={false} />
                    <span className="srch__sname">{s.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {mode === "results" && (
            <div className="srch__results">
              {results.map((r) => (
                <Carousel
                  key={`${r.id}-${tab}`}
                  className={`srch__res srch__res--${r.kind}`}
                  appearance={r.kind === "featured" ? "promotion" : "default"}
                  color={r.kind === "featured" ? "#f6f4f1" : undefined}
                  title={r.vendor.name}
                  heading={<VendorRow vendor={r.vendor} compact={r.kind === "compact"} />}
                  cardWidth={128}
                  products={r.products}
                  onQuantityChange={onQuantityChange}
                />
              ))}
            </div>
          )}
        </PageSheet>
      </ProductModalHost>
    </div>
  );
}
