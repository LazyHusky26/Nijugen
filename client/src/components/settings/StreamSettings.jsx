import { useEffect, useRef, useState } from "react";
import { useFetch } from "../../hooks/useFetch.js";
import { useToast } from "../../hooks/useToast.js";
import { api } from "../../lib/api.js";
import { btn, btnPrimary, btnQuiet, inputClass } from "../../lib/styles.js";
import Icon from "../ui/Icon.jsx";
import Segmented from "../ui/Segmented.jsx";
import Switch from "../ui/Switch.jsx";
import { SettingsCard } from "./SettingsCard.jsx";

// These limits match the server's services/stream.js
const MAX_PARAMS = 12;
const MAX_INSERTS = 5;
const MAX_VALUES = 20;
const JOIN_OPTIONS = [["repeat", "Repeat the name"], ["comma", "Comma list"]];
const pick = ({ url, inserts, params, sandbox }) => ({ url, inserts, params, sandbox });

function Block({ title, hint, children }) {
  return (
    <div className="py-4 first:pt-0 last:pb-0">
      <p className="text-sm font-medium">{title}</p>
      {hint && <p className="mb-2.5 text-sm text-muted">{hint}</p>}
      {children}
    </div>
  );
}

// A list of text boxes (several values of a parameter, or the choices of an insert) with add and remove
function ValueList({ values, onChange, label, placeholder, addLabel }) {
  return (
    <>
      <div className="mt-2 flex flex-col gap-2 border-l-2 border-text/10 pl-3">
        {values.map((value, v) => (
          <div key={v} className="flex items-center gap-2">
            <input
              value={value}
              onChange={(e) => onChange(values.map((x, at) => (at === v ? e.target.value : x)))}
              placeholder={placeholder}
              aria-label={`${label} ${v + 1}`}
              spellCheck={false}
              className={`${inputClass} font-mono`}
            />
            {values.length > 1 && (
              <button onClick={() => onChange(values.filter((_, at) => at !== v))} aria-label={`Remove ${label} ${v + 1}`} className={`${btnQuiet} flex-none px-2`}>
                <Icon name="close" size={14} />
              </button>
            )}
          </div>
        ))}
      </div>
      <button onClick={() => onChange([...values, ""])} disabled={values.length >= MAX_VALUES} className={`${btnQuiet} mt-2 inline-flex items-center gap-1 px-2 text-xs`}>
        <Icon name="plus" size={13} />
        {addLabel}
      </button>
    </>
  );
}

