import { glyphPath, type GlyphName } from "@/lib/glyphs";

export default function PixelGlyph({ name }: { name: GlyphName }) {
  return (
    <svg viewBox="0 0 13 13" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
      <path d={glyphPath(name)} />
    </svg>
  );
}
