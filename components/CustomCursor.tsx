'use client';

import { useRef } from 'react';
import { useMotion } from '@/hooks/useMotion';
import { gsap, MOTION_OK } from '@/lib/gsap';
import { COLORS } from '@/lib/theme';

const INTERACTIVE = 'a, button, [role="button"], label, summary';

/*
  Angular custom cursor: a light square that sits exactly on the pointer and a
  accent frame that trails behind. Over links and buttons the frame turns into
  a larger light diamond. Only for mouse users without reduced motion.
*/
export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);

  useMotion(
    () => {
      const root = document.documentElement;
      root.classList.add('has-cursor');
      gsap.set([dot.current, frame.current], { xPercent: -50, yPercent: -50, autoAlpha: 0 });

      const dotX = gsap.quickTo(dot.current, 'x', { duration: 0.06, ease: 'power3' });
      const dotY = gsap.quickTo(dot.current, 'y', { duration: 0.06, ease: 'power3' });
      const frameX = gsap.quickTo(frame.current, 'x', { duration: 0.35, ease: 'power3' });
      const frameY = gsap.quickTo(frame.current, 'y', { duration: 0.35, ease: 'power3' });

      let visible = false;
      let hovering = false;

      const move = (e: PointerEvent) => {
        if (!visible) {
          gsap.set([dot.current, frame.current], { x: e.clientX, y: e.clientY });
          gsap.to([dot.current, frame.current], { autoAlpha: 1, duration: 0.2 });
          visible = true;
        }
        dotX(e.clientX);
        dotY(e.clientY);
        frameX(e.clientX);
        frameY(e.clientY);
      };

      const over = (e: PointerEvent) => {
        const target = e.target instanceof Element ? e.target.closest(INTERACTIVE) : null;
        if (Boolean(target) === hovering) return;
        hovering = Boolean(target);
        gsap.to(frame.current, {
          scale: hovering ? 1.6 : 1,
          rotate: hovering ? 45 : 0,
          borderColor: hovering ? COLORS.fg : COLORS.accent,
          duration: 0.3,
          ease: 'power3.out',
        });
        gsap.to(dot.current, { scale: hovering ? 0 : 1, duration: 0.2 });
      };

      const down = () =>
        gsap.to(frame.current, { scale: hovering ? 1.2 : 0.7, duration: 0.15 });
      const up = () => gsap.to(frame.current, { scale: hovering ? 1.6 : 1, duration: 0.25 });
      const leave = () => {
        gsap.to([dot.current, frame.current], { autoAlpha: 0, duration: 0.2 });
        visible = false;
      };

      window.addEventListener('pointermove', move);
      document.addEventListener('pointerover', over);
      window.addEventListener('pointerdown', down);
      window.addEventListener('pointerup', up);
      document.documentElement.addEventListener('pointerleave', leave);

      return () => {
        root.classList.remove('has-cursor');
        window.removeEventListener('pointermove', move);
        document.removeEventListener('pointerover', over);
        window.removeEventListener('pointerdown', down);
        window.removeEventListener('pointerup', up);
        document.documentElement.removeEventListener('pointerleave', leave);
      };
    },
    { query: `(pointer: fine) and ${MOTION_OK}` },
  );

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      <div
        ref={frame}
        className="invisible fixed left-0 top-0 h-8 w-8 border-[1.5px] border-accent"
      />
      <div ref={dot} className="invisible fixed left-0 top-0 h-1.5 w-1.5 bg-fg" />
    </div>
  );
}
