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
import type { SectionContent, Skill } from '@/types';

export const skillsSection: SectionContent = {
  id: 'skills',
  index: '07',
  kicker: 'the toolbox',
  title: 'Tool box',
  highlight: 'box',
  intro:
    'I have experience with a variety of technologies and am always looking to learn more. I am proficient in both front-end and back-end development and have experience with a variety of tools and frameworks.',
};

export const skills: Skill[] = [
  { name: 'HTML', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML', icon: FaHtml5 },
  { name: 'CSS', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS', icon: FaCss3 },
  {
    name: 'JavaScript',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    icon: FaJs,
  },
  { name: 'TypeScript', url: 'https://www.typescriptlang.org/', icon: SiTypescript },
  { name: 'Angular', url: 'https://angular.dev/', icon: SiAngular },
  { name: 'NgRx', url: 'https://ngrx.io/', icon: SiNgrx },
  { name: 'Ionic', url: 'https://ionicframework.com/', icon: IoLogoIonic },
  { name: 'React', url: 'https://react.dev/', icon: FaReact },
  { name: 'Next.js', url: 'https://nextjs.org/', icon: SiNextdotjs },
  { name: 'Node.js', url: 'https://nodejs.org/', icon: FaNodeJs },
  { name: 'Nest.js', url: 'https://nestjs.com/', icon: SiNestjs },
  { name: 'Java', url: 'https://www.java.com/', icon: FaJava },
  { name: 'Spring Boot', url: 'https://spring.io/projects/spring-boot', icon: SiSpringboot },
  { name: 'Sitecore CMS', url: 'https://www.sitecore.com/', icon: SiSitecore },
  { name: 'Strapi CMS', url: 'https://strapi.io/', icon: SiStrapi },
  { name: 'Playwright', url: 'https://playwright.dev/', icon: FaMasksTheater },
  { name: 'Claude', url: 'https://claude.ai/', icon: SiClaude },
  { name: 'Figma', url: 'https://www.figma.com/', icon: FaFigma },
  { name: 'Github', url: 'https://github.com/', icon: FaGithub },
  { name: 'GitLab', url: 'https://about.gitlab.com/', icon: FaGitlab },
];
