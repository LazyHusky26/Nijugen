import { btn, btnDanger, btnPrimary } from "../../lib/styles.js";
import Modal from "./Modal.jsx";

// Cancel comes first so it gets the focus; confirming is a deliberate click
export default function ConfirmDialog({ title, message, confirmLabel, danger = false, onConfirm, onClose }) {
  return (
    <Modal title={title} onClose={onClose}>
      {(close) => (
        <>
          <p className="mt-2 text-sm text-muted">{message}</p>
          <div className="mt-5 flex justify-end gap-2">
            <button onClick={close} className={btn}>Cancel</button>
            <button
              onClick={() => {
                onConfirm();
                close();
              }}
              className={danger ? btnDanger : btnPrimary}
            >
              {confirmLabel}
            </button>
          </div>
        </>
      )}
    </Modal>
  );
}
