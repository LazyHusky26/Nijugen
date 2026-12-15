import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useLibrary } from "../hooks/useLibrary.js";
import { useToast } from "../hooks/useToast.js";
import { btn, btnPrimary } from "../lib/styles.js";
import AnimeGrid from "../components/anime/AnimeGrid.jsx";
import NameDialog from "../components/lists/NameDialog.jsx";
import ConfirmDialog from "../components/ui/ConfirmDialog.jsx";
import Icon from "../components/ui/Icon.jsx";

// A pill in the row of lists
function Tab({ to, active, name, count }) {
  return (
    <Link
      to={to}
      aria-current={active ? "page" : undefined}
      className={`flex flex-none items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition ${
        active ? "bg-accent font-semibold text-white" : "border border-text/15 bg-text/5 hover:border-text/30 hover:bg-text/10"
      }`}
    >
      {name}
      <span className={`text-xs ${active ? "text-white/80" : "text-muted"}`}>{count}</span>
    </Link>
  );
}

// My List, plus any lists you made; /list/<id> shows one of yours
export default function MyListPage() {
  const { listId } = useParams();
  const { saved, lists, ready, createList, renameList, deleteList } = useLibrary();
  const toast = useToast();
  const navigate = useNavigate();
  const [dialog, setDialog] = useState(null); // "new" | "rename" | "delete"

  const list = listId ? lists.find((l) => l.id === listId) : null;
  const items = listId ? list?.items ?? [] : saved;

  if (listId && !list) {
    return ready ? (
      <div className="nj-glass mx-auto mt-10 max-w-md rounded-2xl p-8 text-center">
        <p className="text-lg font-semibold">That list doesn't exist</p>
        <p className="mt-1 text-sm text-muted">It may have been deleted.</p>
        <Link to="/list" className={`${btnPrimary} mt-5 inline-block px-5 py-2.5`}>Back to My List</Link>
      </div>
    ) : null;
  }

  return (
    <>
      <nav aria-label="Your lists" className="nj-no-scrollbar -mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-1">
        <Tab to="/list" active={!listId} name="My List" count={saved.length} />
        {lists.map((l) => (
          <Tab key={l.id} to={`/list/${l.id}`} active={l.id === listId} name={l.name} count={l.items.length} />
        ))}
        <button onClick={() => setDialog("new")} className={`${btn} flex flex-none items-center gap-1.5 whitespace-nowrap rounded-full`}>
          <Icon name="plus" size={14} />
          New list
        </button>
      </nav>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-baseline gap-3">
          <h1 className="truncate text-3xl font-bold tracking-tight">{list ? list.name : "My List"}</h1>
          {items.length > 0 && <span className="flex-none text-sm text-muted">{items.length} {listId ? "anime" : "saved"}</span>}
        </div>
        {list && (
          <div className="flex gap-2">
            <button onClick={() => setDialog("rename")} className={`${btn} inline-flex items-center gap-1.5`}>
              <Icon name="pencil" size={14} />
              Rename
            </button>
            <button onClick={() => setDialog("delete")} className={`${btn} inline-flex items-center gap-1.5`}>
              <Icon name="trash" size={14} />
              Delete
            </button>
          </div>
        )}
      </div>

      {items.length ? (
        <AnimeGrid items={items} />
      ) : (
        <div className="nj-glass mx-auto mt-10 max-w-md rounded-2xl p-8 text-center">
          <p className="text-lg font-semibold">{list ? "This list is empty" : "Nothing saved yet"}</p>
          <p className="mt-1 text-sm text-muted">
            {list ? "Press the + on any cover and tick this list to add it." : "Press the + on any cover, or “Add to list” on an anime page, to keep it here."}
          </p>
          <Link to="/search" className={`${btnPrimary} mt-5 inline-block px-5 py-2.5`}>Browse anime</Link>
        </div>
      )}

      {dialog === "new" && (
        <NameDialog
          title="New list"
          confirmLabel="Create"
          onSubmit={(name) => createList(name).then((next) => navigate(`/list/${next.lists.at(-1).id}`))}
          onClose={() => setDialog(null)}
        />
      )}
      {dialog === "rename" && (
        <NameDialog
          title="Rename list"
          initial={list.name}
          confirmLabel="Save"
          onSubmit={(name) => renameList(list.id, name)}
          onClose={() => setDialog(null)}
        />
      )}
      {dialog === "delete" && (
        <ConfirmDialog
          title={`Delete "${list.name}"?`}
          message="The list is removed. The anime stay in your other lists and on the site."
          confirmLabel="Delete list"
          danger
          onConfirm={() => {
            navigate("/list"); // leave first, so the page never shows a list that's already gone
            deleteList(list.id).catch((err) => toast(err.message, "error"));
          }}
          onClose={() => setDialog(null)}
        />
      )}
    </>
  );
}
