import { useId } from "react";
import logoSvg from "../../assets/logo.svg?raw";

// The logo is assets/logo.svg: replace that file and the site's mark changes. Only its shapes are used;
// the fill comes from the theme (spectrum from top to bottom, accent, text, or a custom color)
const PATHS = [...logoSvg.matchAll(/<path\b[^>]*>/g)].map(([tag]) => ({
  d: tag.match(/\sd="([^"]+)"/)[1],
  rule: tag.match(/fill-rule="(\w+)"/)?.[1],
}));
const FILE_BOX = (logoSvg.match(/viewBox="([^"]+)"/)?.[1] ?? "0 0 100 100").split(/[\s,]+/).map(Number);

let measured = null;

// The artwork's real edges (files usually have empty margin around it), measured once in the browser
function artBox() {
  if (measured) return measured;
  const whole = { x: FILE_BOX[0], y: FILE_BOX[1], width: FILE_BOX[2], height: FILE_BOX[3] };
  if (typeof document === "undefined") return whole;

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("style", "position:absolute;width:1px;height:1px;opacity:0;pointer-events:none");
  const group = document.createElementNS(NS, "g");
  for (const { d } of PATHS) {
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", d);
    group.appendChild(path);
  }
  svg.appendChild(group);
  document.body.appendChild(svg);
  const { x, y, width, height } = group.getBBox();
  svg.remove();
  if (!(width > 0 && height > 0)) return whole; // couldn't measure: show the whole file rather than nothing

  const pad = Math.max(width, height) * 0.02; // keeps the soft edge of the shapes from being clipped
  measured = { x: x - pad, y: y - pad, width: width + pad * 2, height: height + pad * 2 };
  return measured;
}

// `size` is the mark's height; its width follows the logo's proportions
export default function BrandMark({ brand, size = 22 }) {
  const id = `mark-${useId().replace(/:/g, "")}`; // each copy needs its own gradient id
  const box = artBox();
  const fill =
    brand.logo === "spectrum" ? `url(#${id})` : brand.logo === "accent" ? "var(--nj-accent)" : brand.logo === "color" ? brand.logoColor : "var(--nj-text)";
  const last = brand.colors.length - 1;

  return (
    <svg
      viewBox={`${box.x} ${box.y} ${box.width} ${box.height}`}
      width={(size * box.width) / box.height}
      height={size}
      aria-hidden
      className="flex-none transition-transform duration-300 group-hover:scale-105"
    >
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1={box.y} y2={box.y + box.height} gradientUnits="userSpaceOnUse">
          {brand.colors.map((color, i) => <stop key={i} offset={i / last} stopColor={color} />)}
        </linearGradient>
      </defs>
      {PATHS.map(({ d, rule }, i) => <path key={i} d={d} fill={fill} fillRule={rule} />)}
    </svg>
  );
}
