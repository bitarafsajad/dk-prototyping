import "./Grabber.css";

/** Grabber — the 32 × 6 sheet handle (Figma 2817:7633, surface/terra - tertiary #EFEEEB). */
export default function Grabber({ className = "", style }) {
  return <span className={`grabber ${className}`.trim()} style={style} aria-hidden="true" />;
}
