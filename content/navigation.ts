import type { NavItem } from '@/types';

export const NAV_LINKS: NavItem[] = [
  { name: 'home', id: 'home' },
  { name: 'about', id: 'about' },
  { name: 'services', id: 'services' },
  { name: 'process', id: 'process' },
  { name: 'resume', id: 'resume' },
  { name: 'work', id: 'work' },
  { name: 'contact', id: 'contact' },
];

export const NAV_SECTION_IDS = NAV_LINKS.map(link => link.id);
