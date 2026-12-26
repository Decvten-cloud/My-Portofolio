const DURATION_MS = 380;
const COLUMNS = 26;

/** Draws `image` onto the canvas exactly as `object-fit: cover; object-position: top` shows it. */
export function freezeImage(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const context = canvas.getContext("2d");
  if (!context || !image.naturalWidth) return;

  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  const scale = Math.max(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
  const width = image.naturalWidth * scale;
  context.drawImage(image, (canvas.width - width) / 2, 0, width, image.naturalHeight * scale);
}

/** Clears the canvas block by block in a random order. Returns a stop function, which leaves the canvas
 * as it is because the next frozen screenshot may already be on it. */
export function dissolve(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};

  const size = Math.max(Math.ceil(canvas.width / COLUMNS), 1);
  const blocks: [number, number][] = [];
  for (let y = 0; y < canvas.height; y += size) {
    for (let x = 0; x < canvas.width; x += size) blocks.push([x, y]);
  }
  for (let i = blocks.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [blocks[i], blocks[j]] = [blocks[j], blocks[i]];
  }

  const start = performance.now();
  let cleared = 0;
  let frame = 0;
  const tick = (now: number) => {
    const target = Math.min(Math.max((now - start) / DURATION_MS, 0), 1) * blocks.length;
    for (; cleared < target; cleared++) context.clearRect(...blocks[cleared], size, size);
    if (cleared < blocks.length) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);

  return () => cancelAnimationFrame(frame);
}
