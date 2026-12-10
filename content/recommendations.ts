import type { Recommendation, SectionContent } from '@/types';

export const recommendationsSection: SectionContent = {
  id: 'recommendations',
  index: '06',
  kicker: 'what colleagues say',
  title: 'Recommendations',
  highlight: 'Recommendations',
  intro: 'Recommendations from people I have worked with, as published on LinkedIn.',
};

/** All recommendations on Nihad's LinkedIn profile. */
export const RECOMMENDATIONS_URL =
  'https://www.linkedin.com/in/nihkrc/details/recommendations/';

/** LinkedIn people search for a name, until the exact profile URL is known. */
const linkedInSearch = (name: string) =>
  `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(name)}`;

export const recommendations: Recommendation[] = [
  {
    name: 'Daniel Wiczynski',
    url: 'https://www.linkedin.com/in/danielwiczynski/',
    headline:
      'Value driven Enterprise Architect with strong Leadership capabilities; Technology Management',
    relation: 'Was senior to Nihad but didn’t manage him directly',
    date: 'December 7, 2026',
    text: [
      'I had the pleasure of working with Nihad on a PoC and prototype for a Micro-Frontend portal architecture, evaluating and integrating different frameworks. He consistently brought strong ideas and pragmatic solution approaches to our architecture discussions, and I particularly appreciated how openly he received feedback and translated it into tangible results.',
      'Nihad stays up to date with the latest developments in web technologies and combines this with a clear commitment to clean, maintainable code. His collaborative mindset, positive attitude, and professionalism made every exchange productive. I would happily recommend him to any team working on modern frontend architectures.',
    ],
  },
  {
    name: 'Oliver Gepp',
    url: 'https://www.linkedin.com/in/olivergepp/',
    headline:
      'Principal Mobile Architect at Zühlke | People Lead | Building Peoplelane & Ondira',
    relation: 'Worked with Nihad at different companies',
    date: 'November 2, 2026',
    text: [
      'I had the pleasure of working with Nihad on topics such as software architecture, clean code, and software engineering best practices.',
      'Nihad is not only a skilled software engineer but also a genuinely great person to work with. He is helpful, open-minded, and always willing to exchange ideas and discuss different approaches.',
      'He stays up to date with the latest developments in web technologies and is genuinely passionate about software engineering, investing a lot of his personal time in exploring new technologies and continuously improving his skills.',
      'I particularly appreciated his positive attitude, collaborative mindset, and commitment to writing clean, maintainable, and high-quality software.',
      'It was a pleasure working with Nihad, and I would happily recommend him to any team!',
    ],
  },
  {
    name: 'Ziad Nasser',
    url: 'https://www.linkedin.com/in/ziad-nasser-34171197/',
    headline: 'Senior IT Architect at Guidewire Software',
    relation: 'Worked with Nihad at different companies',
    date: 'June 29, 2026',
    text: [
      'It was a pleasure collaborating with Nihad on our recent integration project. He brings a strong technical mindset and a highly collaborative approach to software architecture discussions. Our teamwork made it easy to align on solid decisions, and I truly appreciated his professionalism throughout the project. I wish him continued success!',
    ],
  },
  {
    name: 'Pascal Sommerauer',
    url: 'https://www.linkedin.com/in/pascalwacker/',
    headline: 'Software Engineer (ETH Zürich) | Co-Founder & CTO at Medison',
    relation: 'Worked with Nihad on the same team',
    date: 'May 7, 2025',
    text: [
      'As a Backend Developer, I had the pleasure of working alongside Nihad as a Senior Frontend Engineer. From day one, I appreciated his straightforward approach and solution-oriented mindset. Whether it was aligning on APIs, optimizing performance, or rolling out new features, he consistently found pragmatic solutions that seamlessly bridged our backend and frontend worlds.',
      'His deep expertise in Angular shines through in every project. Nihad tackles complex requirements with elegant implementations, designs scalable, maintainable architectures through clear module boundaries, robust state management, and sensible data store strategies.',
      'On top of that, Nihad has an exceptional eye for detail. Fine-tuned and reusable UI components, built-in accessibility, and pixel-perfect interactions are second nature to him. The end result is an application that’s not only rock-solid under the hood but also a delight for end users.',
      'I value Nihad not only as a top-tier Angular specialist but also as a dependable team player who shares knowledge generously and collaborates to find the best possible solution. I wholeheartedly recommend him to any organization seeking a front-end engineer who delivers both quality and innovation.',
    ],
  },
  {
    name: 'Thierry Nischelwitzer',
    url: 'https://www.linkedin.com/in/thierry-nischelwitzer-3400a048/',
    headline: 'Senior Frontend Software Engineer bei emineo AG',
    relation: 'Managed Nihad directly',
    date: 'March 19, 2025',
    text: [
      'I had the pleasure of working alongside Nihad, an exceptionally talented Senior Frontend Software Engineer, whose extensive expertise has been nothing short of inspiring. Throughout our collaboration, his knowledge across various technologies consistently kept me impressed and reassured that we were always ahead of the curve.',
      'Nihad is not only highly skilled but also a wonderful team player who brings positivity and energy to every project he touches. His ability to share knowledge generously with peers makes him an invaluable asset in any team setting. He developed a comprehensive Angular course from the ground up—something I know has benefited many.',
      "Communication is key in our line of work, and Nihad's communicative nature made working together seamless and enjoyable. Whether brainstorming ideas or solving complex problems, his input was always insightful and appreciated. Beyond his professional acumen, he have a wonderful sense of humor that lightens the mood and makes even challenging projects more fun.",
      'In summary, having Nihad on board is a true privilege. I highly recommend him as an outstanding software engineer who not only excels technically but also uplifts those around him.',
    ],
  },
  {
    name: 'Erich Schär',
    url: 'https://www.linkedin.com/in/erich-schaer/',
    headline:
      'Software Engineer mit 17 Jahren Erfahrung | Java, Spring Boot | Inhaber Akmentics GmbH',
    relation: 'Worked with Nihad on the same team',
    date: 'January 5, 2025',
    text: [
      'Nihad is an experienced front end engineer with a very broad knowledge base, which he always keeps up to date and is happy to actively share with his colleagues. For example, he organized and ran an Angular training at emineo. In the training he interactively taught Angular basics, and the participants were able to directly apply and deepen the material in exercise blocks.',
      'Nihad is a hard-working and committed colleague, who aims for high quality solutions. He has an eye for a consistent user experience. In addition, because of his open and communicative personality, working with Nihad is always a joy.',
    ],
  },
  {
    name: 'Tobias Stern',
    url: 'https://www.linkedin.com/in/tobias-stern/',
    headline: 'UX Advocate - Working for a better tomorrow',
    relation: 'Worked with Nihad on the same team',
    date: 'February 5, 2023',
    text: [
      'Nihad was crucial to the team and contributed significantly to the success of the project and company. Proactive, ambitious, committed and broad minded perfectionist. I would recommend him for any problem that requires the very best in web development execution. He has an easiness to build interpersonal relations with others. Definitely worth recommending.',
    ],
  },
  {
    name: 'Oliver Trüssel',
    url: 'https://www.linkedin.com/in/olivertruessel/',
    headline: 'Digital Expert Government bei der Stadt Zürich, Organisation und Informatik',
    relation: 'Worked with Nihad on the same team',
    date: 'November 15, 2022',
    text: [
      'Nihad is a very interested, inspiring, dedicated and communicative developer with an exceptionally open mindset. His vision goes beyond the box, which makes him an excellent team player in multidisciplinary teams. For me as a UX designer, it was very empowering to work with Nihad. Thanks for that!',
    ],
  },
  {
    name: 'Roman Niederhauser',
    url: 'https://www.linkedin.com/in/roman-niederhauser-911564116/',
    headline:
      'Senior ICT Business Engineer | MAS Business Engineering | BSc Business Administration (Finance & Banking)',
    relation: 'Reported to Nihad directly',
    date: 'August 12, 2022',
    text: [
      'As a Business Analyst or Product Owner you wish to work with a Frontend Software Engineer like Nihad. He is communicative and shares his opinion regarding specifications or storys to be more effective. He is a real team player and helps other developers to improve their skills.\nThank you Nihad, it was a pleasure to work with you!',
    ],
  },
  {
    name: 'Emre Öztürk',
    url: 'https://www.linkedin.com/in/emre-%C3%B6zt%C3%BCrk-883b41124/',
    headline:
      'Software Engineer | Frontend | UI/UX | Software Architecture | Test Automation | Digital Transformation | Technical Consulting',
    relation: 'Worked with Nihad on the same team',
    date: 'February 26, 2020',
    text: [
      'Nihad is a passionate frontend engineer with wide experiences in different frontend frameworks like Angular or Vue.js. He is a great teamplayer with a high sense of humour. It was always fun to work with Nihad',
    ],
  },
  {
    name: 'Jean-Luc Devenoge',
    url: 'https://www.linkedin.com/in/jean-luc-devenoge-90216554/',
    headline: 'Director, Executive Board Member bei Celsio',
    relation: 'Managed Nihad directly',
    date: 'September 18, 2019',
    text: [
      'Nihad has a open, creative and fast mindset.\nHe work precisely and like to explore new way.\nAll the time ready to help and find solutions.\nAlso his attitude to be perfect was a great plus for us.',
      'You made a great job!',
    ],
  },
  {
    name: 'James Freer',
    url: 'https://www.linkedin.com/in/jamesfreer/',
    headline: 'Head of Market Development at Coesia S.p.A.',
    relation: 'Worked with Nihad on the same team',
    date: 'June 3, 2019',
    text: [
      'Fast, creative, crisp UI and UX and great skills. Nihad was a great asset in our team and we wish him the best for his future. Nihad, thanks, James',
    ],
  },
  {
    name: 'Casey Amos',
    url: 'https://www.linkedin.com/in/casey-amos/',
    headline: 'Technical Program Manager at Cimpress Technology',
    relation: 'Worked with Nihad on the same team',
    date: 'April 9, 2019',
    text: [
      'I really enjoyed my time working together with Nihad. His personality ideas and energy that he brought to Hapa were very much appreciated. Although I did not work daily with him, my engagements with him were always positive. He has a willingness to help and followed things through to completion. I wish him the best for the future.',
    ],
  },
  {
    name: 'Michael Schöb',
    url: 'https://www.linkedin.com/in/michaelschoeb/',
    headline:
      'Product Owner Microsoft 365 @ HUBER+SUHNER | Empowering Modern Work & Digital Collaboration with M365, AI, Copilot & Power Platform',
    relation: 'Worked with Nihad on the same team',
    date: 'March 3, 2019',
    text: [
      'It was always a pleasure to work together with Nihad. Nihad is is an open minded person, and always available open to help you. Or short: Nihad is a person you like to work with!\nFrom job point of view Nihad is solution-oriented and finds innovative solutions even for problems where he is not the specialist for within a short time.',
    ],
  },
  {
    name: 'Miso Eletic',
    url: 'https://www.linkedin.com/in/misoeletic/',
    headline: 'Supervisor Agent Management Healthcare bei Hapa AG - B.Sc. in Betriebsökonomie',
    relation: 'Worked with Nihad on the same team',
    date: 'February 26, 2019',
    text: [
      'Nihad proved to be a terrific person to work with. He is always punctual, his knowledge is vast and extensive. Nihad is extremely enthusiastic about his work which is infectious. Give him the really challenging tasks, the ones that everyone else is struggling with, and he will get them done. Nihad always maintains very good relation with co-workers and clients. He is an asset to any business.',
    ],
  },
  {
    name: 'Antonio Prišćan',
    url: 'https://www.linkedin.com/in/apriscan/',
    headline: 'Project Manager',
    relation: 'Worked with Nihad at different companies',
    date: 'July 19, 2018',
    text: [
      'In my short cooperation with Nihad I saw the will to learn and the ability to quickly put the acquired knowledge into perspective, using it to make good decisions and harvest the benefits of its outcomes.',
    ],
  },
  {
    name: 'Aleksandar Markelic',
    url: linkedInSearch('Aleksandar Markelic'),
    headline: 'Rail Standardisation Advocate',
    relation: 'Worked with Nihad on different teams',
    date: 'December 19, 2017',
    text: [
      'Nihad was always proactively interested to improve IT infrastructure.\nHelpful and friendly, he was a pleasure to work with!',
    ],
  },
  {
    name: 'Maruša Dodič',
    url: 'https://www.linkedin.com/in/marusa-dodic/',
    headline: 'Commercial Transformation Program Manager at A1',
    relation: 'Worked with Nihad on the same team',
    date: 'December 18, 2017',
    text: [
      'I had the pleasure of working with Nihad for a few years in EPPS; we were even in the same office for a little over a year. Nihad is a creative and efficient co-worker, with many interesting ideas that speed up the work process. He continuously develops his knowledge and is a big fan of different learning courses in his field of expertise. He has a great sense of humour and is missed at every coffee break.',
    ],
  },
];
