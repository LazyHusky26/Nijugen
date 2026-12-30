# Nijugen

A template for a **local anime streaming site**: browse and search anime, keep a list, switch profiles, restyle the whole site with themes, and watch episodes from a stream link you provide.

> **This is a template, not a service.** It runs on your own computer and is never meant to be deployed publicly. It contains **no video source, no provider, and no content**. Anime information comes from AniList's public API; video comes from a link *you* add in Settings, from a source you are allowed to use. Nothing is hosted or distributed by this project.

Nijugen (虹 *niji*, rainbow + 無限 *mugen*, infinite) is the example name and look.

## What's in it

- **Home**: a slideshow of the 10 top trending anime, a "Continue watching" row, your list, recently viewed, and shelves for trending, this season and all-time popular.
- **Browse and search**: live suggestions in the navbar, plus filters for sort, genre (several at once, loaded from AniList), format, year, season and status. Filters live in the URL, so a search can be bookmarked.
- **Anime page**: score, status, next-episode countdown, description, genres, prequel and sequel cards, characters, related titles, recommendations, and a trailer that plays in a pop-up.
- **Watch page**: an embedded player, previous/next, an episode grid (split into tabs of 100 for long series), and "Track" (sub, hard sub, soft sub, dub) plus your own pickers.
- **Episodes**: each anime page lists its episodes as numbered tiles, with the ones you've opened marked.
- **Lists**: a "My List" plus lists of your own, named whatever you like. Press the + on any cover and tick the lists it belongs in.
- **Profiles**: "who's watching", no passwords. Each profile has its own list, history, preferences and theme.
- **Profile page**: set a photo (crop and zoom it) and see your activity for the week, month or year: episodes opened, time, a streak, and your favorite genres as a medal leaderboard.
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

### Good to know

- **Pop-up blocking.** By default the player runs sandboxed, which blocks it from opening new tabs or redirecting you. Some players refuse to play that way; turn **Block pop-ups and redirects** off in that case.
- **What the link must look like.** It has to start with `http://` or `https://`, and placeholders can go in the path or query but not in the website address. Saving checks all of this.
- **No playback tracking.** The player is another website's page, so the site can't tell how far into an episode you are. "Continue watching" remembers the last episode you opened and which ones you've opened, not the minute.
- **It only works if your source does.** If the link is wrong, the frame will be empty or show the provider's own error. The watch page has an "Open it in a new tab" link for debugging.

## Credits and notes

- Anime data, covers and images come from the public [AniList](https://anilist.co) GraphQL API. Nijugen isn't affiliated with AniList; follow their terms of use.
- It's built for personal, local use. If you ever put it anywhere other people can reach, you'd need to add things this project deliberately leaves out, like accounts and authentication.

## License

Licensed under the [Apache License 2.0](LICENSE).
