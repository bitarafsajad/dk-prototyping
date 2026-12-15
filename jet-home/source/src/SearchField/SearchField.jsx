import { useState } from "react";
import { SEARCH, MIC, X_CIRCLE } from "../shared/icons";
import "../shared/surface.css";
import "./SearchField.css";

/** SearchTicker — «جستجوی» + a rotating suggestion (5 items, 10.25s loop; the list repeats its
 *  first item so the loop is seamless). Shared by SearchField and the home SearchHeader. */
export function SearchTicker({ suggestions = [] }) {
  const list = [...suggestions, suggestions[0]];
  return (
    <span className="sfield__ticker">
      <span className="sfield__track" style={{ "--n": suggestions.length }}>
        {list.map((t, i) => <span key={i}>{t}</span>)}
      </span>
    </span>
  );
}

/**
 * SearchField — THE search field (the home page's, Figma SearchField 2583:8240), 52 tall:
 * #F5F5F5, 1px #D6D6D6 border, white inner shadow over the border, 0 4 16 drop shadow.
 * [search icon 24 at 14] [placeholder at 52, 15/28 Medium #737373] [mic 44 at 4] — RTL.
 *  placeholder  fixed text («جستجوی فروشگاه») — or
 *  suggestions  [..] → «جستجوی» + rotating suggestion (as on the home page)
 *  inputId      a real (transparent) search input over the field; else the field is one button
 *  shadow       drop shadow on/off (default on, as on the home page)
 *  onClick, onVoiceClick
 *
 * Live mode — pass `value` (the search page): a real, visible input (15/24 Medium, red caret);
 * the placeholder shows only while it is empty, and once there is text the mic turns into a
 * clear button (x-circle-fill #999, Figma 865:43707). The phone's own keyboard is used.
 *  value, onValueChange(text), onSubmit(text), onClear(), onFocus, onBlur, inputRef, inputId
 *
 * The home SearchHeader draws this same field (and morphs it into its scroll circle).
 */
export default function SearchField({
  placeholder = "جستجو",
  suggestions,
  inputId,
  inputLabel = "جستجو",
  onClick,
  onVoiceClick,
  shadow = true,
  className = "",
  style,
  value,
  onValueChange,
  onSubmit,
  onClear,
  onFocus,
  onBlur,
  inputRef,
}) {
  const live = value !== undefined;
  const filled = live && value !== "";
  const [focused, setFocused] = useState(false);       // the 2px stroke (not :focus-within: WebKit
                                                        // drops that while its window is inactive)
  const cls = `sfield${shadow ? "" : " sfield--flat"}${live ? " sfield--live" : ""}${filled ? " is-filled" : ""}${live && focused ? " is-focused" : ""} ${className}`.trim();
  const ph = (
    <span className="sfield__ph" aria-hidden="true">
      {suggestions?.length ? <><SearchTicker suggestions={suggestions} /><span>جستجوی</span></> : <span>{placeholder}</span>}
    </span>
  );
  const icon = (
    <span className="sfield__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d={SEARCH} fill="#999" /></svg>
    </span>
  );

  if (live) {
    return (
      <form
        className={cls}
        role="search"
        style={style}
        action=""
        onSubmit={(e) => { e.preventDefault(); onSubmit?.(value); }}
      >
        <input
          ref={inputRef}
          id={inputId}
          className="sfield__live"
          type="search"
          dir="rtl"
          enterKeyHint="search"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label={inputLabel}
          value={value}
          onInput={(e) => onValueChange?.(e.currentTarget.value)}
          onFocus={(e) => { setFocused(true); onFocus?.(e); }}
          onBlur={(e) => { setFocused(false); onBlur?.(e); }}
        />
        {!filled && ph}
        {filled ? (
          <button
            type="button"
            className="sfield__mic sfield__clear"
            aria-label="پاک کردن"
            onPointerDown={(e) => e.preventDefault()}      /* keep the keyboard up */
            onClick={onClear}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={X_CIRCLE} fill="#999999" fillRule="evenodd" /></svg>
          </button>
        ) : (
          <button type="button" className="sfield__mic" onClick={onVoiceClick} aria-label="جستجوی صوتی">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={MIC} fill="#999999" /></svg>
          </button>
        )}
        {icon}
      </form>
    );
  }

  return (
    <div className={cls} role="search" style={style}>
      {inputId
        ? <input id={inputId} type="search" aria-label={inputLabel} className="sfield__input" />
        : <button type="button" className="sfield__hit" onClick={onClick} aria-label={placeholder} />}
      {ph}
      <button type="button" className="sfield__mic" onClick={onVoiceClick} aria-label="جستجوی صوتی">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={MIC} fill="#999999" /></svg>
      </button>
      {icon}
    </div>
  );
}
