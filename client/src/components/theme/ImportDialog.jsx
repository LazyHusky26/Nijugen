import { useState } from "react";
import { btn } from "../../lib/styles.js";
import Modal from "../ui/Modal.jsx";

// Drop a theme file or click to choose one; `onImport(file)` throws to show an error here
export default function ImportDialog({
  onImport,
  onClose,
  title = "Import a theme",
  hint = "Pick a theme file someone exported from Nijugen.",
}) {
  const [error, setError] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleFile(file, close) {
    if (!file || busy) return;
    setBusy(true);
    setError(null);
    try {
      await onImport(file);
      close();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal title={title} onClose={onClose}>
      {(close) => (
        <>
          <p className="mt-2 text-sm text-muted">{hint}</p>
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              handleFile(e.dataTransfer.files[0], close);
            }}
            className={`mt-4 flex cursor-pointer flex-col items-center gap-1 rounded-lg border-2 border-dashed px-4 py-9 text-center text-sm transition ${
              dragging ? "scale-[1.01] border-accent bg-bg text-accent" : "border-text/25 text-muted hover:border-accent hover:text-accent"
            }`}
          >
            <span className="font-medium text-text">{busy ? "Importing" : dragging ? "Drop to import" : "Drop a file here"}</span>
            <span>or click to choose one</span>
            <input
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files[0];
                e.target.value = "";
                handleFile(file, close);
              }}
            />
          </label>
          {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
          <div className="mt-5 flex justify-end">
            <button onClick={close} className={btn}>Cancel</button>
          </div>
        </>
      )}
    </Modal>
  );
}
