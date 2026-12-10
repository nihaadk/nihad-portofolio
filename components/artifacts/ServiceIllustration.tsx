'use client';

import { useRef } from 'react';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap';

export type IllustrationKind = 'web' | 'ux' | 'architecture' | 'ai';

/*
  Small looping line illustrations, one per service. Angular, monoline,
  light lines + accent. Each loop only plays while the card is on screen.
*/

function Web() {
  return (
    <>
      <rect x="10" y="10" width="220" height="120" className="stroke-line" />
      <path d="M10 30 H230" className="stroke-line" />
      <rect x="18" y="17" width="6" height="6" className="fill-line" />
      <rect x="28" y="17" width="6" height="6" className="fill-line" />
      <rect x="38" y="17" width="6" height="6" className="fill-accent" />
      <g data-build="">
        <rect x="24" y="42" width="110" height="16" className="fill-accent" />
        <rect x="24" y="66" width="170" height="4" className="fill-muted" />
        <rect x="24" y="76" width="140" height="4" className="fill-muted" />
        <rect x="24" y="86" width="155" height="4" className="fill-muted" />
        <rect x="24" y="100" width="60" height="20" className="stroke-fg" />
        <rect x="92" y="100" width="60" height="20" className="stroke-fg" />
        <rect x="160" y="100" width="56" height="20" className="fill-accent" />
      </g>
      <text x="168" y="56" className="fill-accent font-mono text-[14px]">
        &lt;/&gt;
      </text>
      <rect data-caret="" x="200" y="44" width="2" height="14" className="fill-fg" />
    </>
  );
}

function Ux() {
  const screens = [20, 95, 170];
  return (
    <>
      {screens.map(x => (
        <g key={x}>
          <rect x={x} y="22" width="50" height="96" className="stroke-line" />
          <rect x={x + 8} y="32" width="34" height="4" className="fill-muted" />
          <rect x={x + 8} y="42" width="24" height="4" className="fill-muted" />
          <rect data-btn="" x={x + 8} y="96" width="34" height="12" className="stroke-fg" />
        </g>
      ))}
      <path d="M74 70 H91 M86 65 L91 70 L86 75" className="stroke-accent" />
      <path d="M149 70 H166 M161 65 L166 70 L161 75" className="stroke-accent" />
      <path
        data-pointer=""
        d="M0 0 L0 16 L4 12 L7 19 L10 18 L7 11 L12 11 Z"
        className="fill-fg stroke-bg"
      />
    </>
  );
}

function Architecture() {
  return (
    <>
      <path data-flow="" d="M62 70 H98" className="stroke-accent" strokeDasharray="4 4" />
      <path
        data-flow=""
        d="M142 62 H160 V35 H178"
        className="stroke-accent"
        strokeDasharray="4 4"
      />
      <path
        data-flow=""
        d="M142 78 H160 V105 H178"
        className="stroke-accent"
        strokeDasharray="4 4"
      />
      {[
        [20, 55, 'ui'],
        [100, 55, 'api'],
        [180, 20, 'svc'],
        [180, 90, 'db'],
      ].map(([x, y, label]) => (
        <g key={label as string}>
          <rect
            data-node=""
            x={x}
            y={y}
            width="40"
            height="30"
            className="fill-bg stroke-fg"
          />
          <text
            x={(x as number) + 20}
            y={(y as number) + 19}
            textAnchor="middle"
            className="fill-fg font-mono text-[10px]"
          >
            {label}
          </text>
        </g>
      ))}
    </>
  );
}

