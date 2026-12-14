import { sampleColor, spectrumCss } from "../../lib/brand.js";

const NAME = "Nijugen";

// The "Nijugen" text in the color style the theme picked: plain, accent, one gradient, or a different color per letter
export default function Wordmark({ brand, className = "" }) {
  if (brand.wordmark === "letters") {
    return (
      <span className={className}>
        {[...NAME].map((letter, i) => (
          <span key={i} style={{ color: sampleColor(brand.colors, i / (NAME.length - 1)) }}>{letter}</span>
        ))}
      </span>
    );
  }
  if (brand.wordmark === "spectrum") {
    return (
      <span className={className} style={{ backgroundImage: spectrumCss(brand.colors), WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
        {NAME}
      </span>
    );
  }
  return <span className={`${className} ${brand.wordmark === "accent" ? "text-accent" : ""}`}>{NAME}</span>;
}
