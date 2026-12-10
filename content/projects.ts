import type { Project, SectionContent } from '@/types';

export const workSection: SectionContent = {
  id: 'work',
  index: '08',
  kicker: 'selected projects',
  title: 'Selected work',
  highlight: 'work',
  note: 'scrolls sideways →',
};

export const projects: Project[] = [
  {
    title: 'ZHprivateTax',
    description:
      'ZHprivateTax is the online tax return of the Canton of Zurich. Private individuals use it to fill in and submit their tax declaration paperlessly, with a live provisional tax calculation. I worked on this project at Emineo AG.',
    stack: ['Angular', 'TypeScript'],
    image: '/assets/work/zhprivatetax.png',
    live: 'https://zhp.services.zh.ch/app/ZHprivateTax2025/#/demo/home',
  },
  {
    title: 'Motor Vehicle Premium Calculator',
    description:
      'The online premium calculator of Zurich Insurance for car insurance. Customers select their vehicle, enter the main driver and get their premium in a few guided steps, with the option to take out the policy directly online. I worked on this project at Zurich Insurance.',
    stack: ['Angular', 'Angular Material', 'NgRx Store', 'UI', 'Sitecore CMS'],
    image: '/assets/work/zurich-motor.png',
    live: 'https://www.zurich.ch/de/praemienrechner/autoversicherung-berechnen',
  },
  {
    title: 'SME Premium Calculator',
    description:
      'The premium calculator of Zurich Insurance for small and medium-sized businesses. Companies combine several insurance products, such as liability, property or cyber insurance, and calculate their premium online. I worked on this project at Zurich Insurance.',
    stack: ['Angular', 'Angular Material', 'NgRx Store', 'UI', 'Sitecore CMS'],
    image: '/assets/work/zurich-business.png',
    live: 'https://www.zurich.ch/de/praemienrechner/firmenkunden-versicherungen',
  },
  {
    title: 'Fine Calculator',
    description:
      'With the FineCalculator, you can calculate the fine for speeding. The project was created solely to test the SignalStore and is not intended for real-world use.',
    stack: ['Angular', 'daisyui', 'SignalStore'],
    image: '/assets/work/fineCalc.png',
    github: 'https://github.com/nihaadk/fine-calculator',
  },
  {
    title: 'HMI Dashboard',
    description:
      'The HMI used in Optimate provides a user-friendly interface for monitoring and controlling machinery and processes. It allows users to visualize and manage complex data and control functions in an intuitive way, enhancing efficiency and productivity. The system offers straightforward controls and real-time feedback, enabling quick adjustments and precise management.',
    stack: ['Angular.JS', 'WebSocket', 'UX/UI Design'],
    image: '/assets/work/hmi.png',
    live: 'https://www.hapa.ch/en/solutions/product/web-40-5d',
  },
  {
    title: 'Drittmeldung',
    description:
      'With Drittmeldepflicht.ch, small and medium-sized administrations, landlords, or property owners who do not have a property management system connected to sedex can electronically record tenant move-ins and move-outs. I worked as a frontend engineer on this project at Emineo AG.',
    stack: ['Angular', 'RxJS', 'Bootstrap', 'Angular Material'],
    image: '/assets/work/drittmeldung.png',
    live: 'https://Drittmeldung.ch/',
  },
];
