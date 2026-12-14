import { useLibrary } from "../../hooks/useLibrary.js";
import { useToast } from "../../hooks/useToast.js";
import { btn, btnPrimary } from "../../lib/styles.js";

// Adds or removes an anime from this profile's list
export default function SaveButton({ anime }) {
  const { isSaved, toggleSaved } = useLibrary();
  const toast = useToast();
  const saved = isSaved(anime.id);

  return (
    <button
      onClick={() =>
        toggleSaved(anime)
          .then((added) => toast(added ? "Added to My List" : "Removed from My List"))
          .catch((err) => toast(err.message, "error"))
      }
      aria-pressed={saved}
      className={saved ? btn : btnPrimary}
    >
      {saved ? "✓ In My List" : "+ Add to My List"}
    </button>
  );
}
