import Diagram from '@/components/artifacts/Diagram';
import {
  architectureEdges,
  architectureNodes,
  architectureSection,
} from '@/content/architecture';
import { cn } from '@/lib/utils';
import Section from './Section';

export default function Architecture() {
  return (
    <Section content={architectureSection} seed={17}>
      <Diagram edges={architectureEdges}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-20 lg:gap-y-28">
          {architectureNodes.map(node => (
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
                {node.tech.map(tech => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Diagram>
    </Section>
  );
}
