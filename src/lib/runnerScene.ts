import { textCells, textWidth, type Cell } from "@/lib/pixelFont";
import { skillIcon, type IconPixel } from "@/lib/skillIcons";

/** Everything here is measured in scene pixels; the canvas is then scaled up 3-4x by CSS.
 * This is the lowest the scene can be: a taller one gets more sky. */
export const SCENE_HEIGHT = 84;

const SOIL = 14;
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
const MANUAL_SECONDS = 1.2; // a hit this soon after a tap is the visitor's own
// Coins hang halfway between blocks, too high to touch without a jump: [across, above the ground]
const COINS = [[-11, 24], [0, 31], [11, 24]];
const COIN_WIDTHS = [5, 3, 1, 3]; // spinning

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
  coin: "#f5cf1d",
  coinShade: "#b8860b",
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
type Coin = { x: number; up: number };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; color: string };

/** A skill's icon, or its first two letters if nobody has drawn one yet. */
const iconFor = (skill: string): IconPixel[] =>
  skillIcon(skill) ?? textCells(skill.slice(0, 2)).map(({ x, y }) => ({ x: x + 1, y: y + 3, color: "#11181b" }));

/** Repeatable pseudo-random number from 0 to 1, so each building keeps its shape as it scrolls. */
const noise = (seed: number) => {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
};

type RunnerOptions = {
  /** Adds coins to catch and larger bursts. Called with the new total, and whether the visitor earned it. */
  onScore?: (total: number, isVisitor: boolean) => void;
};

