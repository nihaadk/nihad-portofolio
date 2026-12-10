import type { ReactElement } from 'react';
import { FaGithub, FaLinkedin, FaXing } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiStackblitz } from 'react-icons/si';

export type Social = { name: string; handle: string; url: string; icon: ReactElement };

export const socials: Social[] = [
  {
    name: 'GitHub',
    handle: '@nihaadk',
    url: 'https://github.com/nihaadk',
    icon: <FaGithub />,
  },
  {
    name: 'LinkedIn',
    handle: 'in/nihkrc',
    url: 'https://www.linkedin.com/in/nihkrc/',
    icon: <FaLinkedin />,
  },
  {
    name: 'StackBlitz',
    handle: '@nihaadk',
    url: 'https://stackblitz.com/@nihaadk',
    icon: <SiStackblitz />,
  },
  { name: 'X', handle: '@n1hkrc', url: 'https://x.com/n1hkrc', icon: <FaXTwitter /> },
  {
    name: 'Xing',
    handle: 'Nihad_Keric',
    url: 'https://www.xing.com/profile/Nihad_Keric',
    icon: <FaXing />,
  },
];
