import Sketch from '@/components/sketch/Sketch';
import Diagram, { type DiagramEdge } from '@/components/artifacts/Diagram';
import SectionHeading from './SectionHeading';
import { cn } from '@/lib/utils';

type Node = {
  id: string;
  layer: string;
  title: string;
  tech: string[];
  place: string;
  highlight?: boolean;
};

const nodes: Node[] = [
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

const edges: DiagramEdge[] = [
  { from: 'users', to: 'frontend', label: 'https' },
  { from: 'frontend', to: 'api', label: 'rest / ws' },
  { from: 'api', to: 'services', label: 'calls' },
  { from: 'services', to: 'data', label: 'sql' },
  { from: 'design', to: 'frontend', label: 'tokens', dashed: true },
  { from: 'quality', to: 'frontend', label: 'tests', dashed: true },
  { from: 'ai', to: 'services', label: 'agents', dashed: true },
];

export default function Architecture() {
  return (
    <section id="architecture" aria-labelledby="architecture-title" className="relative py-24">
      <Sketch seed={17} className="container">
        <SectionHeading
          id="architecture-title"
          index="04"
          kicker="Software architecture — how I structure systems"
          title="System design"
          highlight="design"
          note="architecture diagram below"
        />
        <p data-sketch="text" className="mb-16 max-w-2xl text-lg text-muted">
          From the browser to the database: I design clear layers with well-defined contracts,
          so systems stay maintainable, testable and easy to extend.
        </p>

        <Diagram edges={edges}>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-20 lg:gap-y-28">
            {nodes.map(node => (
              <li
                key={node.id}
                data-node={node.id}
                data-sketch="box"
                className={cn(
                  'card relative bg-bg p-5',
                  node.place,
                  node.highlight && 'border-accent',
                )}
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  {node.layer}
                </span>
                <h3 className="mt-1 text-xl font-semibold tracking-tight">{node.title}</h3>
                <ul className="mt-3 space-y-1 font-mono text-[12.5px] text-muted">
                  {node.tech.map(t => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Diagram>
      </Sketch>
    </section>
  );
}
