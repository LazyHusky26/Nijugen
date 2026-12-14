import { Link } from "react-router-dom";
import AnimeCard from "./AnimeCard.jsx";
import { CardSkeleton } from "./CardSkeleton.jsx";
import Icon from "../ui/Icon.jsx";
import Shelf from "./Shelf.jsx";

// A titled row of anime. `seeAll` is a link target; `action` is any extra control beside the title; no `items` shows placeholders
export default function AnimeSection({ title, items, seeAll, action, noteFor, linkFor }) {
  return (
    <section className="mb-10">
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        <div className="flex items-center gap-1">
          {action}
          {seeAll && (
            <Link to={seeAll} className="group/see flex items-center gap-0.5 rounded-lg px-2 py-1 text-sm text-muted transition-colors hover:text-text">
              See all
              <Icon name="chevronRight" size={14} className="transition-transform group-hover/see:translate-x-0.5" />
            </Link>
          )}
        </div>
      </div>
      <Shelf>
        {items
          ? items.map((anime) => <AnimeCard key={anime.id} anime={anime} note={noteFor?.(anime)} to={linkFor?.(anime)} />)
          : Array.from({ length: 10 }, (_, i) => <CardSkeleton key={i} />)}
      </Shelf>
    </section>
  );
}
