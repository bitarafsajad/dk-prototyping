import "../shared/surface.css";
import "./CircleButton.css";

/**
 * CircleButton — round icon button (Button circle, Figma 2583:8119).
 *  variant "outline"  52, the search-field surface (#F5F5F5, 1px #D6D6D6, white inner shadow over it); pressed 0.96
 *          "glass"    44, on photos/covers: #F5F5F5 16%, stroke 24%, glow 8%; pressed 44 → 48
 *  size     "large" (default: outline 52, glass 44) | "medium" (44) | "small" (32, 20px icon) — Figma Button sizes
 *  label (aria-label), onClick, children = 24px icon (inherits currentColor)
 */
export default function CircleButton({ variant = "outline", size, label, onClick, children, className = "", ...rest }) {
  return (
    <button type="button" className={`cbtn cbtn--${variant}${size && size !== "large" ? ` cbtn--${size}` : ""} ${className}`.trim()} aria-label={label} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
