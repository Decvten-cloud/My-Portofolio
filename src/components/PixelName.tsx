"use client";

import { useEffect, useRef } from "react";
import { useMotionAllowed } from "@/hooks/useMotionAllowed";
import { runWhileVisible } from "@/lib/animationLoop";
import { GLYPH_HEIGHT, textCells, textWidth, type Cell } from "@/lib/pixelFont";

/** Space around the name, in CSS pixels, that scattered pixels can fly into. Matches .pixel-name canvas. */
const BLEED = 140;
const LINE_GAP = 2;
const SPRING = 70;
const DAMPING = 9;
const PUSH = 11000;
const SHINE_EVERY = 5; // seconds

const CYAN = "#35d0e0";
const SHINE = "#e6fbff";
const LOOSE_COLORS = ["#3ddc84", "#5b9dff", CYAN];

type Particle = {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  delay: number;
  loose: string;
};

/** Lays out lines of text centred on each other, in cells. */
function layOut(lines: string[]) {
  const width = Math.max(...lines.map(textWidth));
  const cells: Cell[] = lines.flatMap((line, index) => {
    const left = Math.floor((width - textWidth(line)) / 2);
    const top = index * (GLYPH_HEIGHT + LINE_GAP);
    return textCells(line).map(({ x, y }) => ({ x: x + left, y: y + top }));
  });
  return { width, height: lines.length * (GLYPH_HEIGHT + LINE_GAP) - LINE_GAP, cells };
}

/**
 * The name drawn in pixels. The SVGs are the still version (one line, or stacked on phones).
 * When motion is allowed a canvas takes over: the pixels fly in, and scatter away from the pointer.
 */
