"use client";

import { useEffect, useRef, useState } from "react";
import { skills } from "@/data/portfolio";
import { useMotionAllowed } from "@/hooks/useMotionAllowed";
import { runWhileVisible } from "@/lib/animationLoop";
import { createRunner, SCENE_HEIGHT } from "@/lib/runnerScene";

// One skill from each category in turn, so neighbouring blocks differ.
const categories = Object.values(skills) as (readonly string[])[];
const longest = Math.max(...categories.map((list) => list.length));
const sceneSkills = [
  ...new Set(Array.from({ length: longest }, (_, index) => categories.flatMap((list) => list[index] ?? [])).flat()),
];

export default function HeroScene() {
  const motionAllowed = useMotionAllowed();
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const runnerRef = useRef<ReturnType<typeof createRunner> | null>(null);
  const isPlaying = motionAllowed && !isPaused;

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const scene = canvas?.parentElement;
    if (!canvas || !context || !scene) return;

    // Coins, a score and a little buzz on phones, where the scene is taller too
    const isPhone = window.matchMedia("(max-width: 720px)").matches;
    const runner = createRunner(context, sceneSkills, {
      onScore:
        isPhone && motionAllowed
          ? (total, isVisitor) => {
              setScore(total);
              if (isVisitor) navigator.vibrate?.(12);
            }
          : undefined,
    });
    runnerRef.current = runner;

    const fit = () => {
      const scale = Number(getComputedStyle(scene).getPropertyValue("--scene-scale"));
      const width = Math.ceil(scene.clientWidth / scale);
      const rows = Math.max(Math.ceil(scene.clientHeight / scale), SCENE_HEIGHT);
      canvas.width = width;
      canvas.height = rows;
      canvas.style.width = `${width * scale}px`;
      canvas.style.height = `${rows * scale}px`;
      runner.resize(width, rows);
      if (motionAllowed) runner.draw();
      else runner.drawStill();
    };

    const resizeObserver = new ResizeObserver(fit);
    resizeObserver.observe(scene);
    return () => resizeObserver.disconnect();
  }, [motionAllowed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!isPlaying || !canvas) return;

    const stop = runWhileVisible(canvas, (seconds) => {
      runnerRef.current?.step(seconds);
      runnerRef.current?.draw();
    });

    const jumpOnSpace = (event: KeyboardEvent) => {
      if (event.code !== "Space" || event.shiftKey || event.ctrlKey || event.altKey || event.metaKey) return;
      // Leave Space alone in form fields and on buttons, and once the scene has scrolled away.
      if (event.target instanceof Element && event.target.closest("a, button, input, textarea, select")) return;
      const { top, bottom } = canvas.getBoundingClientRect();
      if (bottom < window.innerHeight * 0.4 || top > window.innerHeight) return;
      event.preventDefault();
      if (!event.repeat) runnerRef.current?.jump();
    };
    window.addEventListener("keydown", jumpOnSpace);

    return () => {
      stop();
      window.removeEventListener("keydown", jumpOnSpace);
    };
  }, [isPlaying]);

  return (
    <div className="hero-scene">
      <canvas ref={canvasRef} aria-hidden="true" />
      {motionAllowed ? (
        <>
          <button
            type="button"
            className="scene-jump"
            aria-label="Make the character jump"
            disabled={isPaused}
            onPointerDown={() => runnerRef.current?.jump()}
            onClick={(event) => {
              // Pointer presses already jumped; detail is 0 for keyboard clicks.
              if (event.detail === 0) runnerRef.current?.jump();
            }}
          />
          <p className="scene-score" aria-hidden="true">
            <i key={score} /> x {score}
          </p>
          <div className="container scene-controls">
            <span className="scene-hint" aria-hidden="true" />
            <button type="button" className="scene-pause" onClick={() => setIsPaused((paused) => !paused)}>
              {isPaused ? "Play" : "Pause"}
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}
