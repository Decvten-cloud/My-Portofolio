"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import type { ProjectScreen } from "@/data/portfolio";
import { useMotionAllowed } from "@/hooks/useMotionAllowed";
import { dissolve, freezeImage } from "@/lib/pixelDissolve";

type ProjectGalleryCarouselProps = {
  title: string;
  screens: ProjectScreen[];
  /** Width divided by height of the frame. */
  ratio: number;
};

const SWIPE_DISTANCE = 40;

export default function ProjectGalleryCarousel({ title, screens, ratio }: ProjectGalleryCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const motionAllowed = useMotionAllowed();
  const viewerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const count = screens.length;
  const active = screens[activeIndex];
  const previousIndex = (activeIndex + count - 1) % count;
  const nextIndex = (activeIndex + 1) % count;
  const isPhone = ratio < 0.7;

  const show = (index: number) => {
    if (index === activeIndex) return;
    // Keep the old screenshot on top until the new one is ready to be uncovered.
    const current = slidesRef.current?.querySelector<HTMLImageElement>("img[data-active]");
    if (motionAllowed && current && canvasRef.current) freezeImage(canvasRef.current, current);
    setActiveIndex(index);
  };

  /** Any choice by the visitor ends the automatic tour. */
  const pick = (index: number) => {
    setIsPlaying(false);
    show(index);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const image = slidesRef.current?.querySelector<HTMLImageElement>("img[data-active]");
    if (!canvas || !image) return;

    let stop = () => {};
    const uncover = () => {
      stop = dissolve(canvas);
    };
    if (image.complete) {
      uncover();
    } else {
      image.addEventListener("load", uncover, { once: true });
      image.addEventListener("error", uncover, { once: true });
    }

    return () => {
      image.removeEventListener("load", uncover);
      image.removeEventListener("error", uncover);
      stop();
    };
  }, [activeIndex]);

  // On phones the menu is one swipeable row: keep the active name in view.
  useEffect(() => {
    const menu = menuRef.current;
    const item = menu?.children[activeIndex];
    if (!menu || !(item instanceof HTMLElement)) return;
    menu.scrollTo({ left: item.offsetLeft - (menu.clientWidth - item.clientWidth) / 2, behavior: "smooth" });
  }, [activeIndex]);

  // The tour only runs while the viewer is on screen.
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    const observer = new IntersectionObserver(
      ([entry]) => viewer.toggleAttribute("data-on-screen", entry.isIntersecting),
      { threshold: 0.4 }
    );
    observer.observe(viewer);
    return () => observer.disconnect();
  }, []);

  const handleTouchEnd = (event: TouchEvent) => {
    if (!touchStart.current) return;
    const deltaX = event.changedTouches[0].clientX - touchStart.current.x;
    const deltaY = event.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;

    if (Math.abs(deltaX) > SWIPE_DISTANCE && Math.abs(deltaX) > Math.abs(deltaY)) {
      pick(deltaX < 0 ? nextIndex : previousIndex);
    }
  };

  const sizes = isPhone ? "260px" : "(max-width: 900px) 92vw, 820px";

  return (
    <section
      ref={viewerRef}
      className={`panel viewer ${isPhone ? "is-phone" : ""}`}
      style={{ "--ratio": ratio } as CSSProperties}
      aria-label={`${title} screenshots`}
    >
      <div ref={menuRef} className="viewer-menu">
        {screens.map((screen, index) => (
          <button
            key={screen.src}
            type="button"
            className={`viewer-item ${index === activeIndex ? "is-active" : ""}`}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => pick(index)}
          >
            {screen.name}
            {index === activeIndex && isPlaying && motionAllowed ? (
              <i className="viewer-timer" onAnimationEnd={() => show(nextIndex)} />
            ) : null}
          </button>
        ))}
      </div>

      <div className="viewer-main">
        <div className="viewer-stage">
          {isPhone ? (
            <button type="button" className="viewer-side" aria-label="Previous screenshot" onClick={() => pick(previousIndex)}>
              <Image src={screens[previousIndex].src} alt="" fill sizes="180px" />
            </button>
          ) : null}
          <button
            type="button"
            className="viewer-frame"
            aria-label={`Enlarge screenshot: ${active.name}`}
            onClick={() => {
              setIsPlaying(false);
              dialogRef.current?.showModal();
            }}
            onTouchStart={(event) => {
              touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
            }}
            onTouchEnd={handleTouchEnd}
          >
            <span ref={slidesRef}>
              {/* The neighbours load early so moving on never shows an empty frame. */}
              {[...new Set([activeIndex, nextIndex, previousIndex])].map((index) => (
                <Image
                  key={screens[index].src}
                  src={screens[index].src}
                  alt={index === activeIndex ? `${title}: ${screens[index].name}` : ""}
                  fill
                  sizes={sizes}
                  loading="eager"
                  data-active={index === activeIndex ? "" : undefined}
                />
              ))}
            </span>
            <canvas ref={canvasRef} aria-hidden="true" />
          </button>
          {isPhone ? (
            <button type="button" className="viewer-side" aria-label="Next screenshot" onClick={() => pick(nextIndex)}>
              <Image src={screens[nextIndex].src} alt="" fill sizes="180px" />
            </button>
          ) : null}
        </div>

        <div className="viewer-caption">
          <p aria-live={isPlaying ? "off" : "polite"}>
            <strong>{active.name}</strong>
            {active.text}
          </p>
          <div className="viewer-controls">
            {motionAllowed ? (
              <button type="button" className="viewer-play" onClick={() => setIsPlaying((playing) => !playing)}>
                {isPlaying ? "Pause" : "Play"}
              </button>
            ) : null}
            <button type="button" className="viewer-arrow" aria-label="Previous screenshot" onClick={() => pick(previousIndex)}>
              &lt;
            </button>
            <span className="viewer-count">
              {activeIndex + 1}/{count}
            </span>
            <button type="button" className="viewer-arrow" aria-label="Next screenshot" onClick={() => pick(nextIndex)}>
              &gt;
            </button>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className={`lightbox ${ratio > 1.4 ? "is-wide" : ""}`}
        aria-label={`${title}: ${active.name}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") pick(previousIndex);
          if (event.key === "ArrowRight") pick(nextIndex);
        }}
      >
        <div className="lightbox-bar">
          <span>{active.name}</span>
          <div className="viewer-controls">
            <button type="button" className="viewer-arrow" aria-label="Previous screenshot" onClick={() => pick(previousIndex)}>
              &lt;
            </button>
            <button type="button" className="viewer-arrow" aria-label="Next screenshot" onClick={() => pick(nextIndex)}>
              &gt;
            </button>
            <button type="button" className="viewer-play" onClick={() => dialogRef.current?.close()}>
              Close
            </button>
          </div>
        </div>
        <div className="lightbox-image">
          <Image
            src={active.src}
            alt={`${title}: ${active.name}`}
            width={1600}
            height={900}
            sizes="(max-width: 720px) 760px, 1400px"
          />
        </div>
      </dialog>
    </section>
  );
}
