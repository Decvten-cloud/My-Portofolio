"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useScrollFrame } from "@/hooks/useScrollFrame";

const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/** Width of one progress block and its gap, matching .scroll-progress. */
const PROGRESS_BLOCK = 12;

export default function SiteNav() {
  // On the homepage plain links scroll at once. next/link would wait for the
  // router, which can lag well over a second on a busy phone just after loading.
  const isHome = usePathname() === "/";
  const NavLink = isHome ? "a" : Link;
  const [activeId, setActiveId] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const shownBlocks = useRef(-1);

  const updateProgress = useCallback(() => {
    const { scrollHeight, clientHeight, clientWidth, scrollTop } = document.documentElement;
    const distance = scrollHeight - clientHeight;
    const progress = distance > 0 ? Math.min(Math.max(scrollTop / distance, 0), 1) : 0;
    // Grows one whole block at a time, and only touches the page when the count changes.
    const blocks = Math.ceil((progress * clientWidth) / PROGRESS_BLOCK);
    if (blocks === shownBlocks.current || !progressRef.current) return;
    shownBlocks.current = blocks;
    progressRef.current.style.width = `${blocks * PROGRESS_BLOCK}px`;
  }, []);

  useScrollFrame(updateProgress);

  useEffect(() => {
    // Only the section crossing the middle of the screen counts as active.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          } else {
            setActiveId((current) => (current === entry.target.id ? "" : current));
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Tapping elsewhere or pressing Escape closes the phone menu.
  useEffect(() => {
    if (!isOpen) return;

    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setIsOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <header ref={headerRef} className="site-nav">
      <div className="site-nav-inner">
        <Link href="/" className="site-logo" onClick={() => setIsOpen(false)}>
          <span className="site-logo-mark" aria-hidden="true" />
          Faiq Octavian
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={isOpen}
          aria-controls="site-nav-links"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? "Close" : "Menu"}
        </button>

        <nav id="site-nav-links" aria-label="Main" className={`nav-links ${isOpen ? "is-open" : ""}`}>
          {sections.map(({ id, label }) => (
            <NavLink
              key={id}
              href={isHome ? `#${id}` : `/#${id}`}
              className={`nav-link ${activeId === id ? "is-active" : ""}`}
              aria-current={activeId === id ? "location" : undefined}
              onClick={() => setIsOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
