import type { SectionContent, Service } from '@/types';

export const servicesSection: SectionContent = {
  id: 'services',
  index: '02',
  kicker: 'What I can do for you',
  title: 'What I do',
  highlight: 'do',
  note: 'H2 · 6.5rem',
};

export const services: Service[] = [
  {
    title: 'Web Development',
    description:
      'I build fast, maintainable and user-friendly web applications, from the first concept to production. Frontend is my core strength, backed by solid backend knowledge for end-to-end solutions.',
    illustration: 'web',
  },
  {
    title: 'UI/UX & Product Design',
    description:
      'I design intuitive interfaces and user flows with a strong focus on usability and product thinking. The result is a digital product that looks great, is easy to use and meets real user needs.',
    illustration: 'ux',
  },
  {
    title: 'Software Architecture & Integrations',
    description:
      'I design scalable, well-structured software architectures and connect them cleanly to APIs, third-party services and existing systems. Clear structures make your solution robust and future-proof.',
    illustration: 'architecture',
  },
  {
    title: 'AI Agents & Automation',
    description:
      'I build AI agents and automated workflows that take over repetitive tasks and speed up your processes. I integrate AI in a practical, transparent and controlled way, so you understand what it does and why.',
    illustration: 'ai',
  },
];
