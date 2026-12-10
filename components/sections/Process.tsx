import Sketch from '@/components/sketch/Sketch';
import Diagram, { type DiagramEdge } from '@/components/artifacts/Diagram';
import SectionHeading from './SectionHeading';
import { cn } from '@/lib/utils';

const steps = [
  {
    id: 'discover',
    title: 'Discover',
    goal: 'Understand users and business goals',
  },
  {
    id: 'define',
    title: 'Define',
    goal: 'Frame the real problem',
  },
  {
    id: 'design',
    title: 'Design',
    goal: 'Explore, sketch and prototype',
  },
  {
    id: 'build',
    title: 'Build',
    goal: 'Ship clean, accessible UI',
  },
  {
    id: 'test',
    title: 'Test',
    goal: 'Measure, learn, improve',
  },
];

const edges: DiagramEdge[] = [
  { from: 'discover', to: 'define' },
  { from: 'define', to: 'design' },
  { from: 'design', to: 'build' },
  { from: 'build', to: 'test' },
  { from: 'test', to: 'design', label: 'iterate', dashed: true, arc: 70 },
];

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="relative py-24">
      <Sketch seed={13} className="container">
        <SectionHeading
          id="process-title"
          index="03"
          kicker="UX & product design — from problem to product"
          title="Design process"
          highlight="process"
          note="H2 · 6.5rem"
        />
        <p data-sketch="text" className="mb-16 max-w-2xl text-lg text-muted">
          Good software starts with understanding people. I combine UX methods with
          engineering, so ideas are validated early and shipped with confidence.
        </p>

        <Diagram edges={edges} className="lg:pt-24">
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-10">
            {steps.map((step, i) => (
              <li key={step.id} className="flex flex-col gap-3">
                <div
                  data-node={step.id}
                  data-sketch="box"
                  data-note={i === 0 ? 'user flow · 5 steps' : undefined}
                  className={cn(
                    'card relative p-5',
                    i === 2 && 'border-accent bg-accent text-bg',
                  )}
                >
                  <span
                    className={cn(
                      'font-mono text-xs',
                      i === 2 ? 'text-bg/75' : 'text-accent',
                    )}
                  >
                    0{i + 1}
                  </span>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">{step.title}</h3>
                  <p className={cn('mt-1 text-sm', i === 2 ? 'text-bg/75' : 'text-muted')}>
                    {step.goal}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Diagram>
      </Sketch>
    </section>
  );
}
