/**
 * Pure helpers that turn a measured box into "hand drawn" SVG path data.
 * Every shape returns several path strings so the strokes can be drawn one after another.
 */

export type SketchKind = 'box' | 'image' | 'text' | 'circle' | 'line';

export type Rect = { x: number; y: number; w: number; h: number };

/** Small deterministic PRNG so server-free re-measures keep the same wobble. */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Rand = () => number;

const jitter = (rand: Rand, amount: number) => (rand() * 2 - 1) * amount;
const r1 = (n: number) => Math.round(n * 10) / 10;

/** A slightly bowed line with overshooting ends, like a quick pencil stroke. */
export function roughLine(x1: number, y1: number, x2: number, y2: number, rand: Rand): string {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const over = 4 + rand() * 6;
  const sx = x1 - ux * over * rand() + jitter(rand, 1.5);
  const sy = y1 - uy * over * rand() + jitter(rand, 1.5);
  const ex = x2 + ux * over * rand() + jitter(rand, 1.5);
  const ey = y2 + uy * over * rand() + jitter(rand, 1.5);
  const bow = Math.min(len * 0.015 + 1, 6);
  const mx = (sx + ex) / 2 - uy * jitter(rand, bow);
  const my = (sy + ey) / 2 + ux * jitter(rand, bow);
  return `M${r1(sx)},${r1(sy)} Q${r1(mx)},${r1(my)} ${r1(ex)},${r1(ey)}`;
}

export function roughRect({ x, y, w, h }: Rect, rand: Rand): string[] {
  return [
    roughLine(x, y, x + w, y, rand),
    roughLine(x + w, y, x + w, y + h, rand),
    roughLine(x + w, y + h, x, y + h, rand),
    roughLine(x, y + h, x, y, rand),
  ];
}

export function crossBox(rect: Rect, rand: Rand): string[] {
  const { x, y, w, h } = rect;
  return [
    ...roughRect(rect, rand),
    roughLine(x, y, x + w, y + h, rand),
    roughLine(x + w, y, x, y + h, rand),
  ];
}

/** Wavy scribbles, one per text line, the last one shorter. */
export function scribbleLines({ x, y, w, h }: Rect, lineHeight: number, rand: Rand): string[] {
  const lh = Math.max(lineHeight, 12);
  const count = Math.min(Math.max(Math.round(h / lh), 1), 14);
  const step = h / count;
  const paths: string[] = [];
  for (let i = 0; i < count; i++) {
    const cy = y + step * (i + 0.5);
    const lineW =
      i === count - 1 && count > 1 ? w * (0.45 + rand() * 0.3) : w * (0.9 + rand() * 0.1);
    const amp = Math.min(step * 0.18, 5);
    const period = 18 + rand() * 8;
    let d = `M${r1(x)},${r1(cy)}`;
    let cx = x;
    let up = rand() > 0.5;
    while (cx < x + lineW) {
      const nx = Math.min(cx + period, x + lineW);
      d += ` Q${r1((cx + nx) / 2)},${r1(cy + (up ? -amp : amp) + jitter(rand, 1))} ${r1(nx)},${r1(cy + jitter(rand, 0.8))}`;
      cx = nx;
      up = !up;
    }
    paths.push(d);
  }
  return paths;
}

/** An ellipse drawn in one go that overshoots its start, like a circled word. */
export function roughCircle({ x, y, w, h }: Rect, rand: Rand): string[] {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const rx = w / 2 + 3;
  const ry = h / 2 + 3;
  const start = rand() * Math.PI * 2;
  const turns = 1.12;
  const steps = 24;
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const t = start + (i / steps) * Math.PI * 2 * turns;
    const wobble = 1 + jitter(rand, 0.035);
    const px = cx + Math.cos(t) * rx * wobble;
    const py = cy + Math.sin(t) * ry * wobble;
    d += i === 0 ? `M${r1(px)},${r1(py)}` : ` L${r1(px)},${r1(py)}`;
  }
  return [d];
}

export function shapePaths(
  kind: SketchKind,
  rect: Rect,
  rand: Rand,
  lineHeight = 24,
): string[] {
  switch (kind) {
    case 'image':
      return crossBox(rect, rand);
    case 'text':
      return scribbleLines(rect, lineHeight, rand);
    case 'circle':
      return roughCircle(rect, rand);
    case 'line':
      return [
        roughLine(rect.x, rect.y + rect.h + 4, rect.x + rect.w, rect.y + rect.h + 4, rand),
      ];
    case 'box':
    default:
      return roughRect(rect, rand);
  }
}

/** A short hooked arrow from a note label towards the box corner. */
export function noteArrow(
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  rand: Rand,
): string {
  const mx = (fromX + toX) / 2 + jitter(rand, 10);
  const my = Math.min(fromY, toY) - 12 + jitter(rand, 4);
  const angle = Math.atan2(toY - my, toX - mx);
  const head = 7;
  const a1 = angle + Math.PI * 0.82;
  const a2 = angle - Math.PI * 0.82;
  return (
    `M${r1(fromX)},${r1(fromY)} Q${r1(mx)},${r1(my)} ${r1(toX)},${r1(toY)}` +
    ` M${r1(toX + Math.cos(a1) * head)},${r1(toY + Math.sin(a1) * head)} L${r1(toX)},${r1(toY)}` +
    ` L${r1(toX + Math.cos(a2) * head)},${r1(toY + Math.sin(a2) * head)}`
  );
}
