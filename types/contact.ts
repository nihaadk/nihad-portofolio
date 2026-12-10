export interface ContactContent {
  index: string;
  eyebrow: string;
  /** heading for screen readers */
  title: string;
  cta: { before: string; highlight: string };
  text: string;
  builtWith: string;
  backToTop: string;
}

export interface SocialSectionContent {
  id: string;
  title: string;
  intro: string;
}
