import { useState } from "react";
import { btn, btnPrimary, inputClass } from "../../lib/styles.js";
import Modal from "../ui/Modal.jsx";

// Asks for a list name; `onSubmit(name)` returns a promise, and its error shows under the box
export default function NameDialog({ title, initial = "", confirmLabel, onSubmit, onClose }) {
  const [name, setName] = useState(initial);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <Modal title={title} onClose={onClose}>
      {(close) => (
        <form
          className="mt-3"
          onSubmit={(e) => {
            e.preventDefault();
            setBusy(true);
            onSubmit(name)
              .then(() => close())
              .catch((err) => {
                setError(err.message);
                setBusy(false);
              });
          }}
        >
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={40}
            placeholder="List name"
            aria-label="List name"
            className={inputClass}
          />
          {error && <p role="alert" className="mt-2 text-sm text-red-400">{error}</p>}
          <div className="mt-5 flex justify-end gap-2">
            <button type="button" onClick={close} className={btn}>Cancel</button>
            <button type="submit" disabled={busy || !name.trim()} className={btnPrimary}>{confirmLabel}</button>
          </div>
        </form>
      )}
    </Modal>
  );
}
