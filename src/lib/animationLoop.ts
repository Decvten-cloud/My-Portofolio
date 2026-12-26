// Just under 1/60 s, so 60 Hz screens keep every frame and 120 Hz phones skip every other one.
const MIN_FRAME_MS = 15;

/** Calls `onFrame` with the seconds since the last frame, but only while `element` is on screen and at
 * most about 60 times a second. Returns a stop function. */
export function runWhileVisible(element: Element, onFrame: (seconds: number) => void) {
  let frame = 0;
  let last = 0;

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    if (now - last < MIN_FRAME_MS) return;

    // Long gaps (a hidden tab) count as one slow frame instead of a jump. The first
    // frame's timestamp can be slightly older than `last`, so never go below zero.
    onFrame(Math.min(Math.max((now - last) / 1000, 0), 1 / 20));
    last = now;
  };

  const observer = new IntersectionObserver((entries) => {
    cancelAnimationFrame(frame);
    if (entries[entries.length - 1].isIntersecting) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  });
  observer.observe(element);

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
  };
}
