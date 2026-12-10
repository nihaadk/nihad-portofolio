import type { AboutContent, Industry, SectionContent } from '@/types';

export const aboutSection: SectionContent = {
  id: 'about',
  index: '01',
  kicker: 'who I am',
  title: 'About me',
  highlight: 'me',
};

export const about: AboutContent = {
  lead: {
    highlight: '10+ years',
    text: 'of designing and building intuitive digital products — frontend-focused, backed by solid backend expertise.',
  },
  paragraphs: [
    'I am a Software Engineer based in Zurich, specialising in frontend development and user-centred interface design. I combine a strong sense for UX with clean, maintainable architecture, and I work across the full stack when a project needs it.',
    'I keep my skills current by continuously exploring new technologies. AI is part of my daily workflow to deliver faster — while I stay fully accountable for every line of code and every technical decision.',
  ],
  industriesTitle: 'Industries I have worked in',
};

export const industries: Industry[] = [
  {
    name: 'Insurance',
    description:
      'Customer- and business-facing web applications in a large, regulated enterprise environment.',
  },
  {
    name: 'Public sector',
    description:
      'Digital services for public administrations, such as electronic tenant registration and applications for social services.',
  },
  {
    name: 'Tax administration',
    description:
      'Applications for a cantonal tax office, where accuracy, clarity and data protection are essential.',
  },
  {
    name: 'Banking',
    description:
      'Web applications for the financial sector with high demands on security, reliability and usability.',
  },
  {
    name: 'Industrial machinery',
    description:
      'HMI dashboards to monitor and control machines and processes, with real-time feedback.',
  },
  {
    name: 'Postal & logistics',
    description:
      'Software engineering and project management for postal and logistics software.',
  },
];
