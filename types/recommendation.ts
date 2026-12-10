/** A LinkedIn recommendation, quoted word for word. */
export interface Recommendation {
  name: string;
  /** LinkedIn profile (or search) URL of the person */
  url: string;
  /** the person's LinkedIn headline */
  headline: string;
  /** how the person worked with Nihad */
  relation: string;
  /** date of the recommendation, as shown on LinkedIn */
  date: string;
  /** the recommendation text, one entry per paragraph (`\n` keeps a line break) */
  text: string[];
}
