import { useEffect, useState } from "react";
import { useTheme } from "../hooks/useTheme.js";
import { useThemes } from "../hooks/useThemes.js";
import { useFetch } from "../hooks/useFetch.js";
import { useToast } from "../hooks/useToast.js";
import { createTheme, updateTheme, deleteTheme, exportTheme, importTheme } from "../lib/themeApi.js";
import { downloadJson, fileSafe } from "../lib/download.js";
import { btn } from "../lib/styles.js";
import ThemeRail from "../components/theme/ThemeRail.jsx";
import ThemeToolbar from "../components/theme/ThemeToolbar.jsx";
import ThemeEditor from "../components/theme/ThemeEditor.jsx";
import ImportDialog from "../components/theme/ImportDialog.jsx";
import SaveBar from "../components/theme/SaveBar.jsx";

export default function ThemesPage() {
  const { themeId: activeId, setActiveTheme, reload: reloadActive } = useTheme();
  const { themes, reload } = useThemes();
  const { data: trending } = useFetch("/anime?list=trending&perPage=6");
  const toast = useToast();
  const [editingId, setEditingId] = useState(activeId);
  const [draft, setDraft] = useState(null); // { id, name, theme }: the unsaved copy being edited
  const [importing, setImporting] = useState(false);

  const editing = themes.find((t) => t.id === editingId);
  const saved = editing && { id: editing.id, name: editing.name, theme: editing.theme };
  // The draft can briefly belong to the previously selected theme, so only trust it when ids match
  const ready = !!editing && draft?.id === editing.id;
  const dirty = ready && JSON.stringify(draft) !== JSON.stringify(saved);

  // Start a fresh draft whenever a different theme is picked
  useEffect(() => {
    if (editing) setDraft({ id: editing.id, name: editing.name, theme: editing.theme });
  }, [editing?.id]);

  // If the edited theme disappeared (deleted), go back to the active one
  useEffect(() => {
    if (themes.length && !editing) setEditingId(themes.some((t) => t.id === activeId) ? activeId : themes[0].id);
  }, [themes, editing, activeId]);

  // Runs an action and reports the result as a toast
  async function run(action, success) {
    try {
      await action();
      toast(success);
    } catch (err) {
      toast(err.message, "error");
    }
  }

  async function copyAndEdit(name, theme) {
    const created = await createTheme({ name, theme });
    await reload();
    setEditingId(created.id);
    return created;
  }

  const nameOf = (id) => themes.find((t) => t.id === id)?.name;

  const actions = {
    apply: (id) => run(() => setActiveTheme(id), `Now using “${nameOf(id)}”`),
    duplicate: (item) => run(() => copyAndEdit(`${item.name} copy`, item.theme), `Duplicated “${item.name}”`),
    export: (item) =>
      run(async () => downloadJson(`${fileSafe(item.name)}.nijugen-theme.json`, await exportTheme(item.id)), `Exported “${item.name}”`),
    remove: (id) => {
      const name = nameOf(id);
      return run(async () => {
        await deleteTheme(id);
        await reload();
        await reloadActive();
      }, `Deleted “${name}”`);
    },
  };

  async function importFile(file) {
    let data;
    try {
      data = JSON.parse(await file.text());
    } catch {
      throw new Error("That file isn't valid JSON.");
    }
    const created = await importTheme(data);
    await reload();
    setEditingId(created.id);
    toast(`Imported “${created.name}”`);
  }

  const save = () =>
    run(async () => {
      const result = await updateTheme(editing.id, { name: draft.name, theme: draft.theme });
      await reload();
      if (editing.id === activeId) await reloadActive();
      // Take the server's version (it trims names) so the page doesn't think there's still something to save
      setDraft({ id: result.id, name: result.name, theme: result.theme });
    }, "Changes saved");

  const saveAsNew = () =>
    run(() => copyAndEdit(draft.name === editing.name ? `${draft.name} copy` : draft.name, draft.theme), "Saved as a new theme");

  const createNew = () =>
    run(() => copyAndEdit("New theme", themes.find((t) => t.id === activeId).theme), "Created a new theme");

  return (
    <div className="pb-24">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Themes</h1>
          <p className="text-sm text-muted">Colors, background and type for your profile.</p>
        </div>
        <button onClick={() => setImporting(true)} className={btn}>Import theme</button>
      </div>

      <ThemeRail themes={themes} activeId={activeId} editingId={editingId} onSelect={setEditingId} onCreate={createNew} />

      {ready && (
        // One keyed wrapper: picking another theme replaces the whole block (siblings must never share a key)
        <div key={editing.id}>
          <ThemeToolbar
            item={editing}
            name={draft.name}
            active={editing.id === activeId}
            onName={(name) => setDraft({ ...draft, name })}
            actions={actions}
          />
          <div className="nj-enter">
            <ThemeEditor draft={draft} onChange={setDraft} covers={trending?.media} />
          </div>
        </div>
      )}

      {dirty && (
        <SaveBar builtIn={editing.builtIn} onRevert={() => setDraft(saved)} onSave={save} onSaveAsNew={saveAsNew} />
      )}

      {importing && <ImportDialog onImport={importFile} onClose={() => setImporting(false)} />}
    </div>
  );
}
