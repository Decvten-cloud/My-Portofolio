import { textCells, textWidth, type Cell } from "@/lib/pixelFont";
import { skillIcon, type IconPixel } from "@/lib/skillIcons";

/** Everything here is measured in scene pixels; the canvas is then scaled up 3-4x by CSS. */
export const SCENE_HEIGHT = 84;

const SOIL = 14;
const GROUND = SCENE_HEIGHT - SOIL;
const SPEED = 40; // per second
const GRAVITY = 260;
const JUMP = 112;
const PLAYER_WIDTH = 12;
const PLAYER_HEIGHT = 16;
const BLOCK = 15;
const BLOCK_BOTTOM = 36; // above the ground: just within reach of a jump
const BLOCK_SPACING = 98;
const FLIP_SECONDS = 0.22;
const AUTO_LEAD = 10; // how far before a block the character jumps by itself
const AUTO_RESUME = 5; // seconds after the visitor's last jump

const COLORS = {
  green: "#3ddc84",
  darkGreen: "#1f7d4a",
  blue: "#5b9dff",
  cyan: "#35d0e0",
  text: "#e6eced",
  soil: "#151b1e",
  line: "#2a3438",
  mountain: "#141b1f",
  mountainEdge: "#1d272c",
  building: "#1a2327",
  window: "#2b4a52",
};

const PLAYER_COLORS: Record<string, string> = {
  H: "#46565e", // hair
  S: "#f0c5a0", // skin
  K: "#0d1113", // eyes
  C: COLORS.cyan, // headphones
  G: COLORS.green, // hoodie
  g: COLORS.darkGreen,
  B: COLORS.blue, // jeans
  W: COLORS.text, // shoes
};

const BODY = [
  "....HHHHH...",
  "...HHHHHHH..",
  "..CCCCHHHH..",
  "..HHHCHSSS..",
  "..HHCCSKSK..",
  "..HHCCSSSS..",
  "...HHSSSS...",
  "...GGGGG....",
  "..GGGGGGG...",
  ".GGgGGGgGG..",
  ".SG.GGG.GS..",
  "...GGGGG....",
  "...BBBBB....",
];
const LEGS = {
  stand: ["...BB.BB....", "...BB.BB....", "...WWWWWW..."],
  stride: ["..BB...BB...", ".BB.....BB..", ".WW.....WWW."],
  pass: ["...BBBB.....", "....BBB.....", "....WWW....."],
  kick: ["...BB.BB....", "..BB...BB...", "..W....WWW.."],
  jump: ["..BBB.BBB...", ".BB....WWW..", ".WW........."],
};
const RUN_CYCLE = [LEGS.stride, LEGS.pass, LEGS.kick, LEGS.pass];

type Block = { x: number; label: Cell[]; labelWidth: number; icon: IconPixel[]; hitAt: number | null };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; color: string };

/** A skill's icon, or its first two letters if nobody has drawn one yet. */
const iconFor = (skill: string): IconPixel[] =>
  skillIcon(skill) ?? textCells(skill.slice(0, 2)).map(({ x, y }) => ({ x: x + 1, y: y + 3, color: "#11181b" }));

/** Repeatable pseudo-random number from 0 to 1, so each building keeps its shape as it scrolls. */
const noise = (seed: number) => {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
};