// Where videos come from: a link template (with placeholders and your own inserts) plus extra parameters, saved on this computer for every profile
export default function StreamSettings() {
  const { data, error: loadError } = useFetch("/stream");
  const toast = useToast();
  const linkInput = useRef(null);
  const [saved, setSaved] = useState(null); // the last version the server has
  const [form, setForm] = useState(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");

  useEffect(() => {
    if (!data) return;
    setSaved(data);
    setForm(pick(data));
  }, [data]);

  if (loadError) return <SettingsCard id="streaming" title="Streaming" description="Where videos come from."><p className="text-sm text-red-400">{loadError.message}</p></SettingsCard>;
  if (!form) return <SettingsCard id="streaming" title="Streaming" description="Where videos come from."><div className="nj-shimmer h-24 rounded-lg" /></SettingsCard>;

  const dirty = JSON.stringify(form) !== JSON.stringify(pick(saved));
  const set = (patch) => { setProblem(""); setForm((f) => ({ ...f, ...patch })); };
  const setParam = (i, patch) => set({ params: form.params.map((p, at) => (at === i ? { ...p, ...patch } : p)) });
  const setInsert = (i, patch) => set({ inserts: form.inserts.map((n, at) => (at === i ? { ...n, ...patch } : n)) });

  // Every {placeholder} the link can use: the built-in ones, then the user's own inserts
  const tokens = [
    ...Object.entries(saved.placeholders).map(([name, what]) => ({ name, what })),
    ...form.inserts.filter((i) => i.name).map((i) => ({ name: i.name, what: `your insert: ${i.options.filter(Boolean).join(" / ") || "no choices yet"}` })),
  ];

  // Drops a {placeholder} into the link where the cursor is
  const insert = (name) => {
    const el = linkInput.current;
    const start = el.selectionStart ?? form.url.length;
    const end = el.selectionEnd ?? start;
    const token = `{${name}}`;
    set({ url: form.url.slice(0, start) + token + form.url.slice(end) });
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(start + token.length, start + token.length); });
  };

  const save = async () => {
    setBusy(true);
    try {
      const next = await api("/stream", { method: "PUT", body: form });
      setSaved(next);
      setForm(pick(next));
      toast(next.configured ? "Streaming saved" : "Streaming link removed");
    } catch (err) {
      setProblem(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <SettingsCard id="streaming" title="Streaming" description="Where videos come from. Saved only on this computer (data/stream.json) and shared by every profile.">
      <Block title="Stream link" hint="The address of your player. Each {placeholder} is replaced with the anime and episode being watched, or with your pick from an insert.">
        <input
          ref={linkInput}
          value={form.url}
          onChange={(e) => set({ url: e.target.value })}
          placeholder="https://your-player.example/embed/{mal}/{episode}"
          spellCheck={false}
          autoComplete="off"
          aria-label="Stream link"
          className={`${inputClass} font-mono`}
        />
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-muted">Insert:</span>
          {tokens.map(({ name, what }) => (
            <button key={name} onClick={() => insert(name)} title={what} className="rounded-md border border-text/15 bg-text/5 px-2 py-0.5 font-mono text-xs transition hover:border-accent/60 active:scale-95">
              {`{${name}}`}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted">{tokens.map(({ name, what }) => `{${name}} = ${what}`).join(" · ")}</p>
      </Block>

      <Block title="Inserts" hint="Your own placeholders, for things you pick while watching, like sub or dub. Name it, list the choices, then put {name} in the link or a parameter. The first choice is the default.">
        <div className="flex flex-col gap-3">
          {form.inserts.map((item, i) => (
            <div key={i} className="nj-slide-up rounded-xl border border-text/10 bg-text/[0.03] p-3">
              <div className="flex items-center gap-2">
                <input
                  value={item.name}
                  onChange={(e) => setInsert(i, { name: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "") })}
                  placeholder="name, like audio"
                  aria-label={`Insert ${i + 1} name`}
                  spellCheck={false}
                  maxLength={20}
                  className={`${inputClass} font-mono`}
                />
                <button onClick={() => set({ inserts: form.inserts.filter((_, at) => at !== i) })} aria-label={`Remove insert ${i + 1}`} className={`${btnQuiet} flex-none px-2`}>
                  <Icon name="trash" size={15} />
                </button>
              </div>
              <ValueList values={item.options} onChange={(options) => setInsert(i, { options })} label={`Insert ${i + 1} choice`} placeholder="choice, like sub" addLabel="Add choice" />
              {item.name && <p className="mt-2 text-xs text-muted">Use it as <code className="font-mono">{`{${item.name}}`}</code> in the link.</p>}
            </div>
          ))}
        </div>
        <button onClick={() => set({ inserts: [...form.inserts, { name: "", options: ["", ""] }] })} disabled={form.inserts.length >= MAX_INSERTS} className={`${btn} mt-3 inline-flex items-center gap-1.5`}>
          <Icon name="plus" size={14} />
          Add insert
        </button>
      </Block>

      <Block title="Parameters" hint="Extra options added to the end of the link, like autoplay=1. A parameter can have several values: send them all, or switch on picking and choose one while watching. Values can use placeholders and inserts too.">
        <div className="flex flex-col gap-3">
          {form.params.map((param, i) => (
            <div key={i} className="nj-slide-up rounded-xl border border-text/10 bg-text/[0.03] p-3">
              <div className="flex items-center gap-2">
                <input value={param.key} onChange={(e) => setParam(i, { key: e.target.value })} placeholder="name" aria-label={`Parameter ${i + 1} name`} spellCheck={false} className={`${inputClass} font-mono`} />
                <button onClick={() => set({ params: form.params.filter((_, at) => at !== i) })} aria-label={`Remove parameter ${i + 1}`} className={`${btnQuiet} flex-none px-2`}>
                  <Icon name="trash" size={15} />
                </button>
              </div>
              <ValueList values={param.values} onChange={(values) => setParam(i, { values })} label={`Parameter ${i + 1} value`} placeholder="value" addLabel="Add value" />
              {param.values.length > 1 && (
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <label className="flex items-center gap-2.5 text-sm">
                    <Switch label={`Pick parameter ${i + 1} on the watch page`} checked={param.pick} onChange={(pick) => setParam(i, { pick })} />
                    Pick one on the watch page
                  </label>
                  {!param.pick && (
                    <div className="w-64 max-w-full">
                      <Segmented label={`How parameter ${i + 1} sends several values`} options={JOIN_OPTIONS} value={param.join} onChange={(join) => setParam(i, { join })} />
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
        <button onClick={() => set({ params: [...form.params, { key: "", values: [""], join: "repeat", pick: false }] })} disabled={form.params.length >= MAX_PARAMS} className={`${btn} mt-3 inline-flex items-center gap-1.5`}>
          <Icon name="plus" size={14} />
          Add parameter
        </button>
        {form.params.some((p) => p.values.length > 1 && !p.pick) && (
          <p className="mt-2 text-xs text-muted">Sending several values: "Repeat the name" sends name=a&amp;name=b, "Comma list" sends name=a,b. Use whichever your player expects.</p>
        )}
      </Block>

      <Block title="Block pop-ups and redirects" hint="Stops the player from opening new tabs or sending you elsewhere. Turn this off only if your player refuses to play.">
        <Switch label="Block pop-ups and redirects" checked={form.sandbox} onChange={(sandbox) => set({ sandbox })} />
      </Block>

      <Block title="Save">
        {saved.preview && (
          <p className="mb-3 text-xs text-muted">
            Example link, for One Piece episode 1 (with each insert on its first choice):
            <code className="mt-1 block break-all rounded-lg bg-text/5 px-3 py-2 font-mono text-text/80">{saved.preview}</code>
          </p>
        )}
        {problem && <p role="alert" className="mb-3 text-sm text-red-400">{problem}</p>}
        <div className="flex items-center gap-3">
          <button onClick={save} disabled={!dirty || busy} className={`${btnPrimary} px-4`}>{busy ? "Saving…" : "Save streaming"}</button>
          {dirty && <button onClick={() => { setProblem(""); setForm(pick(saved)); }} className={btnQuiet}>Undo changes</button>}
          <span className="text-sm text-muted">{saved.configured ? "Streaming is on." : "No link yet, so there's nothing to play."}</span>
        </div>
      </Block>
    </SettingsCard>
  );
}
