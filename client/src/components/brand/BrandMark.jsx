import { useId } from "react";

// The 二 mark (the first character of 二次元): two bars, the lower one longer. Filled by the theme's brand settings
export default function BrandMark({ brand, size = 22 }) {
  const id = `mark-${useId().replace(/:/g, "")}`; // each copy needs its own gradient id
  const fill = brand.logo === "spectrum" ? `url(#${id})` : brand.logo === "accent" ? "var(--nj-accent)" : "var(--nj-text)";
  const last = brand.colors.length - 1;

  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden className="flex-none">
      <defs>
        <linearGradient id={id} x1="3" x2="21" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          {brand.colors.map((color, i) => <stop key={i} offset={i / last} stopColor={color} />)}
        </linearGradient>
      </defs>
      <rect x="6" y="6.5" width="12" height="3.4" rx="1.7" fill={fill} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
      <rect x="3" y="14.1" width="18" height="3.4" rx="1.7" fill={fill} className="transition-transform duration-300 group-hover:translate-x-0.5" />
    </svg>
  );
}
