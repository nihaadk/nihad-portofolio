import { FaGithub, FaLinkedin, FaXing } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiStackblitz } from 'react-icons/si';
import type { SocialProfile, SocialSectionContent } from '@/types';

export const socialSection: SocialSectionContent = {
  id: 'social',
  title: "Let's connect",
  intro: "Let's connect and exchange knowledge.",
};

export const socials: SocialProfile[] = [
  { name: 'GitHub', handle: '@nihaadk', url: 'https://github.com/nihaadk', icon: FaGithub },
  {
    name: 'LinkedIn',
    handle: 'in/nihkrc',
    url: 'https://www.linkedin.com/in/nihkrc/',
    icon: FaLinkedin,
  },
  {
    name: 'StackBlitz',
    handle: '@nihaadk',
    url: 'https://stackblitz.com/@nihaadk',
    icon: SiStackblitz,
  },
  { name: 'X', handle: '@n1hkrc', url: 'https://x.com/n1hkrc', icon: FaXTwitter },
  {
    name: 'Xing',
    handle: 'Nihad_Keric',
    url: 'https://www.xing.com/profile/Nihad_Keric',
    icon: FaXing,
  },
];

/** Profile URLs for the structured data (JSON-LD). */
export const SOCIAL_PROFILES = socials.map(social => social.url);
