import { spectrumCss } from "../../lib/brand.js";
import { EFFECT_LIST } from "../../lib/effects/presets.js";
import { titleCase } from "../../lib/anime.js";
import Section from "../ui/Section.jsx";
import Slider from "../ui/Slider.jsx";
import ColorField from "./ColorField.jsx";
import ContrastNotes from "./ContrastNotes.jsx";
import BackgroundEditor from "./BackgroundEditor.jsx";
import FontPicker from "./FontPicker.jsx";
import BrandEditor from "./BrandEditor.jsx";
import EffectEditor from "./EffectEditor.jsx";

const COLOR_LABELS = {
  bg: "Background",
  surface: "Cards and inputs",
  text: "Text",
  muted: "Muted text",
  accent: "Accent",
};

// The theme's settings as folding groups; each shows a short summary while closed
export default function VisualEditor({ theme, onChange }) {
  const setColor = (key, value) => onChange({ ...theme, colors: { ...theme.colors, [key]: value } });
  const effectLabel = EFFECT_LIST.find(([id]) => id === theme.effect.preset)?.[1];

  const colorDots = (
    <span className="flex gap-1">
      {Object.entries(theme.colors).map(([key, color]) => (
        <span key={key} className="h-3.5 w-3.5 rounded-full border border-text/20" style={{ backgroundColor: color }} />
      ))}
    </span>
  );

  return (
    <div>
      <Section title="Colors" hint={colorDots} defaultOpen>
        {Object.entries(COLOR_LABELS).map(([key, label]) => (
          <ColorField key={key} label={label} value={theme.colors[key]} onChange={(value) => setColor(key, value)} />
        ))}
        <ContrastNotes colors={theme.colors} />
      </Section>

      <Section title="Background" hint={titleCase(theme.background.type)}>
        <BackgroundEditor background={theme.background} onChange={(background) => onChange({ ...theme, background })} />
      </Section>

      <Section title="Effects" hint={effectLabel}>
        <EffectEditor theme={theme} onChange={(effect) => onChange({ ...theme, effect })} />
      </Section>

      <Section
        title="Brand"
        hint={<span className="h-2 w-14 rounded-full" style={{ backgroundImage: spectrumCss(theme.brand.colors) }} />}
      >
        <BrandEditor brand={theme.brand} accent={theme.colors.accent} onChange={(brand) => onChange({ ...theme, brand })} />
      </Section>

      <Section title="Type" hint={titleCase(theme.font)}>
        <FontPicker value={theme.font} onChange={(font) => onChange({ ...theme, font })} />
      </Section>

      <Section title="Shape" hint={`${theme.radius}px corners`}>
        <Slider label="Corner roundness" unit="px" min={0} max={32} value={theme.radius} onChange={(radius) => onChange({ ...theme, radius })} />
      </Section>
    </div>
  );
}
