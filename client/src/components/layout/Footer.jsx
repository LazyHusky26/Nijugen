import { PAGE_WIDTH } from "../../lib/styles.js";

export default function Footer() {
  return (
    <footer className={`mx-auto mt-20 ${PAGE_WIDTH} px-4 pb-10 text-sm text-muted`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-text/10 pt-6">
        <p>Nijugen · runs on your computer, keeps your data here</p>
        <p>
          Anime info from{" "}
          <a href="https://anilist.co" target="_blank" rel="noopener noreferrer" className="underline decoration-text/30 underline-offset-2 transition hover:text-text hover:decoration-accent">
            AniList
          </a>
        </p>
      </div>
    </footer>
  );
}
