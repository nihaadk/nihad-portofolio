export interface ProcessStep {
  id: string;
  title: string;
  goal: string;
  /** shown as a filled accent card */
  highlight?: boolean;
}
