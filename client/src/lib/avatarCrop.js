// The maths behind the profile picture editor. The picture is shown in a square `view` pixels wide (cropped round by the page).
// At zoom 1 the image's shorter side just fills the view; `offset` is how far the image has been dragged from the middle, in view pixels.

export const OUTPUT_SIZE = 256; // the saved picture is OUTPUT_SIZE x OUTPUT_SIZE
export const MIN_ZOOM = 1;
export const MAX_ZOOM = 4;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// How many view pixels one image pixel takes up
export const scaleFor = (imageWidth, imageHeight, view, zoom) => (view / Math.min(imageWidth, imageHeight)) * zoom;

// Keeps the picture covering the whole view, so there's never an empty edge
export function clampOffset(offset, imageWidth, imageHeight, view, zoom) {
  const scale = scaleFor(imageWidth, imageHeight, view, zoom);
  const maxX = Math.max(0, (imageWidth * scale - view) / 2);
  const maxY = Math.max(0, (imageHeight * scale - view) / 2);
  return { x: clamp(offset.x, -maxX, maxX), y: clamp(offset.y, -maxY, maxY) };
}

// The square of the original image (in its own pixels) that the view is showing
export function sourceRect(imageWidth, imageHeight, view, zoom, offset) {
  const scale = scaleFor(imageWidth, imageHeight, view, zoom);
  const size = view / scale;
  return { x: imageWidth / 2 - offset.x / scale - size / 2, y: imageHeight / 2 - offset.y / scale - size / 2, size };
}
