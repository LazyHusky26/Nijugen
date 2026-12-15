import { useLibrary } from "../../hooks/useLibrary.js";
import { btn, btnPrimary } from "../../lib/styles.js";
import Icon from "../ui/Icon.jsx";

// Opens the "Save to list" pop-up for this anime
export default function SaveButton({ anime }) {
  const { isSaved, openPicker } = useLibrary();
  const saved = isSaved(anime.id);

  return (
    <button
      onClick={() => openPicker(anime)}
      aria-haspopup="dialog"
      className={`${saved ? btn : btnPrimary} inline-flex items-center gap-1.5 px-4 py-2`}
    >
      <Icon name={saved ? "check" : "plus"} size={16} />
      {saved ? "Saved" : "Add to list"}
    </button>
  );
}
