"use client";

import { useCallback, useRef } from "react";
import { experience } from "@/data/portfolio";
import { useScrollFrame } from "@/hooks/useScrollFrame";

/** The ball rides at this fraction of the screen height: lower on phones, where a card fills more of it. */
const BALL_SCREEN_POSITION = 0.6;
const PHONE_BALL_POSITION = 0.76;
/** Pixels of travel per quarter turn of the ball. */
const ROLL_STEP = 22;

/**
 * A pixel ball rolls down the line as the page scrolls. Each card pops out once
 * the ball reaches its marker, and tucks back in when scrolling up past it.
 */
export default function ExperienceTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const lastPosition = useRef("");

  const update = useCallback(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const { top, height } = timeline.getBoundingClientRect();
    const screenPosition = window.innerWidth <= 720 ? PHONE_BALL_POSITION : BALL_SCREEN_POSITION;
    const ballY = Math.min(Math.max(window.innerHeight * screenPosition - top, 0), height);

    // Most scrolling happens elsewhere on the page, where the ball is parked at one end.
    const position = `${ballY}/${height}`;
    if (position === lastPosition.current) return;
    lastPosition.current = position;

    timeline.style.setProperty("--ball-y", `${ballY}px`);
    timeline.style.setProperty("--ball-turn", `${Math.floor(ballY / ROLL_STEP) * 90}deg`);

    timeline.querySelectorAll<HTMLElement>(".timeline-item").forEach((item) => {
      const marker = item.querySelector<HTMLElement>(".timeline-marker");
      if (!marker) return;
      const markerY = item.offsetTop + marker.offsetTop + marker.offsetHeight / 2;
      item.toggleAttribute("data-reached", ballY >= markerY);
    });
  }, []);

  useScrollFrame(update);

  return (
    <div ref={timelineRef} className="timeline">
      <div className="timeline-line" aria-hidden="true" />
      <div className="timeline-ball" aria-hidden="true">
        <svg viewBox="0 0 8 8" shapeRendering="crispEdges">
          <path fill="var(--green)" d="M2 0h4v1h1v1h1v4H7v1H6v1H2V7H1V6H0V2h1V1h1z" />
          <path fill="#d5ffe5" d="M2 1h2v1H3v1H2v1H1V2h1z" />
          <path fill="#1f7d4a" d="M7 4h1v2H7v1H6v1H4V7h2V6h1z" />
        </svg>
      </div>

      {experience.map((item) => (
        <div key={`${item.role}-${item.period}`} className="timeline-item">
          <span className="timeline-marker" aria-hidden="true" />
          <div className="panel timeline-card">
            <p className="timeline-period">{item.period}</p>
            <h3>{item.role}</h3>
            <p className="timeline-company">{item.company}</p>
            <p>{item.details}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
