"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { languages, profile } from "@/data/portfolio";
import { useMotionAllowed } from "@/hooks/useMotionAllowed";

const MAX_TILT = 14; // degrees, less for a mouse because the card is larger there
const MAX_MOUSE_TILT = 9;
const LANGUAGE_BLOCKS = 5;

/** The About card: a character card that leans towards the mouse, or the finger dragging it. */
export default function PlayerCard() {
  const motionAllowed = useMotionAllowed();
  const cardRef = useRef<HTMLDivElement>(null);

  const lean = (event: PointerEvent) => {
    const card = cardRef.current;
    if (!motionAllowed || !card) return;
    const tilt = event.pointerType === "mouse" ? MAX_MOUSE_TILT : MAX_TILT;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    // -1 to 1 from one edge to the other
    const x = Math.min(Math.max(((event.clientX - left) / width) * 2 - 1, -1), 1);
    const y = Math.min(Math.max(((event.clientY - top) / height) * 2 - 1, -1), 1);
    card.setAttribute("data-held", "");
    card.style.setProperty("--lean-x", `${(-y * tilt).toFixed(1)}deg`);
    card.style.setProperty("--lean-y", `${(x * tilt).toFixed(1)}deg`);
    card.style.setProperty("--shine", `${Math.round(50 + x * 50)}%`);
  };

  const release = () => {
    const card = cardRef.current;
    if (!card) return;
    card.removeAttribute("data-held");
    ["--lean-x", "--lean-y", "--shine"].forEach((name) => card.style.removeProperty(name));
  };

  return (
    // The outer box stays still, so the measurements do not move with the card.
    <div
      className="player"
      data-reveal
      onPointerDown={lean}
      onPointerMove={lean}
      // Lifting a finger counts as leaving too.
      onPointerLeave={release}
    >
      <div ref={cardRef} className="panel player-card">
        <div className="player-bar">
          <span>Player 1</span>
          <span className="player-status">Open to work</span>
        </div>
        <div className="player-main">
          <Image src={profile.image} alt={profile.name} width={400} height={400} sizes="(max-width: 900px) 130px, 320px" draggable={false} />
          <div>
            <p className="player-name">{profile.name}</p>
            <p>{profile.role}</p>
            <p className="player-place">{profile.location}</p>
            <p className="player-email">{profile.email}</p>
          </div>
        </div>
        <dl className="player-stats">
          {languages.map((language) => (
            <div key={language.name}>
              <dt>{language.name}</dt>
              <dd>
                <span className="player-blocks" aria-hidden="true">
                  {Array.from({ length: LANGUAGE_BLOCKS }, (_, index) => (
                    <i key={index} className={index < language.blocks ? "is-full" : undefined} />
                  ))}
                </span>
                {language.level}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
