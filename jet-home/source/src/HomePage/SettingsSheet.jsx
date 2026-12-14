import { useEffect, useRef } from "react";
import "./SettingsSheet.css";

/** One settings row: title (+ optional hint) and an iOS-style switch. */
function SwitchRow({ label, hint, checked, onChange, disabled }) {
  return (
    <label className={`set__row${disabled ? " is-disabled" : ""}`}>
      <span className="set__rowText">
        <span className="set__rowLabel">{label}</span>
        {hint && <span className="set__rowHint">{hint}</span>}
      </span>
      <input
        type="checkbox"
        role="switch"
        className="set__switch"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
      />
    </label>
  );
}

const CATEGORIES = [
  { id: "row", label: "دسته‌بندی ردیفی" },
  { id: "v1", label: "دسته‌بندی نسخه ۱" },
  { id: "v2", label: "دسته‌بندی نسخه ۲" },
  { id: "v3", label: "دسته‌بندی نسخه ۳" },
];

/**
 * SettingsSheet — bottom sheet opened from the Pillars grid button.
 * Plain rows: title + switch.
 *  theme "dark" | "light"   · layout "search" | "weather"
 *  weather "rain" | "sunny" · category "row" | "v1" | "v2" | "v3"
 */
export default function SettingsSheet({
  open, onClose,
  theme = "dark", onTheme,
  grabber = true, onGrabber,
  layout = "search", onLayout,
  weather, onWeather,
  category, onCategory,
}) {
  const sheetRef = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => sheetRef.current?.focus({ preventScroll: true }), 50);
    return () => { window.removeEventListener("keydown", onKey); clearTimeout(t); };
  }, [open, onClose]);

  const weatherHeader = layout === "weather";

  return (
    <div className={`set${open ? " is-open" : ""}`} aria-hidden={!open || undefined} inert={open ? undefined : ""}>
      <div className="set__scrim" onClick={onClose} />
      <div className="set__sheet" role="dialog" aria-modal="true" aria-labelledby="set-title" tabIndex={-1} ref={sheetRef}>
        <span className="set__handle" aria-hidden="true" />
        <div className="set__head">
          <h2 id="set-title" className="set__title">تنظیمات</h2>
          <button type="button" className="set__close" onClick={onClose} aria-label="بستن">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.7 5.3 12 10.6l5.3-5.3 1.4 1.4-5.3 5.3 5.3 5.3-1.4 1.4-5.3-5.3-5.3 5.3-1.4-1.4 5.3-5.3-5.3-5.3z" fill="currentColor" /></svg>
          </button>
        </div>

        <section className="set__group">
          <h3 className="set__gtitle">ظاهر</h3>
          <SwitchRow
            label="حالت تیره"
            hint={weatherHeader ? "فقط با سربرگ جستجو" : "پیلار تیره و صفحه‌ی مشکی"}
            checked={theme === "dark"}
            disabled={weatherHeader}
            onChange={(on) => onTheme?.(on ? "dark" : "light")}
          />
          <SwitchRow
            label="Grabber"
            hint={theme === "dark" && !weatherHeader ? "دستگیره‌ی بالای شیت" : "فقط در حالت تیره"}
            checked={grabber}
            disabled={theme !== "dark" || weatherHeader}
            onChange={(on) => onGrabber?.(on)}
          />
        </section>

        <section className="set__group">
          <h3 className="set__gtitle">سربرگ</h3>
          <SwitchRow
            label="سربرگ آب‌وهوا"
            hint="نسخه‌ی قبلی"
            checked={weatherHeader}
            onChange={(on) => onLayout?.(on ? "weather" : "search")}
          />
          <SwitchRow
            label="پس‌زمینه‌ی آفتابی"
            hint={weatherHeader ? "خاموش: بارانی" : "فقط با سربرگ آب‌وهوا"}
            checked={weather === "sunny"}
            disabled={!weatherHeader}
            onChange={(on) => onWeather?.(on ? "sunny" : "rain")}
          />
        </section>

        <section className="set__group">
          <h3 className="set__gtitle">نوع دسته‌بندی</h3>
          {CATEGORIES.map((c) => (
            <SwitchRow
              key={c.id}
              label={c.label}
              checked={category === c.id}
              onChange={(on) => onCategory?.(on ? c.id : "row")}
            />
          ))}
        </section>

        <button type="button" className="set__done" onClick={onClose}>تأیید</button>
      </div>
    </div>
  );
}
