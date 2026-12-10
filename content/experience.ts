import type { Job, SectionContent } from '@/types';

export const experienceSection: SectionContent = {
  id: 'resume',
  index: '05',
  kicker: 'where I have been',
  title: 'Experience',
  highlight: 'Experience',
  note: 'timeline · newest first',
  intro:
    "I have worked on a variety of projects ranging from small websites to large web applications. I have more experience in frontend technologies and some in backend, but I'm always eager to learn more.",
};

export const jobs: Job[] = [
  {
    company: 'Zurich Insurance',
    url: 'https://www.zurich.ch',
    position: 'Senior Software Engineer',
    duration: '2025 - Present',
  },
  {
    company: 'Emineo AG',
    url: 'https://www.emineo.ch',
    position: 'Senior Frontend Engineer',
    duration: '2023 - 2025',
  },
  {
    company: 'Emineo AG',
    url: 'https://www.emineo.ch',
    position: 'Frontend Engineer',
    duration: '2019 - 2023',
  },
  {
    company: 'Hapa AG - Coesia Group',
    url: 'https://www.hapa.ch',
    position: 'Frontend Engineer',
    duration: '2017 - 2019',
  },
  {
    company: 'Slovenia Post',
    url: 'https://www.epps.si/',
    position: 'Project Manager',
    duration: '2017',
  },
  {
    company: 'Slovenia Post',
    url: 'https://www.epps.si/',
    position: 'Software Engineer',
    duration: '2015 - 2017',
  },
];
