import { MOTION_REDUCED } from '@/lib/gsap';

/** Scrolls to a section and puts its id into the URL, without adding a history entry. */
export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduced = window.matchMedia(MOTION_REDUCED).matches;
  target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  history.replaceState(null, '', `#${id}`);
}
