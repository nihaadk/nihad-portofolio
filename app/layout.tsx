import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import CustomCursor from '@/components/CustomCursor';
import Header from '@/components/Header';
import { MAILTO, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from '@/content/site';
import { SOCIAL_PROFILES } from '@/content/socials';
import { COLORS } from '@/lib/theme';

const sans = Geist({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-geist',
});

const mono = Geist_Mono({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-geist-mono',
});

export const viewport: Viewport = {
  themeColor: COLORS.bg,
  colorScheme: 'dark',
};

/**
 * Hides sketch targets before hydration so they can be drawn first.
 * Skipped for reduced motion; removed again if the page never hydrates.
 */
const sketchBootScript = `(function(){try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var d=document.documentElement;d.classList.add('sk-js');setTimeout(function(){if(!window.__sketchReady)d.classList.remove('sk-js')},5000)}catch(e){}})()`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  keywords: [
    'Nihad Kerić',
    'Frontend Engineer Zurich',
    'Software Engineer Switzerland',
    'Angular',
    'NgRx',
    'TypeScript',
    'React',
    'Next.js',
    'Java',
    'Spring Boot',
    'Sitecore CMS',
    'Strapi CMS',
    'Playwright',
    'AI-assisted development',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: 'en_CH',
    firstName: 'Nihad',
    lastName: 'Kerić',
  },
  twitter: { card: 'summary_large_image', title: SITE_TITLE, description: SITE_DESCRIPTION },
  robots: { index: true, follow: true },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profile`,
      url: SITE_URL,
      mainEntity: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE_NAME,
      givenName: 'Nihad',
      familyName: 'Kerić',
      url: SITE_URL,
      image: `${SITE_URL}/assets/me.webp`,
      email: MAILTO,
      jobTitle: 'Software Engineer',
      description: SITE_DESCRIPTION,
      nationality: { '@type': 'Country', name: 'Slovenia' },
      homeLocation: {
        '@type': 'Place',
        address: { '@type': 'PostalAddress', addressLocality: 'Zurich', addressCountry: 'CH' },
      },
      worksFor: { '@type': 'Organization', name: 'Zurich Insurance' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Ljubljana' },
      knowsLanguage: ['Bosnian', 'Slovenian', 'English', 'German'],
      knowsAbout: [
        'Frontend Development',
        'Angular',
        'NgRx',
        'TypeScript',
        'JavaScript',
        'React',
        'Next.js',
        'Ionic',
        'NestJS',
        'Java',
        'Spring Boot',
        'Sitecore CMS',
        'Strapi CMS',
        'Playwright',
        'Claude',
        'AI-assisted development',
        'UI/UX Design',
        'Software Architecture',
      ],
      sameAs: SOCIAL_PROFILES,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: sketchBootScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only z-[60] bg-accent px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <CustomCursor />
      </body>
    </html>
  );
}
