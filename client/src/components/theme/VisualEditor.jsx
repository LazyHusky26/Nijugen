import Section from "../ui/Section.jsx";
import Slider from "../ui/Slider.jsx";
import ColorField from "./ColorField.jsx";
import ContrastNotes from "./ContrastNotes.jsx";
import BackgroundEditor from "./BackgroundEditor.jsx";
import FontPicker from "./FontPicker.jsx";

const COLOR_LABELS = {
  bg: "Background",
  surface: "Cards and inputs",
  text: "Text",
  muted: "Muted text",
  accent: "Accent",
};

export default function VisualEditor({ theme, onChange }) {
  const setColor = (key, value) => onChange({ ...theme, colors: { ...theme.colors, [key]: value } });

  return (
    <div>
      <Section title="Colors">
        {Object.entries(COLOR_LABELS).map(([key, label]) => (
          <ColorField key={key} label={label} value={theme.colors[key]} onChange={(value) => setColor(key, value)} />
        ))}
        <ContrastNotes colors={theme.colors} />
      </Section>

      <Section title="Background">
        <BackgroundEditor background={theme.background} onChange={(background) => onChange({ ...theme, background })} />
      </Section>

      <Section title="Type">
        <FontPicker value={theme.font} onChange={(font) => onChange({ ...theme, font })} />
      </Section>

      <Section title="Shape">
        <Slider label="Corner roundness" unit="px" value={theme.radius} min={0} max={32} onChange={(radius) => onChange({ ...theme, radius })} />
      </Section>
    </div>
  );
}
