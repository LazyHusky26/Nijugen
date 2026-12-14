import { Children, useCallback, useEffect, useRef, useState } from "react";
import Icon from "../ui/Icon.jsx";

// One row of cards that scrolls sideways; arrows appear on hover (desktop) and hide at either end
export default function Shelf({ children }) {
  const track = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: true });

  const update = useCallback(() => {
    const el = track.current;
    if (el) setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  }, []);

  useEffect(() => {
    update();
    const observer = new ResizeObserver(update);
    observer.observe(track.current);
    return () => observer.disconnect();
  }, [update, children]);

  const scroll = (direction) => track.current.scrollBy({ left: direction * track.current.clientWidth * 0.85, behavior: "smooth" });

  const arrow = (direction, hidden) =>
    !hidden && (
      <button
        onClick={() => scroll(direction)}
        aria-label={direction < 0 ? "Scroll left" : "Scroll right"}
        className={`nj-glass-strong absolute top-[34%] z-[1] hidden h-10 w-10 items-center justify-center rounded-full opacity-0 shadow-lg transition duration-200 hover:scale-105 active:scale-95 group-hover/shelf:opacity-100 focus-visible:opacity-100 md:flex ${
          direction < 0 ? "left-2" : "right-2"
        }`}
      >
        <Icon name={direction < 0 ? "chevronLeft" : "chevronRight"} size={20} />
      </button>
    );

  return (
    <div className="group/shelf relative -mx-4">
      <div ref={track} onScroll={update} className="nj-no-scrollbar flex snap-x gap-4 overflow-x-auto px-4 pb-2 pt-1">
        {Children.map(children, (child) => (
          <div className="w-36 flex-none snap-start sm:w-40 lg:w-44 2xl:w-48 min-[1920px]:w-52">{child}</div>
        ))}
      </div>
      {arrow(-1, edge.start)}
      {arrow(1, edge.end)}
    </div>
  );
}
