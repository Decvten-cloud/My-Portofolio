"use client";

import { useState, type CSSProperties } from "react";
import SkillIcon from "@/components/SkillIcon";
import { featuredProjects, skills } from "@/data/portfolio";

type Category = keyof typeof skills;

const categories = Object.keys(skills) as Category[];

// A skill can sit in more than one category (SQLite), so "all" is de-duplicated.
const allSkills = [...new Set(Object.values(skills).flat())];

/** The phone bag has 5 slots in a row; whole rows keep its shape. */
const BAG_SLOTS = Math.ceil(allSkills.length / 5) * 5;

const describe = (skill: string) => ({
  kinds: categories.filter((category) => skills[category].includes(skill)).join(" & "),
  projects: featuredProjects.filter((project) => project.stack.includes(skill)).map((project) => project.title),
});

export default function SkillsExplorer() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [picked, setPicked] = useState(allSkills[0]);
  const visibleSkills = filter === "all" ? allSkills : skills[filter];
  const shown = visibleSkills.includes(picked) ? picked : visibleSkills[0];
  const { kinds, projects } = describe(shown);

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

      {/* Phones only: the skill picked in the bag below */}
      <div className="skill-detail" aria-live="polite">
        <span key={shown} className="skill-chip" aria-hidden="true">
          <SkillIcon skill={shown} />
        </span>
        <p>
          <strong>{shown}</strong>
          <span className="skill-kinds">{kinds}</span>
          {projects.length > 0 ? <span>Used in {projects.join(", ")}</span> : null}
        </p>
      </div>

      {/* Keyed by filter so the tiles drop in again on every change. */}
      <div className="skill-well" data-reveal="drop">
        <ul key={filter} className="skill-grid">
          {visibleSkills.map((skill, index) => (
            <li
              key={skill}
              className={`skill-tile ${skill === shown ? "is-picked" : ""}`}
              style={{ "--drop": visibleSkills.length - 1 - index } as CSSProperties}
            >
              <span className="skill-chip" aria-hidden="true">
                <SkillIcon skill={skill} />
              </span>
              <span className="skill-name">{skill}</span>
              <button
                type="button"
                className="skill-pick"
                aria-label={skill}
                aria-pressed={skill === shown}
                onClick={() => setPicked(skill)}
              />
            </li>
          ))}
          {Array.from({ length: BAG_SLOTS - visibleSkills.length }, (_, index) => (
            <li key={`empty-${index}`} className="skill-empty" aria-hidden="true" />
          ))}
        </ul>
      </div>
    </div>
  );
}
