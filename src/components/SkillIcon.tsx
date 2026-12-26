import { skillIcon } from "@/lib/skillIcons";

/** A skill's pixel icon as an SVG, or its first letters if nobody has drawn one yet. */
export default function SkillIcon({ skill }: { skill: string }) {
  const pixels = skillIcon(skill);
  if (!pixels) return skill.slice(0, skill.length <= 3 ? 3 : 2);

  // One path per colour keeps the markup small.
  const paths = new Map<string, string>();
  pixels.forEach(({ x, y, color }) => paths.set(color, `${paths.get(color) ?? ""}M${x} ${y}h1v1h-1z`));

  return (
    <svg viewBox="0 0 13 13" shapeRendering="crispEdges">
      {[...paths].map(([color, path]) => (
        <path key={color} fill={color} d={path} />
      ))}
    </svg>
  );
}
