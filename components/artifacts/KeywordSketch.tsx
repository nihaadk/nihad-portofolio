'use client';

import { useId, useRef } from 'react';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

/*
  "UI / UX / AI" drawn like a type construction sheet: guide lines and
  construction circles first, then the monoline letters, then the vertex nodes.
  Letters live on a 140-unit cap height; every letter is built from lines and arcs.
*/

type Glyph = { d: string; accent?: boolean };

const GLYPHS: Glyph[] = [
  // UI
  { d: 'M0 0 V90 A50 50 0 0 0 100 90 V0' },
  { d: 'M140 0 V140' },
  // UX
  { d: 'M290 0 V90 A50 50 0 0 0 390 90 V0' },
  { d: 'M420 0 L520 140 M520 0 L420 140' },
  // AI
  { d: 'M660 140 L710 0 L760 140 M681.4 80 H738.6', accent: true },
  { d: 'M800 0 V140', accent: true },
];

const SLASHES = ['M200 140 L240 0', 'M570 140 L610 0'];

// construction: baseline, cap line, arc line, plus bounding boxes and arc circles
const GUIDES = [
  'M-20 0 H830',
  'M-20 90 H830',
  'M-20 140 H830',
  'M0 -14 V154',
  'M100 -14 V154',
  'M290 -14 V154',
  'M390 -14 V154',
  'M420 -14 V154',
  'M520 -14 V154',
  'M660 -14 V154',
  'M760 -14 V154',
];
const CIRCLES = [
  { cx: 50, cy: 90 },
  { cx: 340, cy: 90 },
];

// vertices of the letters, drawn as small square nodes
const NODES: [number, number][] = [
  [0, 0],
  [100, 0],
  [140, 0],
  [140, 140],
  [290, 0],
  [390, 0],
  [420, 0],
  [520, 0],
  [470, 70],
  [420, 140],
  [520, 140],
  [660, 140],
  [710, 0],
  [760, 140],
  [681.4, 80],
  [738.6, 80],
  [800, 0],
  [800, 140],
];

export default function KeywordSketch({ className }: { className?: string }) {
  const scope = useRef<SVGSVGElement>(null);
  const clipId = `kw-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ delay: 0.5 });
        tl.set(scope.current, { autoAlpha: 1 })
          .from('[data-kw="guide"][data-dir="h"]', {
            scaleX: 0,
            transformOrigin: '0% 50%',
            duration: 0.9,
            stagger: 0.08,
            ease: 'power2.inOut',
          })
          .from(
            '[data-kw="guide"][data-dir="v"]',
            {
              scaleY: 0,
              transformOrigin: '50% 0%',
              duration: 0.6,
              stagger: 0.04,
              ease: 'power2.out',
            },
            '<0.2',
          )
          .from(
            '[data-kw="circle"]',
            {
              scale: 0,
              rotate: -90,
              transformOrigin: '50% 50%',
              duration: 0.8,
              ease: 'power2.out',
            },
            '<0.3',
          )
          .from(
            '[data-kw="stroke"]',
            { drawSVG: 0, duration: 0.9, stagger: 0.12, ease: 'power3.inOut' },
            '-=0.4',
          )
          .from(
            '[data-kw="node"]',
            {
              scale: 0,
              transformOrigin: '50% 50%',
              duration: 0.3,
              stagger: 0.02,
              ease: 'back.out(3)',
            },
            '-=0.6',
          )
          .to(
            '[data-kw="guide"], [data-kw="circle"]',
            { opacity: 0.35, duration: 0.8 },
            '-=0.2',
          );

        // the guides keep breathing slightly with the scroll
        gsap.to('[data-kw="guides"]', {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: scope.current,
            start: 'top 30%',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    },
    { scope },
  );

  return (
    <svg
      ref={scope}
      viewBox="-30 -30 870 210"
      role="img"
      aria-label="UI, UX, AI"
      className={`kw-draw h-auto w-full overflow-visible ${className ?? ''}`}
      fill="none"
    >
      <g data-kw="guides" className="text-accent" stroke="currentColor" strokeWidth="1">
        {GUIDES.map(d => (
          <path
            key={d}
            d={d}
            data-kw="guide"
            data-dir={d.includes('H') ? 'h' : 'v'}
            strokeDasharray="4 6"
            opacity="0.7"
          />
        ))}
        {CIRCLES.map(c => (
          <circle
            key={c.cx}
            {...c}
            r="50"
            data-kw="circle"
            strokeDasharray="4 6"
            opacity="0.7"
          />
        ))}
      </g>

      <defs>
        {/* trims the thick strokes flat at the cap line and just below the baseline */}
        <clipPath id={clipId}>
          <rect x="-40" y="0" width="900" height="152" />
        </clipPath>
      </defs>
      <g
        clipPath={`url(#${clipId})`}
        strokeWidth="24"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      >
        {GLYPHS.map(g => (
          <path
            key={g.d}
            d={g.d}
            data-kw="stroke"
            className={g.accent ? 'stroke-accent' : 'stroke-fg'}
          />
        ))}
        {SLASHES.map(d => (
          <path key={d} d={d} data-kw="stroke" strokeWidth="7" className="stroke-accent" />
        ))}
      </g>

      <g className="fill-bg stroke-accent" strokeWidth="2">
        {NODES.map(([x, y]) => (
          <rect key={`${x}-${y}`} data-kw="node" x={x - 7} y={y - 7} width="14" height="14" />
        ))}
      </g>
    </svg>
  );
}
