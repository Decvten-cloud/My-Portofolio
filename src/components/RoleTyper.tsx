"use client";

import { useEffect, useState } from "react";
import { useMotionAllowed } from "@/hooks/useMotionAllowed";

const TYPE_MS = 65;
const DELETE_MS = 32;
const HOLD_MS = 1900;

/** Types and deletes each role in turn. `summary` is the still version, and what screen readers get. */
export default function RoleTyper({ roles, summary }: { roles: readonly string[]; summary: string }) {
  const motionAllowed = useMotionAllowed();
  const [text, setText] = useState(summary);

  useEffect(() => {
    if (!motionAllowed) return;

    let timer = 0;
    let index = -1; // the summary is on screen first
    let target = summary;
    let length = summary.length;
    let isDeleting = true;

    const tick = () => {
      length += isDeleting ? -1 : 1;
      setText(target.slice(0, length));

      if (isDeleting && length === 0) {
        index = (index + 1) % roles.length;
        target = roles[index];
        isDeleting = false;
      } else if (!isDeleting && length === target.length) {
        isDeleting = true;
        timer = window.setTimeout(tick, HOLD_MS);
        return;
      }
      timer = window.setTimeout(tick, isDeleting ? DELETE_MS : TYPE_MS);
    };

    timer = window.setTimeout(tick, HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [motionAllowed, roles, summary]);

  return (
    <p className="hero-role">
      <span className="sr-only">{summary}</span>
      <span aria-hidden="true">
        <span className="hero-role-prompt">&gt; </span>
        {motionAllowed ? text : summary}
        <span className="blink">_</span>
      </span>
    </p>
  );
}
