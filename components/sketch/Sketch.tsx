'use client';

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { gsap, MOTION_OK, MOTION_REDUCED, useGSAP } from '@/lib/gsap';
import { noteArrow, seeded, shapePaths, type Rect, type SketchKind } from '@/lib/sketch';
import { cn } from '@/lib/utils';

type Shape = {
  kind: SketchKind;
  rect: Rect;
  paths: string[];
  note?: { x: number; y: number; text: string; arrow: string };
};

type SketchProps = {
  children: ReactNode;
  className?: string;
  /** `load` draws once after page load (hero), `scroll` ties drawing to the scroll position. */
  mode?: 'scroll' | 'load';
  /** Horizontal scroll tween that moves this sketch (pinned horizontal sections). */
  containerAnimation?: gsap.core.Animation | null;
  seed?: number;
};

/** Final opacity of the sketch strokes once the real element is shown. */
const RESTING_OPACITY: Record<SketchKind, number> = {
  box: 0.25,
  circle: 0.25,
  line: 0.25,
  image: 0,
  text: 0,
};

const KINDS: SketchKind[] = ['box', 'image', 'text', 'circle', 'line'];

declare global {
  interface Window {
    __sketchReady?: boolean;
  }
}

/**
 * Wraps a block of content. Every descendant with `data-sketch="box|image|text|circle|line"`
 * is first drawn as a wireframe (optionally annotated via `data-note`), then revealed.
 */
