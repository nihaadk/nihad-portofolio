import Diagram from '@/components/artifacts/Diagram';
import { processEdges, processSection, processSteps } from '@/content/process';
import { formatIndex } from '@/lib/format';
import { cn } from '@/lib/utils';
import Section from './Section';

export default function Process() {
  return (
    <Section content={processSection} seed={13}>
      <Diagram edges={processEdges} className="lg:pt-24">
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-10">
          {processSteps.map((step, i) => (
            <li key={step.id} className="flex flex-col gap-3">
              <div
                data-node={step.id}
                data-sketch="box"
                data-note={i === 0 ? `user flow · ${processSteps.length} steps` : undefined}
                className={cn(
                  'card relative p-5',
                  step.highlight && 'border-accent bg-accent text-bg',
                )}
              >
                <span
                  className={cn(
                    'font-mono text-xs',
                    step.highlight ? 'text-bg/75' : 'text-accent',
                  )}
                >
                  {formatIndex(i)}
                </span>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{step.title}</h3>
                <p
                  className={cn('mt-1 text-sm', step.highlight ? 'text-bg/75' : 'text-muted')}
                >
                  {step.goal}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Diagram>
    </Section>
  );
}