function Ai() {
  const tasks = [30, 62, 94];
  return (
    <>
      <rect x="20" y="45" width="50" height="50" className="stroke-fg" />
      <path
        data-spark=""
        d="M45 56 L49 66 L59 70 L49 74 L45 84 L41 74 L31 70 L41 66 Z"
        className="fill-accent"
      />
      {tasks.map(y => (
        <g key={y}>
          <path data-beam="" d={`M70 70 L120 ${y + 8}`} className="stroke-accent" />
          <rect x="120" y={y} width="16" height="16" className="stroke-fg" />
          <path
            data-check=""
            d={`M123 ${y + 8} L127 ${y + 12} L133 ${y + 4}`}
            className="stroke-accent"
            strokeWidth="2"
          />
          <rect data-task="" x="146" y={y + 6} width="76" height="4" className="fill-muted" />
        </g>
      ))}
    </>
  );
}

const ART = { web: Web, ux: Ux, architecture: Architecture, ai: Ai };

const ACCENT = '#c38f6e';

function buildTimeline(kind: IllustrationKind, root: SVGSVGElement) {
  const q = gsap.utils.selector(root);
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6, paused: true });
  switch (kind) {
    case 'web':
      tl.from(q('[data-build] > *'), {
        scaleX: 0,
        transformOrigin: '0% 50%',
        duration: 0.45,
        stagger: 0.18,
        ease: 'power3.out',
      })
        .to(q('[data-caret]'), {
          opacity: 0,
          duration: 0.01,
          repeat: 5,
          yoyo: true,
          repeatDelay: 0.25,
        })
        .to(q('[data-build] > *'), { opacity: 0, duration: 0.3 });
      break;
    case 'ux': {
      const buttons = q('[data-btn]');
      const pointer = q('[data-pointer]');
      tl.set(pointer, { x: 10, y: 130 }).set(buttons, { clearProps: 'fill,stroke' });
      [40, 115, 190].forEach((x, i) => {
        tl.to(pointer, { x, y: 104, duration: 0.7, ease: 'power2.inOut' })
          .to(pointer, {
            scale: 0.8,
            transformOrigin: '0% 0%',
            duration: 0.1,
            yoyo: true,
            repeat: 1,
          })
          .set(buttons[i], { fill: ACCENT, stroke: ACCENT }, '<');
      });
      tl.to({}, { duration: 0.6 });
      break;
    }
    case 'architecture':
      tl.to(q('[data-flow]'), { strokeDashoffset: -32, duration: 2, ease: 'none' }, 0).to(
        q('[data-node]'),
        {
          fill: ACCENT,
          stroke: ACCENT,
          duration: 0.2,
          yoyo: true,
          repeat: 1,
          repeatDelay: 0.2,
          stagger: 0.45,
        },
        0,
      );
      break;
    case 'ai': {
      const beams = q('[data-beam]');
      const checks = q('[data-check]');
      const tasks = q('[data-task]');
      tl.set([...beams, ...checks], { drawSVG: 0 })
        .set(tasks, { clearProps: 'fill' })
        .fromTo(
          q('[data-spark]'),
          { rotate: 0 },
          { rotate: 90, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(2)' },
        );
      beams.forEach((beam, i) => {
        tl.to(beam, { drawSVG: '100%', duration: 0.35, ease: 'power2.in' })
          .to(checks[i], { drawSVG: '100%', duration: 0.3 })
          .set(tasks[i], { fill: ACCENT }, '<')
          .to(beam, { drawSVG: '100% 100%', duration: 0.3 });
      });
      tl.to({}, { duration: 0.8 });
      break;
    }
  }
  return tl;
}

export default function ServiceIllustration({ kind }: { kind: IllustrationKind }) {
  const scope = useRef<SVGSVGElement>(null);
  const Art = ART[kind];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        if (!scope.current) return;
        const tl = buildTimeline(kind, scope.current);
        const st = ScrollTrigger.create({
          trigger: scope.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: self => (self.isActive ? tl.play() : tl.pause()),
        });
        return () => st.kill();
      });
    },
    { scope },
  );

  return (
    <svg
      ref={scope}
      viewBox="0 0 240 140"
      aria-hidden="true"
      fill="none"
      strokeWidth="1.5"
      className="h-auto w-full max-w-[280px] overflow-visible"
    >
      <Art />
    </svg>
  );
}
