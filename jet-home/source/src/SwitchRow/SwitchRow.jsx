import "./SwitchRow.css";

/**
 * SwitchRow — one settings row: title (+ optional hint) and an iOS-style switch (51 × 31).
 *  label, hint, checked, onChange(bool), disabled
 * RTL: "on" moves the knob to the left; on = #ED1944.
 */
export default function SwitchRow({ label, hint, checked, onChange, disabled, className = "" }) {
  return (
    <label className={`swrow${disabled ? " is-disabled" : ""} ${className}`.trim()}>
      <span className="swrow__text">
        <span className="swrow__label">{label}</span>
        {hint && <span className="swrow__hint">{hint}</span>}
      </span>
      <input
        type="checkbox"
        role="switch"
        className="swrow__switch"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
      />
    </label>
  );
}
