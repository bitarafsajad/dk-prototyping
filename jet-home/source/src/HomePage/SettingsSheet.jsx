import { useEffect, useRef } from "react";
import SwitchRow from "../SwitchRow";
import "./SettingsSheet.css";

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
  addrFlags = {}, onAddrFlags,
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

        {onAddrFlags && (
          <section className="set__group">
            <h3 className="set__gtitle">آدرس</h3>
            <SwitchRow label="اختلال GPS" hint="موقعیت فعلی دقیق نیست" checked={!!addrFlags.jam} onChange={(on) => onAddrFlags({ ...addrFlags, jam: on })} />
            <SwitchRow label="گیرنده شخص دیگر" hint="جزئیات آدرس: نام و شماره گیرنده" checked={addrFlags.recipient !== false} onChange={(on) => onAddrFlags({ ...addrFlags, recipient: on })} />
            <SwitchRow label="انتخاب فوری با چیپ" hint="بدون «تایید آدرس»" checked={!!addrFlags.quickChip} onChange={(on) => onAddrFlags({ ...addrFlags, quickChip: on })} />
          </section>
        )}

        <button type="button" className="set__done" onClick={onClose}>تأیید</button>
      </div>
    </div>
  );
}
