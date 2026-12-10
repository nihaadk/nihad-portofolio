import type { DiagramEdge, ProcessStep, SectionContent } from '@/types';

export const processSection: SectionContent = {
  id: 'process',
  index: '03',
  kicker: 'UX & product design — from problem to product',
  title: 'Design process',
  highlight: 'process',
  note: 'H2 · 6.5rem',
  intro:
    'Good software starts with understanding people. I combine UX methods with engineering, so ideas are validated early and shipped with confidence.',
};

export const processSteps: ProcessStep[] = [
  { id: 'discover', title: 'Discover', goal: 'Understand users and business goals' },
  { id: 'define', title: 'Define', goal: 'Frame the real problem' },
  { id: 'design', title: 'Design', goal: 'Explore, sketch and prototype', highlight: true },
  { id: 'build', title: 'Build', goal: 'Ship clean, accessible UI' },
  { id: 'test', title: 'Test', goal: 'Measure, learn, improve' },
];

export const processEdges: DiagramEdge[] = [
  { from: 'discover', to: 'define' },
  { from: 'define', to: 'design' },
  { from: 'design', to: 'build' },
  { from: 'build', to: 'test' },
  { from: 'test', to: 'design', label: 'iterate', dashed: true, arc: 70 },
];
