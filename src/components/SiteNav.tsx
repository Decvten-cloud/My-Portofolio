"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import PixelGlyph from "@/components/PixelGlyph";
import { useScrollFrame } from "@/hooks/useScrollFrame";
import type { GlyphName } from "@/lib/glyphs";

// Phones show the links with a glyph, as a bar at the bottom. Home takes the
// place of About there, because About directly follows the top of the page.
const sections: { id: string; label: string; glyph?: GlyphName }[] = [
  { id: "home", label: "Home", glyph: "home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills", glyph: "skills" },
  { id: "projects", label: "Projects", glyph: "projects" },
  { id: "experience", label: "Experience", glyph: "experience" },
  { id: "contact", label: "Contact", glyph: "contact" },
];

/** Width of one progress block and its gap, matching .scroll-progress. */
const PROGRESS_BLOCK = 12;

export default function SiteNav() {
  // On the homepage plain links scroll at once. next/link would wait for the
  // router, which can lag well over a second on a busy phone just after loading.
  const isHome = usePathname() === "/";
  const NavLink = isHome ? "a" : Link;
  const [activeId, setActiveId] = useState("");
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

  /** The lit button in the phone bar: project pages belong to Projects, and About to Home. */
  const dockId = isHome ? (activeId === "about" ? "home" : activeId) : "projects";

  return (
    <header className="site-nav">
      <div className="site-nav-inner">
        <Link href="/" className="site-logo">
          <span className="site-logo-mark" aria-hidden="true" />
          Faiq Octavian
        </Link>

        <nav aria-label="Main" className="nav-links">
          {sections.map(({ id, label, glyph }) => (
            <NavLink
              key={id}
              href={isHome ? `#${id}` : `/#${id}`}
              className={[
                "nav-link",
                id === "home" ? "is-phone-only" : "",
                glyph ? "" : "is-desktop-only",
                activeId === id ? "is-active" : "",
                dockId === id ? "is-docked" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-current={activeId === id ? "location" : undefined}
            >
              {glyph ? <PixelGlyph name={glyph} /> : null}
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