export default function Sketch({
  children,
  className,
  mode = 'scroll',
  containerAnimation = null,
  seed = 1,
}: SketchProps) {
  const root = useRef<HTMLDivElement>(null);
  const hatchId = `hatch${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [shapes, setShapes] = useState<Shape[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  const targets = useCallback((): HTMLElement[] => {
    const el = root.current;
    if (!el) return [];
    return Array.from(el.querySelectorAll<HTMLElement>('[data-sketch]')).filter(
      t => t.closest('[data-sketch-root]') === el,
    );
  }, []);

  const measure = useCallback(() => {
    const el = root.current;
    if (!el) return;
    const base = el.getBoundingClientRect();
    const next = targets().map((t, i): Shape => {
      const r = t.getBoundingClientRect();
      const rect = { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height };
      const kindAttr = t.dataset.sketch as SketchKind;
      const kind = KINDS.includes(kindAttr) ? kindAttr : 'box';
      const style = getComputedStyle(t);
      const lh = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.3 || 24;
      const rand = seeded(seed * 7919 + i * 131 + 17);
      const shape: Shape = { kind, rect, paths: shapePaths(kind, rect, rand, lh) };
      const text = t.dataset.note;
      if (text) {
        const nx = rect.x + 6;
        const ny = Math.max(rect.y - 14, 16);
        const textW = text.length * 8.2;
        shape.note = {
          x: nx,
          y: ny,
          text,
          arrow: noteArrow(nx + textW + 6, ny - 6, nx + textW + 26, rect.y + 8, rand),
        };
      }
      return shape;
    });
    setSize({ w: base.width, h: base.height });
    setShapes(next);
  }, [seed, targets]);

  useEffect(() => {
    window.__sketchReady = true;
    const el = root.current;
    if (!el) return;
    let frame = 0;
    let last = '';
    let active = false;
    const schedule = () => {
      if (!active) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const key = `${Math.round(r.width)}x${Math.round(r.height)}`;
        if (key === last) return;
        last = key;
        measure();
      });
    };
    const ro = new ResizeObserver(schedule);
    const start = () => {
      if (active) return;
      active = true;
      ro.observe(el);
      schedule();
    };

    // The hero measures right away; every other section only once it comes close to the
    // viewport, so the initial load does not lay out and animate the whole page at once.
    let io: IntersectionObserver | undefined;
    let idle = 0;
    if (mode === 'load') {
      start();
    } else {
      io = new IntersectionObserver(
        entries => {
          if (entries.some(e => e.isIntersecting)) {
            io?.disconnect();
            // wait for an idle moment so the measuring never competes with the first render
            if ('requestIdleCallback' in window)
              idle = requestIdleCallback(start, { timeout: 600 });
            else start();
          }
        },
        { rootMargin: '120% 0px 120% 0px' },
      );
      io.observe(el.closest('section') ?? el);
    }

    document.fonts?.ready.then(() => {
      last = '';
      schedule();
    });
    return () => {
      io?.disconnect();
      if (idle) cancelIdleCallback(idle);
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [measure, mode]);

  useGSAP(
    () => {
      const els = targets();
      if (!shapes.length || shapes.length !== els.length) return;
      const svg = root.current?.querySelector('svg[data-sketch-layer]');
      if (!svg) return;
      const groups = gsap.utils.toArray<SVGGElement>(
        svg.querySelectorAll('[data-sketch-group]'),
      );
      const horizontal = Boolean(containerAnimation);
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        els.forEach((target, i) => {
          const group = groups[i];
          if (!group) return;
          const kind = shapes[i].kind;
          const strokes = group.querySelectorAll('[data-stroke]');
          const note = group.querySelectorAll('[data-note-text]');
          const noteArrowPath = group.querySelectorAll('[data-note-arrow]');
          const hatch = group.querySelectorAll('[data-hatch]');
          const fromLeft = i % 2 === 0;

          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            delay: mode === 'load' ? 0.25 + i * 0.12 : 0,
            scrollTrigger:
              mode === 'load'
                ? undefined
                : {
                    trigger: target,
                    containerAnimation: containerAnimation ?? undefined,
                    start: horizontal ? 'left 92%' : 'top 90%',
                    end: horizontal ? 'left 50%' : 'clamp(top 48%)',
                    scrub: 0.6,
                  },
          });

          tl.set(group, { autoAlpha: 1 }, 0).fromTo(
            strokes,
            { drawSVG: '0%' },
            {
              drawSVG: '100%',
              duration: mode === 'load' ? 0.5 : 1,
              stagger: mode === 'load' ? 0.08 : 0.15,
              ease: mode === 'load' ? 'power1.inOut' : 'none',
            },
            0,
          );
          tl.addLabel('reveal');
          if (note.length) {
            tl.fromTo(
              note,
              { autoAlpha: 0, y: 6 },
              { autoAlpha: 1, y: 0, duration: 0.4 },
              0.1,
            );
            tl.fromTo(
              noteArrowPath,
              { drawSVG: '0%' },
              { drawSVG: '100%', duration: 0.4 },
              0.3,
            );
          }
          if (hatch.length) {
            tl.fromTo(hatch, { opacity: 0 }, { opacity: 0.55, duration: 0.3 }, 'reveal-=0.2');
            tl.to(hatch, { opacity: 0, duration: 0.3 }, 'reveal+=0.1');
          }
          if (mode === 'load') {
            // above the fold the real content is visible from the first paint (good LCP);
            // the wireframe is drawn over it and then settles
            tl.to(strokes, { opacity: RESTING_OPACITY[kind], duration: 0.6 }, 'reveal+=0.2');
            if (noteArrowPath.length)
              tl.to(noteArrowPath, { opacity: 0.55, duration: 0.5 }, '<');
            return;
          }
          tl.fromTo(
            target,
            {
              autoAlpha: 1,
              clipPath: fromLeft
                ? 'inset(-60px 100% -60px -60px)'
                : 'inset(-60px -60px 100% -60px)',
            },
            {
              clipPath: 'inset(-60px -60px -60px -60px)',
              duration: 0.9,
              ease: 'power2.inOut',
            },
            'reveal',
          ).to(strokes, { opacity: RESTING_OPACITY[kind], duration: 0.5 }, '<0.3');
          if (noteArrowPath.length)
            tl.to(noteArrowPath, { opacity: 0.55, duration: 0.5 }, '<');
        });
      });

      mm.add(MOTION_REDUCED, () => {
        gsap.set(els, { autoAlpha: 1 });
        gsap.set(groups, { autoAlpha: 0.2 });
      });
    },
    { scope: root, dependencies: [shapes, containerAnimation, mode], revertOnUpdate: true },
  );

  return (
    <div
      ref={root}
      data-sketch-root=""
      data-sketch-mode={mode}
      className={cn('relative', className)}
    >
      {children}
      {shapes.length > 0 && (
        <svg
          data-sketch-layer=""
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute left-0 top-0 z-20 overflow-visible text-sketch"
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
        >
          <defs>
            <pattern
              id={hatchId}
              width="9"
              height="9"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line x1="0" y1="0" x2="0" y2="9" stroke="currentColor" strokeWidth="1.4" />
            </pattern>
          </defs>
          {shapes.map((shape, i) => (
            <g key={i} data-sketch-group="" className="sk-group">
              {shape.kind === 'image' && (
                <rect
                  data-hatch=""
                  x={shape.rect.x}
                  y={shape.rect.y}
                  width={shape.rect.w}
                  height={shape.rect.h}
                  fill={`url(#${hatchId})`}
                  opacity="0"
                />
              )}
              {shape.paths.map((d, j) => (
                <path
                  key={j}
                  data-stroke=""
                  d={d}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={shape.kind === 'text' ? 1.8 : 1.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
              {shape.note && (
                <>
                  <text
                    data-note-text=""
                    x={shape.note.x}
                    y={shape.note.y}
                    className="fill-accent font-mono text-[11px] uppercase tracking-[0.14em]"
                  >
                    {shape.note.text}
                  </text>
                  <path
                    data-note-arrow=""
                    d={shape.note.arrow}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </>
              )}
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
