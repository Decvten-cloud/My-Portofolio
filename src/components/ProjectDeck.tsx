"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type ProjectDeckProps = {
  titles: string[];
  children: ReactNode;
};

/** The project cards: a grid on larger screens, and on phones a row to swipe through one card at a time. */
export default function ProjectDeck({ titles, children }: ProjectDeckProps) {
  const deckRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const update = useCallback(() => {
    const deck = deckRef.current;
    if (!deck) return;
    // The card nearest the middle of the row
    const middle = deck.scrollLeft + deck.clientWidth / 2;
    const cards = [...deck.children] as HTMLElement[];
    const distances = cards.map((card) => Math.abs(card.offsetLeft + card.offsetWidth / 2 - middle));
    const nearest = distances.indexOf(Math.min(...distances));
    cards.forEach((card, index) => card.toggleAttribute("data-active", index === nearest));
    setActiveIndex(nearest);
  }, []);

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    update();
    deck.setAttribute("data-live", "");

    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    deck.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      deck.removeEventListener("scroll", schedule);
    };
  }, [update]);

  const show = (index: number) => {
    const deck = deckRef.current;
    const card = deck?.children[index];
    if (!deck || !(card instanceof HTMLElement)) return;
    deck.scrollTo({ left: card.offsetLeft - (deck.clientWidth - card.offsetWidth) / 2, behavior: "smooth" });
  };

  return (
    <>
      <div ref={deckRef} className="project-grid">
        {children}
      </div>
      <div className="deck-dots">
        {titles.map((title, index) => (
          <button
            key={title}
            type="button"
            className={`deck-dot ${index === activeIndex ? "is-active" : ""}`}
            aria-label={`Show ${title}`}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => show(index)}
          />
        ))}
      </div>
    </>
  );
}
