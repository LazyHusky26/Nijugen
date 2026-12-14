import { useState } from "react";
import { btn, btnQuiet } from "../../lib/styles.js";
import Icon from "../ui/Icon.jsx";
import Modal from "../ui/Modal.jsx";

// Plays the trailer in a pop-up (YouTube's privacy-friendly embed); `url` is the YouTube link from the server.
// Some trailers can't be embedded, so there's always an "Open on YouTube" link too
export default function TrailerButton({ url, title }) {
  const [open, setOpen] = useState(false);
  const id = new URL(url).searchParams.get("v");

  return (
    <>
      <button onClick={() => setOpen(true)} className={`${btn} inline-flex items-center gap-1.5 px-4 py-2`}>
        <Icon name="play" size={14} filled />
        Trailer
      </button>

      {open && (
        <Modal title={`${title} trailer`} width="60rem" onClose={() => setOpen(false)}>
          {(close) => (
            <>
              <div className="relative mt-4 aspect-video overflow-hidden rounded-xl bg-black ring-1 ring-text/10">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                  title={`${title} trailer`}
                  allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-text">
                  Open on YouTube
                  <Icon name="external" size={13} />
                </a>
                <button onClick={close} className={btnQuiet}>Close</button>
              </div>
            </>
          )}
        </Modal>
      )}
    </>
  );
}
