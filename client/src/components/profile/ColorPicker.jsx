import Icon from "../ui/Icon.jsx";

export const PROFILE_COLORS = ["#f43f5e", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899"];

// A row of color dots; the chosen one gets a check
export default function ColorPicker({ value, onChange, className = "justify-center" }) {
  return (
    <div role="radiogroup" aria-label="Color" className={`flex flex-wrap gap-2.5 ${className}`}>
      {PROFILE_COLORS.map((color) => (
        <button
          type="button"
          key={color}
          role="radio"
          aria-checked={value === color}
          aria-label={color}
          onClick={() => onChange(color)}
          className={`flex h-8 w-8 items-center justify-center rounded-full text-white transition duration-150 hover:scale-110 active:scale-95 ${
            value === color ? "ring-2 ring-text ring-offset-2 ring-offset-bg" : ""
          }`}
          style={{ backgroundColor: color }}
        >
          {value === color && <Icon name="check" size={15} />}
        </button>
      ))}
    </div>
  );
}
