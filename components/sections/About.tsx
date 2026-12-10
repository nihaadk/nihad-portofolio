import Sketch from '@/components/sketch/Sketch';
import SectionHeading from './SectionHeading';

const INDUSTRIES = [
  {
    field: 'Insurance',
    what: 'Customer- and business-facing web applications in a large, regulated enterprise environment.',
  },
  {
    field: 'Public sector',
    what: 'Digital services for public administrations, such as electronic tenant registration and applications for social services.',
  },
  {
    field: 'Tax administration',
    what: 'Applications for a cantonal tax office, where accuracy, clarity and data protection are essential.',
  },
  {
    field: 'Banking',
    what: 'Web applications for the financial sector with high demands on security, reliability and usability.',
  },
  {
    field: 'Industrial machinery',
    what: 'HMI dashboards to monitor and control machines and processes, with real-time feedback.',
  },
  {
    field: 'Postal & logistics',
    what: 'Software engineering and project management for postal and logistics software.',
  },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24">
      <Sketch seed={7} className="container">
        <SectionHeading
          id="about-title"
          index="01"
          kicker="who I am"
          title="About me"
          highlight="me"
        />

        <div className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <p
              data-sketch="text"
              className="text-2xl font-medium leading-snug tracking-tight sm:text-3xl"
            >
              <span className="text-accent">10+ years</span> of designing and building
              intuitive digital products — frontend-focused, backed by solid backend expertise.
            </p>
            <p data-sketch="text" className="text-lg text-muted">
              I am a Software Engineer based in Zurich, specialising in frontend development
              and user-centred interface design. I combine a strong sense for UX with clean,
              maintainable architecture, and I work across the full stack when a project needs
              it.
            </p>
            <p data-sketch="text" className="text-lg text-muted">
              I keep my skills current by continuously exploring new technologies. AI is part
              of my daily workflow to deliver faster — while I stay fully accountable for every
              line of code and every technical decision.
            </p>
          </div>

          <div className="lg:col-span-7">
            <h3 className="eyebrow mb-6">Industries I have worked in</h3>
            <ul className="border-t border-line">
              {INDUSTRIES.map((item, i) => (
                <li
                  key={item.field}
                  data-sketch="line"
                  className="grid gap-2 border-b border-line py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] sm:gap-8"
                >
                  <p className="flex items-baseline gap-3 text-xl font-semibold tracking-tight">
                    <span className="font-mono text-xs text-accent">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {item.field}
                  </p>
                  <p className="text-muted">{item.what}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Sketch>
    </section>
  );
}
