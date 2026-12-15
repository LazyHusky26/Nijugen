import { useEffect, useRef, useState } from "react";
import { uploadImage } from "../../lib/api.js";
import { clampOffset, MAX_ZOOM, MIN_ZOOM, OUTPUT_SIZE, scaleFor, sourceRect } from "../../lib/avatarCrop.js";
import { btn, btnPrimary } from "../../lib/styles.js";
import Modal from "../ui/Modal.jsx";
import Slider from "../ui/Slider.jsx";

const VIEW = 240; // the round preview, in pixels
const NUDGE = 10; // arrow keys move the picture this far

function Editor({ file, onSave, close }) {
  const [url, setUrl] = useState(null);
  const [image, setImage] = useState(null); // { width, height } once the photo has loaded
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const imgRef = useRef(null);
  const drag = useRef(null);

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  const move = (next, z = zoom) => setOffset(clampOffset(next, image.width, image.height, VIEW, z));

  function changeZoom(z) {
    setZoom(z);
    move(offset, z); // zooming out can leave an empty edge, so pull the picture back
  }

  function onKeyDown(e) {
    const step = { ArrowLeft: [NUDGE, 0], ArrowRight: [-NUDGE, 0], ArrowUp: [0, NUDGE], ArrowDown: [0, -NUDGE] }[e.key];
    if (!step || !image) return;
    e.preventDefault();
    move({ x: offset.x + step[0], y: offset.y + step[1] });
  }

  async function save() {
    setBusy(true);
    setError("");
    try {
      const rect = sourceRect(image.width, image.height, VIEW, zoom, offset);
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = OUTPUT_SIZE;
      canvas.getContext("2d").drawImage(imgRef.current, rect.x, rect.y, rect.size, rect.size, 0, 0, OUTPUT_SIZE, OUTPUT_SIZE);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", 0.9));
      if (!blob) throw new Error("Couldn't prepare the picture");
      const { file: saved } = await uploadImage(new File([blob], "avatar", { type: blob.type }));
      await onSave(saved);
      close();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  const scale = image ? scaleFor(image.width, image.height, VIEW, zoom) : 1;

  return (
    <>
      <p className="mt-1 text-sm text-muted">Drag the photo to move it, and slide to zoom.</p>

      <div
        tabIndex={0}
        role="group"
        aria-label="Picture position. Drag, or use the arrow keys, to move it"
        onKeyDown={onKeyDown}
        onPointerDown={(e) => {
          if (!image) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { x: e.clientX, y: e.clientY, start: offset };
        }}
        onPointerMove={(e) => {
          if (drag.current) move({ x: drag.current.start.x + e.clientX - drag.current.x, y: drag.current.start.y + e.clientY - drag.current.y });
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
        style={{ width: VIEW, height: VIEW }}
        className="relative mx-auto mt-4 cursor-grab touch-none select-none overflow-hidden rounded-full bg-surface ring-1 ring-text/15 active:cursor-grabbing"
      >
        {url && (
          <img
            ref={imgRef}
            src={url}
            alt=""
            draggable={false}
            onLoad={(e) => setImage({ width: e.target.naturalWidth, height: e.target.naturalHeight })}
            onError={() => setError("That file couldn't be opened as a picture. Try a PNG, JPG or WebP.")}
            style={
              image
                ? { position: "absolute", maxWidth: "none", width: image.width * scale, height: image.height * scale, left: VIEW / 2 - (image.width * scale) / 2 + offset.x, top: VIEW / 2 - (image.height * scale) / 2 + offset.y }
                : { visibility: "hidden", position: "absolute" }
            }
          />
        )}
      </div>

      <div className="mt-3">
        <Slider label="Zoom" value={zoom} min={MIN_ZOOM} max={MAX_ZOOM} step={0.05} unit="×" onChange={changeZoom} />
      </div>

      {error && <p role="alert" className="mt-2 text-sm text-red-400">{error}</p>}

      <div className="mt-4 flex justify-end gap-2">
        <button onClick={close} className={btn}>Cancel</button>
        <button onClick={save} disabled={!image || busy} className={btnPrimary}>{busy ? "Saving…" : "Save photo"}</button>
      </div>
    </>
  );
}

// A pop-up for choosing which part of a photo becomes the profile picture. `onSave` gets the saved picture's file name
export default function AvatarEditor({ file, onSave, onClose }) {
  return (
    <Modal title="Profile photo" onClose={onClose}>
      {(close) => <Editor file={file} onSave={onSave} close={close} />}
    </Modal>
  );
}
