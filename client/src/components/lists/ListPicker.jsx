import { useState } from "react";
import { useLibrary } from "../../hooks/useLibrary.js";
import { useToast } from "../../hooks/useToast.js";
import { displayTitle } from "../../lib/anime.js";
import { btn, btnPrimary, btnQuiet, inputClass } from "../../lib/styles.js";
import Icon from "../ui/Icon.jsx";
import Modal from "../ui/Modal.jsx";

// "Save to list": tick the lists this anime belongs in (each tick applies at once), or make a new list for it
export default function ListPicker({ anime, onClose }) {
  const { saved, lists, toggleInList, createList } = useLibrary();
  const toast = useToast();
  const [naming, setNaming] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const rows = [{ id: "saved", name: "My List", items: saved }, ...lists];

  const toggle = (listId) => toggleInList(listId, anime).catch((err) => toast(err.message, "error"));

  const create = (e) => {
    e.preventDefault();
    createList(name, anime)
      .then(() => {
        setNaming(false);
        setName("");
        setError("");
      })
      .catch((err) => setError(err.message));
  };

  return (
    <Modal title="Save to list" onClose={onClose}>
      {(close) => (
        <>
          <div className="mt-3 flex items-center gap-3">
            <img src={anime.coverImage.large} alt="" className="h-14 w-10 flex-none rounded object-cover ring-1 ring-text/10" />
            <p className="line-clamp-2 text-sm font-medium leading-snug">{displayTitle(anime.title)}</p>
          </div>

          <div role="group" aria-label="Lists" className="mt-4 max-h-72 overflow-y-auto">
            {rows.map((row) => {
              const on = row.items.some((a) => a.id === anime.id);
              return (
                <button
                  key={row.id}
                  role="checkbox"
                  aria-checked={on}
                  onClick={() => toggle(row.id)}
                  className="flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left text-sm transition hover:bg-text/5 active:scale-[.99]"
                >
                  <span className={`flex h-5 w-5 flex-none items-center justify-center rounded-md border transition ${on ? "border-accent bg-accent text-white" : "border-text/30"}`}>
                    {on && <Icon name="check" size={14} />}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{row.name}</span>
                  <span className="text-xs text-muted">{row.items.length}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-2 border-t border-text/10 pt-3">
            {naming ? (
              <form onSubmit={create}>
                <div className="flex gap-2">
                  <input
                    autoFocus
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={40}
                    placeholder="Name your new list"
                    aria-label="New list name"
                    className={inputClass}
                  />
                  <button type="submit" disabled={!name.trim()} className={`${btnPrimary} flex-none`}>Create</button>
                </div>
                {error && <p role="alert" className="mt-2 text-sm text-red-400">{error}</p>}
              </form>
            ) : (
              <button onClick={() => setNaming(true)} className={`${btnQuiet} inline-flex items-center gap-1.5`}>
                <Icon name="plus" size={16} />
                New list
              </button>
            )}
          </div>

          <div className="mt-4 flex justify-end">
            <button onClick={close} className={btn}>Done</button>
          </div>
        </>
      )}
    </Modal>
  );
}
