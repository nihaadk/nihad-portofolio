'use client';

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { gsap, MOTION_OK, MOTION_REDUCED, useGSAP } from '@/lib/gsap';
import { seeded } from '@/lib/sketch';
import { cn } from '@/lib/utils';

export type DiagramEdge = {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  /** draw the edge as an arc above the nodes (for loops back), in px */
  arc?: number;
};

type Box = { x: number; y: number; w: number; h: number };
type DrawnEdge = {
  d: string;
  head: string;
  label?: string;
  lx: number;
  ly: number;
  dashed?: boolean;
};

const r1 = (n: number) => Math.round(n * 10) / 10;

function arrowHead(x: number, y: number, angle: number) {
  const s = 10;
  const a1 = angle + Math.PI * 0.85;
  const a2 = angle - Math.PI * 0.85;
  return `M${r1(x + Math.cos(a1) * s)},${r1(y + Math.sin(a1) * s)} L${r1(x)},${r1(y)} L${r1(x + Math.cos(a2) * s)},${r1(y + Math.sin(a2) * s)}`;
}

function route(a: Box, b: Box, edge: DiagramEdge, rand: () => number): DrawnEdge {
  const wob = () => (rand() * 2 - 1) * 6;
  const gap = 8;
  if (edge.arc) {
    const sx = a.x + a.w / 2;
    const sy = a.y - gap;
    const ex = b.x + b.w / 2;
    const ey = b.y - gap;
    const top = Math.min(sy, ey) - edge.arc;
    const d = `M${r1(sx)},${r1(sy)} C${r1(sx + wob())},${r1(top)} ${r1(ex + wob())},${r1(top)} ${r1(ex)},${r1(ey)}`;
    return {
      d,
      head: arrowHead(ex, ey, Math.PI / 2),
      label: edge.label,
      lx: (sx + ex) / 2,
      ly: top + edge.arc * 0.22,
      dashed: edge.dashed,
    };
  }
  const ac = { x: a.x + a.w / 2, y: a.y + a.h / 2 };
  const bc = { x: b.x + b.w / 2, y: b.y + b.h / 2 };
  const dx = bc.x - ac.x;
  const dy = bc.y - ac.y;
  let sx, sy, ex, ey, c1x, c1y, c2x, c2y, angle;
  if (Math.abs(dy) < Math.abs(dx) * 0.6) {
    const dir = Math.sign(dx);
    sx = dir > 0 ? a.x + a.w + gap : a.x - gap;
    ex = dir > 0 ? b.x - gap : b.x + b.w + gap;
    sy = ac.y + wob();
    ey = bc.y + wob();
    const mid = (sx + ex) / 2;
    [c1x, c1y, c2x, c2y] = [mid, sy, mid, ey];
    angle = dir > 0 ? 0 : Math.PI;
  } else {
    const dir = Math.sign(dy);
    sy = dir > 0 ? a.y + a.h + gap : a.y - gap;
    ey = dir > 0 ? b.y - gap : b.y + b.h + gap;
    sx = ac.x + wob();
    ex = bc.x + wob();
    const mid = (sy + ey) / 2;
    [c1x, c1y, c2x, c2y] = [sx, mid, ex, mid];
    angle = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
  }
  const d = `M${r1(sx)},${r1(sy)} C${r1(c1x + wob())},${r1(c1y + wob())} ${r1(c2x + wob())},${r1(c2y + wob())} ${r1(ex)},${r1(ey)}`;
  return {
    d,
    head: arrowHead(ex, ey, angle),
    label: edge.label,
    lx: (sx + ex) / 2,
    ly: (sy + ey) / 2 - 8,
    dashed: edge.dashed,
  };
}

/**
 * Lays out its children freely; every child with `data-node="id"` can be connected by `edges`.
 * The connectors are hand-drawn and get drawn while scrolling. Edges only render from `minWidth` up.
 */
export default function Diagram({
  edges,
  children,
  className,
  minWidth = 1024,
}: {
  edges: DiagramEdge[];
  children: ReactNode;
  className?: string;
  minWidth?: number;
}) {
  const root = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [drawn, setDrawn] = useState<DrawnEdge[]>([]);

  const measure = useCallback(() => {
    const el = root.current;
    if (!el) return;
    if (window.innerWidth < minWidth) {
      setDrawn([]);
      return;
    }
    const base = el.getBoundingClientRect();
    const boxes = new Map<string, Box>();
    el.querySelectorAll<HTMLElement>('[data-node]').forEach(n => {
      const r = n.getBoundingClientRect();
      boxes.set(n.dataset.node!, {
        x: r.left - base.left,
        y: r.top - base.top,
        w: r.width,
        h: r.height,
      });
    });
    const next: DrawnEdge[] = [];
    edges.forEach((edge, i) => {
      const a = boxes.get(edge.from);
      const b = boxes.get(edge.to);
      if (a && b) next.push(route(a, b, edge, seeded(i * 977 + 5)));
    });
    setDrawn(next);
  }, [edges, minWidth]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    const ro = new ResizeObserver(schedule);
    ro.observe(el);
    document.fonts?.ready.then(schedule);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [measure]);

  useGSAP(
    () => {
      if (!drawn.length) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top 65%',
            end: 'clamp(bottom 75%)',
            scrub: 0.6,
          },
        });
        gsap.utils.toArray<SVGGElement>('[data-edge]').forEach((g, i) => {
          const at = i * 0.6;
          const line = g.querySelector('[data-edge-line]');
          const head = g.querySelector('[data-edge-head]');
          const label = g.querySelector('[data-edge-label]');
          if (line) tl.fromTo(line, { drawSVG: '0%' }, { drawSVG: '100%', duration: 1 }, at);
          if (head)
            tl.fromTo(head, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.2 }, at + 1);
          if (label)
            tl.fromTo(label, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, at + 0.6);
        });
      });
      mm.add(MOTION_REDUCED, () => {});
    },
    { scope: root, dependencies: [drawn], revertOnUpdate: true },
  );

  return (
    <div ref={root} className={cn('relative', className)}>
      {children}
      {drawn.length > 0 && (
        <svg
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible text-accent"
        >
          {drawn.map((e, i) => (
            <g key={i} data-edge="">
              {/* the mask is what gets drawn, so dashed lines keep their dashes */}
              <mask
                id={`edge-${uid}-${i}`}
                maskUnits="userSpaceOnUse"
                x="-50%"
                y="-50%"
                width="200%"
                height="200%"
              >
                <path data-edge-line="" d={e.d} fill="none" stroke="white" strokeWidth="10" />
              </mask>
              <path
                d={e.d}
                mask={`url(#edge-${uid}-${i})`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeDasharray={e.dashed ? '2 9' : undefined}
              />
              <path
                data-edge-head=""
                d={e.head}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {e.label && (
                <text
                  data-edge-label=""
                  x={e.lx}
                  y={e.ly}
                  textAnchor="middle"
                  className="fill-fg font-mono text-[11px] uppercase tracking-widest"
                  style={{ paintOrder: 'stroke', stroke: 'var(--bg)', strokeWidth: 6 }}
                >
                  {e.label}
                </text>
              )}
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
