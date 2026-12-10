import type { ArchitectureNode, DiagramEdge, SectionContent } from '@/types';

export const architectureSection: SectionContent = {
  id: 'architecture',
  index: '04',
  kicker: 'Software architecture — how I structure systems',
  title: 'System design',
  highlight: 'design',
  note: 'architecture diagram below',
  intro:
    'From the browser to the database: I design clear layers with well-defined contracts, so systems stay maintainable, testable and easy to extend.',
};

export const architectureNodes: ArchitectureNode[] = [
  {
    id: 'users',
    layer: 'client',
    title: 'Users',
    tech: ['Browser', 'Mobile (Ionic)'],
    place: 'lg:col-start-1 lg:row-start-1',
  },
  {
    id: 'frontend',
    layer: 'presentation',
    title: 'Frontend',
    tech: ['Angular · NgRx', 'React · Next.js', 'TypeScript'],
    place: 'lg:col-start-2 lg:row-start-1',
    highlight: true,
  },
  {
    id: 'api',
    layer: 'interface',
    title: 'API / BFF',
    tech: ['REST · OpenAPI', 'WebSocket'],
    place: 'lg:col-start-3 lg:row-start-1',
  },
  {
    id: 'services',
    layer: 'domain',
    title: 'Services',
    tech: ['Java · Spring Boot', 'Node · NestJS'],
    place: 'lg:col-start-4 lg:row-start-1',
  },
  {
    id: 'design',
    layer: 'ui foundation',
    title: 'Design System',
    tech: ['Tokens', 'Components', 'Figma'],
    place: 'lg:col-start-1 lg:row-start-2',
  },
  {
    id: 'quality',
    layer: 'quality',
    title: 'CI/CD & Tests',
    tech: ['GitLab CI', 'Playwright e2e', 'Code reviews'],
    place: 'lg:col-start-2 lg:row-start-2',
  },
  {
    id: 'ai',
    layer: 'automation',
    title: 'AI Agents',
    tech: ['Claude', 'Workflows', 'Human in the loop'],
    place: 'lg:col-start-3 lg:row-start-2',
  },
  {
    id: 'data',
    layer: 'persistence',
    title: 'Data',
    tech: ['SQL database', 'Cache'],
    place: 'lg:col-start-4 lg:row-start-2',
  },
];

export const architectureEdges: DiagramEdge[] = [
  { from: 'users', to: 'frontend', label: 'https' },
  { from: 'frontend', to: 'api', label: 'rest / ws' },
  { from: 'api', to: 'services', label: 'calls' },
  { from: 'services', to: 'data', label: 'sql' },
  { from: 'design', to: 'frontend', label: 'tokens', dashed: true },
  { from: 'quality', to: 'frontend', label: 'tests', dashed: true },
  { from: 'ai', to: 'services', label: 'agents', dashed: true },
];
