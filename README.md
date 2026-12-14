# Nijugen

A template for a **local anime streaming site**: browse and search anime, keep a list, switch profiles, restyle the whole site with themes, and watch episodes from a stream link you provide.

> **This is a template, not a service.** It runs on your own computer and is never meant to be deployed publicly. It contains **no video source, no provider, and no content**. Anime information comes from AniList's public API; video comes from a link *you* add in Settings, from a source you are allowed to use. Nothing is hosted or distributed by this project.

Nijugen (虹 *niji*, rainbow + 無限 *mugen*, infinite) is the example name and look. Rename it and make it yours ([see below](#making-it-your-own)).

## What's in it

- **Home**: a slideshow of the 10 top trending anime, a "Continue watching" row, your list, recently viewed, and shelves for trending, this season and all-time popular.
- **Browse and search**: live suggestions in the navbar, plus filters for sort, genre (several at once, loaded from AniList), format, year, season and status. Filters live in the URL, so a search can be bookmarked.
- **Anime page**: score, status, next-episode countdown, description, genres, prequel and sequel cards, characters, related titles, recommendations, and a trailer that plays in a pop-up.
- **Watch page**: an embedded player, previous/next, an episode grid (split into tabs of 100 for long series), and "Track" (sub, hard sub, soft sub, dub) plus your own pickers.
- **Profiles**: "who's watching", no passwords. Each profile has its own list, history, preferences and theme.
- **Themes**: colors, gradient or image backgrounds, animated effects (particles, glows, waves), a rainbow brand mark, fonts and corner radius. Build your own, import and export themes and effects as small JSON files. Dark, Light and a signature theme are included.
- **No database**: everything you create is a JSON file in the `data/` folder.

## Requirements

- [Bun](https://bun.sh) 1.x (the server and the package manager)

That's it. There is no database to install.

## Easy start

Install [Bun](https://bun.sh) once, then:

- **Windows:** double-click `start.bat`.
- **Mac:** double-click `start.command`. If macOS says it can't be opened, right-click it, choose Open, then confirm once. If nothing happens, run `chmod +x start.command` in a terminal first.
- **Linux:** run `sh start.sh` in a terminal.

The first start installs what it needs, then the site opens in your browser at **http://localhost:3001**. Later starts are quicker. If it's already running, it just opens the browser.

**To stop it,** close the black window (Mac and Linux: press Ctrl+C), or press **Quit** at the bottom of the Settings page. Closing the browser tab does not stop it.

If something goes wrong, the window stays open and says what happened. The install and build messages are only kept (as `install.log` and `build.log`) when a step fails.

## Run it for development

```bash
bun install
bun run dev
```

Open **http://localhost:5173**. The page talks to the API on port 3001, which `bun run dev` starts too.

To run the built version, the way you'd leave it running day to day:

```bash
bun run build
bun run start
```

Open **http://localhost:3001**.

| Command | What it does |
|---|---|
| `bun run dev` | Server (auto-restarts) and the Vite dev client together |
| `bun run build` | Builds the client into `client/dist` |
| `bun run start` | Serves the API and the built client on one port |

### Settings (optional)

Copy `.env.example` to `.env` to change the port. Bun reads it automatically.

| Variable | Default | Meaning |
|---|---|---|
| `PORT` | `3001` | Port of the local server |
| `HOST` | `127.0.0.1` | Address the server listens on. The default keeps it on this computer only |
| `ALLOWED_HOSTS` | none | Extra host names to answer to, only if you set `HOST` to share it on your network |
| `DATA_DIR` | `./data` | Where profiles, themes and settings are stored |

If you change `PORT`, change the proxy target in `client/vite.config.js` to match.

The server only answers requests addressed to `localhost`, `127.0.0.1` or `[::1]`, refuses changes that come from other websites, and listens on this computer only. There are no accounts, so don't set `HOST` to expose it to a network you don't trust.

## Setting up streaming

Out of the box the site browses and tracks anime but has nothing to play. Episodes play from **a link you provide**, entered on the **Settings → Streaming** card and saved to `data/stream.json`. It is never part of the code, and `data/` is ignored by git, so your link stays on your machine.

Nijugen doesn't include, suggest or endorse any provider. Use a source you have the right to use, and follow the laws and terms that apply to you.

### How it works

You write the link once as a template with placeholders. For each episode the server fills them in and the watch page shows the result in a frame. For example, with a player that takes this kind of address:

```
https://player.example/embed/{mal}/{episode}
```

then episode 3 of an anime with MyAnimeList id 21 becomes `https://player.example/embed/21/3`.

| Placeholder | Replaced with |
|---|---|
| `{anilist}` | The AniList id |
| `{mal}` | The MyAnimeList id (a clear error shows if an anime has none) |
| `{episode}` | The episode number |
| `{title}` | The title, encoded for use in a link |
| `{track}` | Sub, hard sub, soft sub or dub, picked on the watch page (see below) |

### Parameters

Add extra `name=value` options on the end of the link (for example `autoplay=1`). A parameter can have several values:

- **Send them all**, either repeated (`name=a&name=b`) or as a comma list (`name=a,b`), whichever your player expects.
- **Pick one on the watch page**: the values become choices and a picker appears next to the player. The first value is the default, and each profile remembers its choice.

Values can use the placeholders too.

### Inserts

An insert is your own placeholder with a list of choices, for things you pick while watching, like a server or a quality. Define one in Settings (a name and its choices), use `{name}` in the link, and a picker appears on the watch page. `{track}` is built in: put it in the link and a Track dropdown (Sub, Hard sub, Soft sub, Dub) appears, with no setup.

### Good to know

- **Pop-up blocking.** By default the player runs sandboxed, which blocks it from opening new tabs or redirecting you. Some players refuse to play that way; turn **Block pop-ups and redirects** off in that case.
- **What the link must look like.** It has to start with `http://` or `https://`, and placeholders can go in the path or query but not in the website address. Saving checks all of this.
- **No playback tracking.** The player is another website's page, so the site can't tell how far into an episode you are. "Continue watching" remembers the last episode you opened and which ones you've opened, not the minute.
- **It only works if your source does.** If the link is wrong, the frame will be empty or show the provider's own error. The watch page has an "Open it in a new tab" link for debugging.

## Where things live

```
client/                 React 19 app (Vite, Tailwind v4, React Router)
  src/pages/            One file per page
  src/components/       UI by area: anime, layout, theme, settings, ui, ...
  src/context/          Profile, preferences, theme and library state
  src/lib/              Helpers (theme variables, effects engine, formatting)
start.bat, start.command, start.sh   Double-click / one-command start (build, run, open the browser)
server/                 Bun server, no framework
  routes/               API endpoints; the full list is in routes/index.js
  services/anilist/     AniList GraphQL queries and shaping
  services/themes/      Theme validation, the built-in themes and starters
  services/stream.js    Stream link validation and building
  storage/              Reading and writing the JSON files
data/                   Created at runtime; ignored by git
  profiles/<id>/        library.json and preferences.json per profile
  themes/               Saved themes
  settings.json         The active profile
  stream.json           Your stream link settings
```

Notes on how it's built:

- Everything stored is plain JSON, written atomically, and validated on the server before it's saved.
- Themes are pure data (no custom code), which is what makes them safe to share as files.
- AniList responses are cached in memory for a short time to stay well within the API's rate limit.

## Making it your own

The name and look are easy to change:

| To change | Where |
|---|---|
| The name in the browser tab | `client/index.html` |
| The name in the navbar | `NAME` in `client/src/components/brand/Wordmark.jsx` |
| The footer line | `client/src/components/layout/Footer.jsx` |
| The server's log line and health check | `server/index.js`, `server/routes/health.js` |
| The default themes | `server/services/themes/presets.js` (Dark and Light) and `starters.js` (the starter themes, added to a new install once) |
| The brand colors and logo mark | The Brand section of the theme editor, or `brand` in a theme |
| Page width and layout | `PAGE_WIDTH` in `client/src/lib/styles.js` |

Exported theme and effect files carry an `app: "nijugen"` marker (`server/services/themes/transfer.js`). Leave it as it is if you want to keep trading files with other Nijugen installs.

To add a page, create it in `client/src/pages/` and add a route in `client/src/App.jsx`. To add an API endpoint, add a handler in `server/routes/` and list it in `server/routes/index.js`.

## Credits and notes

- Anime data, covers and images come from the public [AniList](https://anilist.co) GraphQL API. Nijugen isn't affiliated with AniList; follow their terms of use.
- It's built for personal, local use. If you ever put it anywhere other people can reach, you'd need to add things this project deliberately leaves out, like accounts and authentication.

## License

Licensed under the [Apache License 2.0](LICENSE).
