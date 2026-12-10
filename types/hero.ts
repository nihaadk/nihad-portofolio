export interface HeroContent {
  eyebrow: string;
  name: string;
  /** text read by screen readers before the name */
  greeting: string;
  /** accessible label of the drawn keywords */
  keywords: string;
  primaryCta: string;
  secondaryCta: { label: string; href: string };
}