/** An endless run past blocks that pop out a skill when hit. It plays itself until someone jumps. */
export function createRunner(
  context: CanvasRenderingContext2D,
  labels: readonly string[],
  { onScore }: RunnerOptions = {}
) {
  let width = 0;
  let rows = SCENE_HEIGHT;
  let ground = SCENE_HEIGHT - SOIL;
  let score = 0;
  let coins: Coin[] = [];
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
      if (onScore) {
        coins.push(...COINS.map(([across, up]) => ({ x: nextBlockX + BLOCK_SPACING / 2 + across, up })));
      }
      nextLabel += 1;
      nextBlockX += BLOCK_SPACING;
    }
    coins = coins.filter((coin) => coin.x > scroll - 10);
    blocks = blocks.filter((block) => block.x > scroll - BLOCK_SPACING);
  };

  const leap = () => {
    if (height > 0) return;
    velocity = JUMP;
    height = 0.01;
  };

  const burst = (x: number, y: number, count: number, speed: number, colors: string[]) => {
    sparks.push(
      ...Array.from({ length: count }, (_, index) => ({
        x,
        y,
        vx: Math.cos((index / count) * Math.PI * 2) * speed,
        vy: Math.sin((index / count) * Math.PI * 2) * speed - 12,
        life: 0.55,
        color: colors[index % colors.length],
      }))
    );
  };

  const addScore = () => {
    score += 1;
    onScore?.(score, time - lastManualJump < MANUAL_SECONDS);
  };

  const hit = (block: Block) => {
    block.hitAt = time;
    velocity = 0;
    const y = ground - BLOCK_BOTTOM - BLOCK / 2;
    burst(block.x, y, 10, 38, [COLORS.green, COLORS.cyan, COLORS.blue]);
    if (onScore) burst(block.x, y, 14, 66, [COLORS.coin, COLORS.text, COLORS.cyan]);
    addScore();
  };

  /** Fills the extra sky of a tall scene. */
  const drawSky = () => {
    if (rows <= SCENE_HEIGHT) return;
    const sky = ground - 62;
    for (let index = 0; index < 14; index++) {
      const isLit = Math.floor(time * 0.8 + noise(index + 40) * 6) % 6 !== 0;
      if (isLit) box(COLORS.window, noise(index + 10) * width, noise(index + 20) * sky, 1, 1);
    }
    const lap = width + 40;
    for (let index = 0; index < 3; index++) {
      const x = lap - 30 - ((scroll * (0.06 + index * 0.03) + index * lap * 0.4) % lap);
      const y = 6 + noise(index + 3) * Math.max(sky - 20, 0);
      box(COLORS.mountainEdge, x + 4, y, 12, 3);
      box(COLORS.mountainEdge, x, y + 3, 22, 4);
    }
  };

  const drawCoins = () => {
    const w = COIN_WIDTHS[Math.floor(time * 7) % COIN_WIDTHS.length];
    coins.forEach((coin) => {
      const x = coin.x - scroll - w / 2;
      const y = ground - coin.up - 3;
      box(COLORS.coin, x, y, w, 7);
      if (w > 1) box(COLORS.coinShade, x + w - 1, y + 1, 1, 5);
    });
  };

  const drawMountain = () => {
    // Mount Merapi, on the horizon behind Yogyakarta
    const peak = Math.round(width * 0.8);
    for (let row = 0; row < 46; row++) {
      const half = Math.round(5 + row * 0.7 + row * row * 0.022);
      const y = ground - 46 + row;
      box(COLORS.mountain, peak - half, y, half * 2, 1);
      box(COLORS.mountainEdge, peak - half, y, 2, 1);
      box(COLORS.mountainEdge, peak + half - 2, y, 2, 1);
    }
    for (let puff = 0; puff < 4; puff++) {
      const age = (time * 0.18 + puff / 4) % 1;
      const size = 2 + Math.round(age * 3);
      box(COLORS.mountainEdge, peak + age * 16, ground - 48 - age * 16, size, size);
    }
  };

  const drawTugu = (x: number) => {
    // The Tugu monument
    const steps = [[13, 3], [9, 4], [7, 3], [5, 10], [7, 2], [3, 5], [1, 4]];
    let y = ground;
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
      box(COLORS.building, x, ground - h, w, h);
      for (let wy = 3; wy < h - 2; wy += 4) {
        for (let wx = 2; wx < w - 2; wx += 4) {
          if (noise(index * 31 + wy * 7 + wx) > 0.6) box(COLORS.window, x + wx, ground - h + wy, 2, 2);
        }
      }
    }
  };

  const drawGround = () => {
    box(COLORS.soil, 0, ground, width, SOIL);
    box(COLORS.green, 0, ground, width, 1);
    box(COLORS.darkGreen, 0, ground + 1, width, 1);
    const shift = Math.floor(scroll) % 12;
    for (let x = -shift; x < width; x += 12) {
      box(COLORS.darkGreen, x, ground + 2, 4, 1);
      box(COLORS.darkGreen, x + 1, ground + 3, 1, 1);
    }
  };

  const questionMark = textCells("?");

  const drawBlock = (block: Block) => {
    const age = block.hitAt === null ? 0 : time - block.hitAt;
    const bump = block.hitAt !== null && age < 0.18 ? Math.sin((age / 0.18) * Math.PI) * 4 : 0;
    const left = Math.round(block.x - scroll - BLOCK / 2);
    const top = Math.round(ground - BLOCK_BOTTOM - BLOCK - bump);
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
    cells(COLORS.text, block.label, block.x - scroll - block.labelWidth / 2, ground - BLOCK_BOTTOM - BLOCK - lift);
  };

  const drawPlayer = (isStill: boolean) => {
    const step = Math.floor(time * 11) % RUN_CYCLE.length;
    const legs = isStill ? LEGS.stand : height > 0 ? LEGS.jump : RUN_CYCLE[step];
    const bob = !isStill && height === 0 && step % 2 === 1 ? 1 : 0;
    const left = playerX() - PLAYER_WIDTH / 2;
    const top = ground - PLAYER_HEIGHT - Math.round(height);
    [...BODY, ...legs].forEach((row, y) => {
      const lift = y < BODY.length ? bob : 0;
      [...row].forEach((code, x) => {
        if (code !== ".") box(PLAYER_COLORS[code], left + x, top + y - lift, 1, 1);
      });
    });
  };

  const draw = (isStill = false) => {
    context.clearRect(0, 0, width, rows);
    drawSky();
    drawMountain();
    drawCity();
    drawGround();
    drawCoins();
    blocks.forEach(drawBlock);
    sparks.forEach((spark) => box(spark.color, spark.x - scroll, spark.y, 2, 2));
    drawPlayer(isStill);
  };

  return {
    draw,

    resize(newWidth: number, newRows: number) {
      width = newWidth;
      rows = newRows;
      ground = rows - SOIL;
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

      coins = coins.filter((coin) => {
        const isCaught = Math.abs(coin.x - center) < 9 && coin.up + 3 > height && coin.up - 3 < height + PLAYER_HEIGHT;
        if (isCaught) {
          burst(coin.x, ground - coin.up, 6, 26, [COLORS.coin]);
          addScore();
        }
        return !isCaught;
      });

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
