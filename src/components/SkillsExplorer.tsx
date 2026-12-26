"use client";

import { useState, type CSSProperties } from "react";
import SkillIcon from "@/components/SkillIcon";
import { skills } from "@/data/portfolio";

type Category = keyof typeof skills;

const categories = Object.keys(skills) as Category[];

// A skill can sit in more than one category (SQLite), so "all" is de-duplicated.
const allSkills = [...new Set(Object.values(skills).flat())];

export default function SkillsExplorer() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const visibleSkills = filter === "all" ? allSkills : skills[filter];

  return (
    <div>
      <div className="skill-filters" role="group" aria-label="Filter skills by category">
        {(["all", ...categories] as const).map((category) => (
          <button
            key={category}
            type="button"
            className={`skill-filter ${filter === category ? "is-active" : ""}`}
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Keyed by filter so the tiles drop in again on every change. */}
      <div className="skill-well" data-reveal="drop">
        <ul key={filter} className="skill-grid">
          {visibleSkills.map((skill, index) => (
            <li key={skill} className="skill-tile" style={{ "--drop": visibleSkills.length - 1 - index } as CSSProperties}>
              <span className="skill-chip" aria-hidden="true">
                <SkillIcon skill={skill} />
              </span>
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
