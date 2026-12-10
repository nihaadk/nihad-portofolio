/** Site-wide constants: URLs, SEO texts and contact. */
export const SITE_URL = 'https://nihad-portofolio.vercel.app';
export const CONTACT_EMAIL = 'nihadkeric@gmail.com';
export const SITE_NAME = 'Nihad Kerić';
export const SITE_TITLE = 'Nihad Kerić - Software Engineer in Zurich';
export const SITE_DESCRIPTION =
  'Nihad Kerić is a Software Engineer in Zurich, Switzerland with over 10 years of experience, specialising in frontend development with solid backend knowledge. Uses AI to develop faster while fully understanding the code.';

export const MAILTO = `mailto:${CONTACT_EMAIL}`;

/** mailto link with a prefilled subject */
export const mailtoWithSubject = (subject: string) =>
  `${MAILTO}?subject=${encodeURIComponent(subject)}`;
