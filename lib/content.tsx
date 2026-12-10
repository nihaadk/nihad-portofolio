import type { ReactElement } from 'react';
import {
  FaCss3,
  FaFigma,
  FaGithub,
  FaGitlab,
  FaHtml5,
  FaJava,
  FaJs,
  FaNodeJs,
  FaReact,
} from 'react-icons/fa';
import { FaMasksTheater } from 'react-icons/fa6';
import { IoLogoIonic } from 'react-icons/io';
import {
  SiAngular,
  SiClaude,
  SiNestjs,
  SiNextdotjs,
  SiNgrx,
  SiSitecore,
  SiSpringboot,
  SiStrapi,
  SiTypescript,
} from 'react-icons/si';

export type Stat = { number: number; text: string };

export const stats: Stat[] = [
  { number: 10, text: 'Years of experience' },
  { number: 12, text: 'Projects completed' },
  { number: 5, text: 'Technologies mastered' },
  { number: 2606, text: 'Code commits' },
];

export type Service = { number: string; title: string; description: string };

export const services: Service[] = [
  {
    number: '01',
    title: 'Web Development',
    description:
      'I build fast, maintainable and user-friendly web applications, from the first concept to production. Frontend is my core strength, backed by solid backend knowledge for end-to-end solutions.',
  },
  {
    number: '02',
    title: 'UI/UX & Product Design',
    description:
      'I design intuitive interfaces and user flows with a strong focus on usability and product thinking. The result is a digital product that looks great, is easy to use and meets real user needs.',
  },
  {
    number: '03',
    title: 'Software Architecture & Integrations',
    description:
      'I design scalable, well-structured software architectures and connect them cleanly to APIs, third-party services and existing systems. Clear structures make your solution robust and future-proof.',
  },
  {
    number: '04',
    title: 'AI Agents & Automation',
    description:
      'I build AI agents and automated workflows that take over repetitive tasks and speed up your processes. I integrate AI in a practical, transparent and controlled way, so you understand what it does and why.',
  },
];

export type Job = { company: string; url: string; position: string; duration: string };

export const experience = {
  title: 'My Experience',
  description:
    "I have worked on a variety of projects ranging from small websites to large web applications. I have more experience in frontend technologies and some in backend, but I'm always eager to learn more.",
  items: [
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
  ] satisfies Job[],
};

export type Skill = { name: string; url: string; icon: ReactElement };

export const skills = {
  title: 'My Skills',
  description:
    'I have experience with a variety of technologies and am always looking to learn more. I am proficient in both front-end and back-end development and have experience with a variety of tools and frameworks.',
  skillList: [
    {
      name: 'HTML',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
      icon: <FaHtml5 />,
    },
    {
      name: 'CSS',
      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
      icon: <FaCss3 />,
    },
    {
      name: 'JavaScript',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
      icon: <FaJs />,
    },
    {
      name: 'TypeScript',
      url: 'https://www.typescriptlang.org/',
      icon: <SiTypescript />,
    },
    {
      name: 'Angular',
      url: 'https://angular.dev/',
      icon: <SiAngular />,
    },
    { name: 'NgRx', url: 'https://ngrx.io/', icon: <SiNgrx /> },
    {
      name: 'Ionic',
      url: 'https://ionicframework.com/',
      icon: <IoLogoIonic />,
    },
    { name: 'React', url: 'https://react.dev/', icon: <FaReact /> },
    { name: 'Next.js', url: 'https://nextjs.org/', icon: <SiNextdotjs /> },
    { name: 'Node.js', url: 'https://nodejs.org/', icon: <FaNodeJs /> },
    { name: 'Nest.js', url: 'https://nestjs.com/', icon: <SiNestjs /> },
    { name: 'Java', url: 'https://www.java.com/', icon: <FaJava /> },
    {
      name: 'Spring Boot',
      url: 'https://spring.io/projects/spring-boot',
      icon: <SiSpringboot />,
    },
    {
      name: 'Sitecore CMS',
      url: 'https://www.sitecore.com/',
      icon: <SiSitecore />,
    },
    { name: 'Strapi CMS', url: 'https://strapi.io/', icon: <SiStrapi /> },
    {
      name: 'Playwright',
      url: 'https://playwright.dev/',
      icon: <FaMasksTheater />,
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      icon: <SiClaude />,
    },
    {
      name: 'Figma',
      url: 'https://www.figma.com/',
      icon: <FaFigma />,
    },
    { name: 'Github', url: 'https://github.com/', icon: <FaGithub /> },
    {
      name: 'GitLab',
      url: 'https://about.gitlab.com/',
      icon: <FaGitlab />,
    },
  ] satisfies Skill[],
};

export type Project = {
  index: string;
  title: string;
  description: string;
  stack: string[];
  image: string;
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    index: '01',
    title: 'ZHprivateTax',
    description:
      'ZHprivateTax is the online tax return of the Canton of Zurich. Private individuals use it to fill in and submit their tax declaration paperlessly, with a live provisional tax calculation. I worked on this project at Emineo AG.',
    stack: ['Angular', 'TypeScript'],
    image: '/assets/work/zhprivatetax.png',
    live: 'https://zhp.services.zh.ch/app/ZHprivateTax2025/#/demo/home',
  },
  {
    index: '02',
    title: 'Fine Calculator',
    description:
      'With the FineCalculator, you can calculate the fine for speeding. The project was created solely to test the SignalStore and is not intended for real-world use.',
    stack: ['Angular', 'daisyui', 'SignalStore'],
    image: '/assets/work/fineCalc.png',
    github: 'https://github.com/nihaadk/fine-calculator',
  },
  {
    index: '03',
    title: 'HMI Dashboard',
    description:
      'The HMI used in Optimate provides a user-friendly interface for monitoring and controlling machinery and processes. It allows users to visualize and manage complex data and control functions in an intuitive way, enhancing efficiency and productivity. The system offers straightforward controls and real-time feedback, enabling quick adjustments and precise management.',
    stack: ['Angular.JS', 'WebSocket', 'UX/UI Design'],
    image: '/assets/work/hmi.png',
    live: 'https://www.hapa.ch/en/solutions/product/web-40-5d',
  },
  {
    index: '04',
    title: 'Drittmeldung',
    description:
      'With Drittmeldepflicht.ch, small and medium-sized administrations, landlords, or property owners who do not have a property management system connected to sedex can electronically record tenant move-ins and move-outs. I worked as a frontend engineer on this project at Emineo AG.',
    stack: ['Angular', 'RxJS', 'Bootstrap', 'Angular Material'],
    image: '/assets/work/drittmeldung.png',
    live: 'https://Drittmeldung.ch/',
  },
];