/** An endless run past blocks that pop out a skill when hit. It plays itself until someone jumps. */
export function createRunner(context: CanvasRenderingContext2D, labels: readonly string[]) {
  let width = 0;
  let time = 0;
  let scroll = 0;
  let height = 0; // of the player's feet above the ground
  let velocity = 0;
  let lastManualJump = -Infinity;
  let nextLabel = 0;
  let nextBlockX = 0;
  let blocks: Block[] = [];
  let sparks: Spark[] = [];

  // Further right on phones, so skill names stay readable before they scroll away.
  const playerX = () => Math.round(width * (width < 200 ? 0.45 : 0.3));

  const box = (color: string, x: number, y: number, w: number, h: number) => {
    context.fillStyle = color;
    context.fillRect(Math.round(x), Math.round(y), w, h);
  };

  const cells = (color: string, list: Cell[], x: number, y: number) => {
    list.forEach((cell) => box(color, Math.round(x) + cell.x, Math.round(y) + cell.y, 1, 1));
  };

  const fillBlocks = () => {
    while (nextBlockX < scroll + width + BLOCK_SPACING) {
      const label = labels[nextLabel % labels.length];
      blocks.push({ x: nextBlockX, label: textCells(label), labelWidth: textWidth(label), icon: iconFor(label), hitAt: null });
      nextLabel += 1;
      nextBlockX += BLOCK_SPACING;
    }
    blocks = blocks.filter((block) => block.x > scroll - BLOCK_SPACING);
  };

  const leap = () => {
    if (height > 0) return;
    velocity = JUMP;
    height = 0.01;
  };

  const hit = (block: Block) => {
    block.hitAt = time;
    velocity = 0;
    sparks.push(
      ...Array.from({ length: 10 }, (_, index) => ({
        x: block.x,
        y: GROUND - BLOCK_BOTTOM - BLOCK / 2,
        vx: Math.cos((index / 10) * Math.PI * 2) * 38,
        vy: Math.sin((index / 10) * Math.PI * 2) * 38 - 12,
        life: 0.55,
        color: [COLORS.green, COLORS.cyan, COLORS.blue][index % 3],
      }))
    );
  };

  const drawMountain = () => {
    // Mount Merapi, on the horizon behind Yogyakarta
    const peak = Math.round(width * 0.8);
    for (let row = 0; row < 46; row++) {
      const half = Math.round(5 + row * 0.7 + row * row * 0.022);
      const y = GROUND - 46 + row;
      box(COLORS.mountain, peak - half, y, half * 2, 1);
      box(COLORS.mountainEdge, peak - half, y, 2, 1);
      box(COLORS.mountainEdge, peak + half - 2, y, 2, 1);
    }
    for (let puff = 0; puff < 4; puff++) {
      const age = (time * 0.18 + puff / 4) % 1;
      const size = 2 + Math.round(age * 3);
      box(COLORS.mountainEdge, peak + age * 16, GROUND - 48 - age * 16, size, size);
    }
  };

  const drawTugu = (x: number) => {
    // The Tugu monument
    const steps = [[13, 3], [9, 4], [7, 3], [5, 10], [7, 2], [3, 5], [1, 4]];
    let y = GROUND;
    steps.forEach(([w, h]) => {
      y -= h;
      box(COLORS.line, x + 7 - Math.floor(w / 2), y, w, h);
    });
    box(COLORS.darkGreen, x + 7, y, 1, 2);
  };

  const drawCity = () => {
    const slot = 26;
    const offset = scroll * 0.25;
    const first = Math.floor(offset / slot);
    for (let index = first; index <= first + Math.ceil(width / slot) + 1; index++) {
      const x = Math.round(index * slot - offset);
      if (index % 9 === 4) {
        drawTugu(x + 4);
        continue;
      }
      const w = 14 + Math.floor(noise(index) * 9);
      const h = 8 + Math.floor(noise(index + 0.5) * 18);
      box(COLORS.building, x, GROUND - h, w, h);
      for (let wy = 3; wy < h - 2; wy += 4) {
        for (let wx = 2; wx < w - 2; wx += 4) {
          if (noise(index * 31 + wy * 7 + wx) > 0.6) box(COLORS.window, x + wx, GROUND - h + wy, 2, 2);
        }
      }
    }
  };

  const drawGround = () => {
    box(COLORS.soil, 0, GROUND, width, SOIL);
    box(COLORS.green, 0, GROUND, width, 1);
    box(COLORS.darkGreen, 0, GROUND + 1, width, 1);
    const shift = Math.floor(scroll) % 12;
    for (let x = -shift; x < width; x += 12) {
      box(COLORS.darkGreen, x, GROUND + 2, 4, 1);
      box(COLORS.darkGreen, x + 1, GROUND + 3, 1, 1);
    }
  };

  const questionMark = textCells("?");

  const drawBlock = (block: Block) => {
    const age = block.hitAt === null ? 0 : time - block.hitAt;
    const bump = block.hitAt !== null && age < 0.18 ? Math.sin((age / 0.18) * Math.PI) * 4 : 0;
    const left = Math.round(block.x - scroll - BLOCK / 2);
    const top = Math.round(GROUND - BLOCK_BOTTOM - BLOCK - bump);
    const isHit = block.hitAt !== null;

    // A hit block flips over: it narrows to an edge, then opens showing the skill's icon.
    const flip = isHit ? Math.min(age / FLIP_SECONDS, 1) : 1;
    const isIconSide = isHit && flip >= 0.5;
    const inset = Math.round((1 - Math.abs(flip * 2 - 1)) * 6);
    const face = isIconSide ? COLORS.text : COLORS.blue;

    box(face, left + 1 + inset, top, BLOCK - 2 - inset * 2, BLOCK);
    box(face, left + inset, top + 1, BLOCK - inset * 2, BLOCK - 2);
    if (inset === 0 && isIconSide) {
      block.icon.forEach(({ x, y, color }) => box(color, left + 1 + x, top + 1 + y, 1, 1));
    } else if (inset === 0) {
      box("#2f63b8", left + 1, top + BLOCK - 2, BLOCK - 2, 1);
      cells(COLORS.text, questionMark, left + 5, top + 3);
    }
    if (!isHit) return;

    // The skill pops up past its resting place, then settles above the block.
    const rise = Math.min(age / 0.35, 1);
    const lift = rise * 11 + Math.sin(rise * Math.PI) * 5;
    cells(COLORS.text, block.label, block.x - scroll - block.labelWidth / 2, GROUND - BLOCK_BOTTOM - BLOCK - lift);
  };

  const drawPlayer = (isStill: boolean) => {
    const step = Math.floor(time * 11) % RUN_CYCLE.length;
    const legs = isStill ? LEGS.stand : height > 0 ? LEGS.jump : RUN_CYCLE[step];
    const bob = !isStill && height === 0 && step % 2 === 1 ? 1 : 0;
    const left = playerX() - PLAYER_WIDTH / 2;
    const top = GROUND - PLAYER_HEIGHT - Math.round(height);
    [...BODY, ...legs].forEach((row, y) => {
      const lift = y < BODY.length ? bob : 0;
      [...row].forEach((code, x) => {
        if (code !== ".") box(PLAYER_COLORS[code], left + x, top + y - lift, 1, 1);
      });
    });
  };

  const draw = (isStill = false) => {
    context.clearRect(0, 0, width, SCENE_HEIGHT);
    drawMountain();
    drawCity();
    drawGround();
    blocks.forEach(drawBlock);
    sparks.forEach((spark) => box(spark.color, spark.x - scroll, spark.y, 2, 2));
    drawPlayer(isStill);
  };

  return {
    draw,

    resize(newWidth: number) {
      width = newWidth;
      if (blocks.length === 0) nextBlockX = playerX() + 50;
      fillBlocks();
    },

    /** The still version: every block already open. */
    drawStill() {
      time = 10;
      blocks.forEach((block) => {
        block.hitAt = 0;
      });
      draw(true);
    },

    jump() {
      lastManualJump = time;
      leap();
    },

    step(seconds: number) {
      time += seconds;
      scroll += SPEED * seconds;
      fillBlocks();

      const center = scroll + playerX();
      const ahead = blocks.find((block) => block.hitAt === null && block.x >= center - 1);
      if (ahead && ahead.x - center <= AUTO_LEAD && time - lastManualJump > AUTO_RESUME) leap();

      if (height > 0) {
        height += velocity * seconds;
        velocity -= GRAVITY * seconds;
        if (height <= 0) {
          height = 0;
          velocity = 0;
        }
        const target = blocks.find((block) => block.hitAt === null && Math.abs(block.x - center) < 12);
        if (target && velocity > 0 && height + PLAYER_HEIGHT >= BLOCK_BOTTOM) hit(target);
      }

      sparks.forEach((spark) => {
        spark.x += spark.vx * seconds;
        spark.y += spark.vy * seconds;
        spark.vy += 120 * seconds;
        spark.life -= seconds;
      });
      sparks = sparks.filter((spark) => spark.life > 0);
    },
  };
}
