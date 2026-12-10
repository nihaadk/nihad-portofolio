/** Heading data shared by every content section. */
export interface SectionContent {
  /** anchor id of the `<section>` */
  id: string;
  /** running number shown in the eyebrow, e.g. "02" */
  index: string;
  kicker: string;
  title: string;
  /** word of the title that gets the accent colour */
  highlight?: string;
  /** annotation shown next to the wireframe of the title */
  note?: string;
  /** short paragraph below the title */
  intro?: string;
}