export default function PixelName({ name }: { name: string }) {
  const motionAllowed = useMotionAllowed();
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const layouts = [
    { className: "is-wide", ...layOut([name]) },
    { className: "is-stacked", ...layOut(name.split(" ")) },
  ];

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = wrapper?.querySelector("canvas");
    const context = canvas?.getContext("2d");
    if (!motionAllowed || !wrapper || !canvas || !context) return;

    let particles: Particle[] = [];
    let isDrawn = false;
    let size = 0;
    let time = 0;
    let pointer: { x: number; y: number } | null = null;
    let isSettled = false;

    // The still name fades in late as a safety net. If it is already showing, don't hide it to fly in again.
    const visibleSvg = () => [...wrapper.querySelectorAll("svg")].find((svg) => svg.getBoundingClientRect().width > 0);
    const firstSvg = visibleSvg();
    let flyIn = firstSvg ? getComputedStyle(firstSvg).opacity !== "1" : true;

    const build = () => {
      const svg = visibleSvg();
      if (!svg) return;
      const columns = svg.viewBox.baseVal.width;
      const rect = svg.getBoundingClientRect();
      const wrapperRect = wrapper.getBoundingClientRect();
      const cell = rect.width / columns;
      const split = cell >= 9 ? 2 : 1; // larger names break into finer pixels
      const layout = layOut(svg.classList.contains("is-stacked") ? name.split(" ") : [name]);
      const left = rect.left - wrapperRect.left + BLEED;
      const ratio = Math.min(window.devicePixelRatio, 2);

      canvas.width = (wrapperRect.width + BLEED * 2) * ratio;
      canvas.height = (wrapperRect.height + BLEED * 2) * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      isSettled = false;
      isDrawn = false;
      size = cell / split;
      particles = layout.cells.flatMap(({ x, y }) =>
        Array.from({ length: split * split }, (_, index) => {
          const column = index % split;
          const row = Math.floor(index / split);
          const homeX = left + (x + column / split) * cell;
          const homeY = BLEED + (y + row / split) * cell;
          return {
            homeX,
            homeY,
            // Start anywhere inside the canvas, so no pixel is cut off at its edge.
            x: flyIn ? Math.min(Math.max(homeX + (Math.random() - 0.5) * 500, 0), wrapperRect.width + BLEED * 2 - cell) : homeX,
            y: flyIn ? Math.random() * (wrapperRect.height + BLEED * 2 - cell) : homeY,
            vx: 0,
            vy: 0,
            // Only the outer edge of each letter pixel leaves a gap, like the still version.
            width: size - (column === split - 1 ? cell * 0.07 : 0),
            height: size - (row === split - 1 ? cell * 0.07 : 0),
            delay: flyIn ? (x / columns) * 0.7 + Math.random() * 0.25 : 0,
            loose: LOOSE_COLORS[Math.floor(Math.random() * LOOSE_COLORS.length)],
          };
        })
      );
    };

    const update = (seconds: number) => {
      const radius = Math.max(size * 14, 60);
      time += seconds;
      if (isSettled) return;

      let isMoving = false;
      for (const particle of particles) {
        if (time < particle.delay) {
          isMoving = true;
          continue;
        }
        let ax = (particle.homeX - particle.x) * SPRING - particle.vx * DAMPING;
        let ay = (particle.homeY - particle.y) * SPRING - particle.vy * DAMPING;

        if (pointer) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.hypot(dx, dy) || 1;
          if (distance < radius) {
            const push = (1 - distance / radius) * PUSH;
            ax += (dx / distance) * push;
            ay += (dy / distance) * push;
          }
        }

        particle.vx += ax * seconds;
        particle.vy += ay * seconds;
        particle.x += particle.vx * seconds;
        particle.y += particle.vy * seconds;

        const offset = Math.abs(particle.homeX - particle.x) + Math.abs(particle.homeY - particle.y);
        if (offset > 0.1 || Math.abs(particle.vx) + Math.abs(particle.vy) > 1) isMoving = true;
      }
      isSettled = !isMoving;
    };

    // Between shines a settled name looks the same every frame, so there is nothing to redraw.
    const isShineDue = () => time > 2 && time % SHINE_EVERY < 1.2;

    const draw = () => {
      const isResting = isSettled && !isShineDue();
      if (isResting && isDrawn) return;
      isDrawn = isResting;

      const width = wrapper.clientWidth + BLEED * 2;
      const height = wrapper.clientHeight + BLEED * 2;
      const shineX = ((time % SHINE_EVERY) / 0.9) * width; // off the right edge for most of the cycle
      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        if (time < particle.delay) continue;
        const isLoose = Math.abs(particle.x - particle.homeX) + Math.abs(particle.y - particle.homeY) > size * 1.5;
        const isShining = isShineDue() && Math.abs(particle.homeX + particle.homeY * 0.5 - shineX) < 22;
        context.fillStyle = isLoose ? particle.loose : isShining ? SHINE : CYAN;
        context.fillRect(particle.x, particle.y, particle.width, particle.height);
      }
    };

    build();
    flyIn = false; // a resize rebuilds in place
    wrapper.setAttribute("data-live", "");

    const trackPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const isNear = x > 0 && y > 0 && x < rect.width && y < rect.height;
      if (isNear) isSettled = false;
      pointer = isNear ? { x, y } : null;
    };
    const dropPointer = () => {
      pointer = null;
    };
    const dropTouch = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") dropPointer();
    };

    let builtWidth = wrapper.clientWidth;
    const resizeObserver = new ResizeObserver(() => {
      if (wrapper.clientWidth === builtWidth) return;
      builtWidth = wrapper.clientWidth;
      build();
    });
    resizeObserver.observe(wrapper);
    window.addEventListener("pointermove", trackPointer);
    window.addEventListener("pointerdown", trackPointer);
    window.addEventListener("pointerup", dropTouch);
    window.addEventListener("pointercancel", dropPointer);
    document.documentElement.addEventListener("pointerleave", dropPointer);

    const stop = runWhileVisible(canvas, (seconds) => {
      // Small fixed-size steps keep the springs stable on slow frames.
      const steps = Math.ceil(seconds / (1 / 60));
      for (let step = 0; step < steps; step++) update(seconds / steps);
      draw();
    });

    return () => {
      stop();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", trackPointer);
      window.removeEventListener("pointerdown", trackPointer);
      window.removeEventListener("pointerup", dropTouch);
      window.removeEventListener("pointercancel", dropPointer);
      document.documentElement.removeEventListener("pointerleave", dropPointer);
      wrapper.removeAttribute("data-live");
    };
  }, [motionAllowed, name]);

  return (
    <span ref={wrapperRef} className="pixel-name" aria-hidden="true">
      {layouts.map(({ className, width, height, cells }) => (
        <svg key={className} className={className} viewBox={`0 0 ${width} ${height}`}>
          <path d={cells.map(({ x, y }) => `M${x} ${y}h.93v.93h-.93z`).join("")} />
        </svg>
      ))}
      <canvas />
    </span>
  );
}
