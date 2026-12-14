import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch.js";
import { useLibrary } from "../hooks/useLibrary.js";
import { usePreferences } from "../hooks/usePreferences.js";
import { useToast } from "../hooks/useToast.js";
import { displayTitle } from "../lib/anime.js";
import { btn, btnPrimary } from "../lib/styles.js";
import ErrorMessage from "../components/ui/ErrorMessage.jsx";
import Icon from "../components/ui/Icon.jsx";
import Segmented from "../components/ui/Segmented.jsx";
import Select from "../components/ui/Select.jsx";

// Prev / Next: a link while there's somewhere to go, a dimmed button when there isn't
function Step({ to, disabled, children }) {
  const className = `${btn} inline-flex items-center gap-1.5`;
  return disabled ? <button disabled className={className}>{children}</button> : <Link to={to} replace className={className}>{children}</Link>;
}

const RANGE_SIZE = 100; // episodes per tab, so long series don't need endless scrolling

// The episode numbers as a grid; anything over 100 episodes is split into tabs (1-100, 101-200, ...)
function EpisodeList({ animeId, count, current, seen }) {
  const list = useRef(null);
  const tabs = useRef(null);
  const ranges = Math.ceil(count / RANGE_SIZE);
  const rangeOf = (episode) => Math.min(Math.floor((episode - 1) / RANGE_SIZE), ranges - 1);
  const [picked, setPicked] = useState(rangeOf(current));
  const active = Math.min(picked, ranges - 1);
  const first = active * RANGE_SIZE + 1;
  const last = Math.min(count, first + RANGE_SIZE - 1);

  // Moving to an episode in another range (Next, Previous) takes the tabs along
  useEffect(() => {
    setPicked(rangeOf(current));
  }, [current]); // eslint-disable-line react-hooks/exhaustive-deps

  // The selected tab slides into view in the row
  useEffect(() => {
    const row = tabs.current;
    const tab = row?.querySelector("[aria-selected=true]");
    if (tab) row.scrollTo({ left: tab.offsetLeft - row.clientWidth / 2 + tab.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  // The mouse wheel scrolls the tab row sideways (until it reaches an end, then the page scrolls as usual)
  useEffect(() => {
    const row = tabs.current;
    if (!row) return;
    const onWheel = (e) => {
      const atStart = row.scrollLeft <= 0 && e.deltaY < 0;
      const atEnd = row.scrollLeft >= row.scrollWidth - row.clientWidth - 1 && e.deltaY > 0;
      if (Math.abs(e.deltaX) >= Math.abs(e.deltaY) || atStart || atEnd) return;
      e.preventDefault();
      row.scrollLeft += e.deltaY;
    };
    row.addEventListener("wheel", onWheel, { passive: false });
    return () => row.removeEventListener("wheel", onWheel);
  }, [ranges > 1]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keep the current episode in view inside the list (without moving the page); another range starts at the top
  useEffect(() => {
    const box = list.current;
    const el = box?.querySelector("[aria-current=true]");
    box.scrollTop = el ? el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2 : 0;
  }, [current, active]);

  return (
    <aside className="nj-glass rounded-2xl p-4" aria-label="Episodes">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="font-semibold tracking-tight">Episodes</h2>
        <span className="text-xs text-muted">{seen.size} of {count} opened</span>
      </div>

      {ranges > 1 && (
        <div
          ref={tabs}
          role="tablist"
          aria-label="Episode ranges"
          className="nj-no-scrollbar relative -mx-4 mb-3 flex gap-1.5 overflow-x-auto px-4 py-1 [mask-image:linear-gradient(to_right,transparent,#000_16px,#000_calc(100%-16px),transparent)]"
        >
          {Array.from({ length: ranges }, (_, r) => {
            const from = r * RANGE_SIZE + 1;
            const to = Math.min(count, from + RANGE_SIZE - 1);
            const on = r === active;
            return (
              <button
                key={r}
                role="tab"
                aria-selected={on}
                onClick={() => setPicked(r)}
                className={`relative flex-none rounded-md px-2.5 py-1 text-xs tabular-nums transition active:scale-95 ${on ? "bg-accent font-semibold text-white shadow-md shadow-accent/25" : "bg-text/10 text-muted hover:bg-text/20 hover:text-text"}`}
              >
                {from}–{to}
                {r === rangeOf(current) && !on && <span aria-hidden className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-accent ring-2 ring-bg" />}
              </button>
            );
          })}
        </div>
      )}

      <div ref={list} className="relative grid max-h-80 grid-cols-6 gap-1.5 overflow-y-auto overscroll-contain pr-1 sm:grid-cols-8 xl:max-h-[32rem] xl:grid-cols-5 2xl:grid-cols-6">
        {Array.from({ length: last - first + 1 }, (_, i) => first + i).map((n) => (
          <Link
            key={n}
            to={`/watch/${animeId}/${n}`}
            replace
            aria-current={n === current}
            className={`rounded-lg py-2 text-center text-sm tabular-nums transition active:scale-95 ${
              n === current ? "bg-accent font-semibold text-white shadow-md shadow-accent/25" : seen.has(n) ? "bg-text/5 text-muted hover:bg-text/10" : "bg-text/10 font-medium hover:bg-text/20"
            }`}
          >
            {n}
          </Link>
        ))}
      </div>
    </aside>
  );
}

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1).replace(/_/g, " ");

// One thing to pick while watching (the ready-made Track, one of the user's inserts, or a parameter set to be picked).
// A few choices show as buttons, many as a dropdown; Track is always a dropdown
function InsertPicker({ insert, value, onChange }) {
  const label = insert.label ?? capitalize(insert.name);
  const options = insert.options.map((o) => [o, insert.labels?.[o] ?? capitalize(o)]);
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-muted">{label}</span>
      {insert.dropdown || options.length > 4 ? (
        <div className="w-40"><Select label={label} options={options} value={value} onChange={onChange} /></div>
      ) : (
        <div className="min-w-40"><Segmented label={label} options={options} value={value} onChange={onChange} /></div>
      )}
    </div>
  );
}

// What shows where the video goes when there's nothing to play
function PlayerMessage({ title, children }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
      <Icon name="play" size={28} className="text-muted" />
      <p className="font-semibold">{title}</p>
      <div className="max-w-sm text-sm text-muted">{children}</div>
    </div>
  );
}

export default function WatchPage() {
  const { id, episode: episodeParam } = useParams();
  const animeId = Number(id);
  const episode = Number(episodeParam);
  const validRoute = Number.isInteger(animeId) && animeId > 0 && Number.isInteger(episode) && episode >= 1;

  const { data: anime, loading: animeLoading, error: animeError } = useFetch(validRoute ? `/anime/${animeId}` : null);
  const { prefs, updatePreferences } = usePreferences();
  const toast = useToast();
  // Your picks for the inserts (e.g. audio=dub) go with the request; the server ignores anything it doesn't know
  const picks = new URLSearchParams(prefs.streamChoices);
  for (const [name, value] of Object.entries(prefs.paramChoices)) picks.append(`pick.${name}`, value);
  const { data: stream, loading: streamLoading, error: streamError } = useFetch(validRoute ? `/stream/watch?anilist=${animeId}&episode=${episode}&${picks}` : null);
  const { trackWatch, watchingFor } = useLibrary();

  const count = anime?.episodeCount ?? 0;
  const playable = !!(anime && stream?.configured && episode <= count);

  // Opening an episode remembers it for "Continue watching"
  useEffect(() => {
    if (playable) trackWatch(anime, episode);
  }, [playable, anime, episode, trackWatch]);

  if (!validRoute) return <ErrorMessage error={new Error("That isn't a valid episode link")} />;
  if (animeError) return <ErrorMessage error={animeError} />;

  const title = anime ? displayTitle(anime.title) : "";
  const seen = new Set(watchingFor(animeId)?.seen ?? []);
  const waiting = animeLoading || streamLoading;
  // Everything the user set to be chosen while watching: their inserts, and parameters set to be picked
  const pickable = [
    ...(stream?.inserts ?? []).map((i) => ({ ...i, kind: "insert", saved: prefs.streamChoices[i.name] })),
    ...(stream?.params ?? []).map((p) => ({ name: p.key, options: p.options, value: p.value, kind: "param", saved: prefs.paramChoices[p.key] })),
  ].filter((i) => i.options.length > 1);
  const choose = ({ kind, name }, value) => {
    const field = kind === "insert" ? "streamChoices" : "paramChoices";
    updatePreferences({ [field]: { ...prefs[field], [name]: value } }).catch((err) => toast(err.message, "error"));
  };

  let player;
  if (waiting) player = <div className="nj-shimmer absolute inset-0" />;
  else if (stream && !stream.configured) {
    player = (
      <PlayerMessage title="Streaming isn't set up yet">
        <p>Add a stream link in Settings and episodes will play right here.</p>
        <Link to="/settings#streaming" className={`${btnPrimary} mt-4 inline-block px-4 py-2`}>Open streaming settings</Link>
      </PlayerMessage>
    );
  } else if (streamError) player = <PlayerMessage title="This episode can't play">{streamError.message}</PlayerMessage>;
  else if (stream?.url) {
    player = (
      <iframe
        key={stream.url}
        src={stream.url}
        title={`${title} episode ${episode}`}
        allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
        allowFullScreen
        sandbox={stream.sandbox ? "allow-scripts allow-same-origin allow-forms allow-presentation" : undefined}
        className="absolute inset-0 h-full w-full"
      />
    );
  }

  return (
    <div className="mx-auto max-w-[110rem]">
      <Link to={`/anime/${animeId}`} className="group mb-4 inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-text">
        <Icon name="chevronLeft" size={16} className="transition-transform group-hover:-translate-x-0.5" />
        {title || "Back"}
      </Link>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem] 2xl:grid-cols-[minmax(0,1fr)_26rem]">
        <div>
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-black/80 ring-1 ring-text/10">{player}</div>

          {pickable.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {pickable.map((insert) => (
                <InsertPicker
                  key={`${insert.kind}:${insert.name}`}
                  insert={insert}
                  value={insert.options.includes(insert.saved) ? insert.saved : insert.value}
                  onChange={(value) => choose(insert, value)}
                />
              ))}
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <h1 className="truncate text-xl font-semibold tracking-tight">Episode {episode}</h1>
              <p className="truncate text-sm text-muted">{anime ? `${title}${count ? ` · ${count} episodes` : ""}` : "\u00a0"}</p>
            </div>
            <div className="flex gap-2">
              <Step to={`/watch/${animeId}/${episode - 1}`} disabled={episode <= 1}>
                <Icon name="chevronLeft" size={16} />
                Previous
              </Step>
              <Step to={`/watch/${animeId}/${episode + 1}`} disabled={!count || episode >= count}>
                Next
                <Icon name="chevronRight" size={16} />
              </Step>
            </div>
          </div>
          {anime && episode > count && (
            <p className="nj-glass mt-4 rounded-lg px-4 py-3 text-sm">
              {count ? `Episode ${episode} isn't out yet. ` : "No episodes are out yet. "}
              <Link to={count ? `/watch/${animeId}/${count}` : `/anime/${animeId}`} className="text-accent hover:underline">{count ? `Go to episode ${count}` : "Back to the anime"}</Link>
            </p>
          )}
        </div>

        {count > 0 && <EpisodeList animeId={animeId} count={count} current={episode} seen={seen} />}
      </div>
    </div>
  );
}
