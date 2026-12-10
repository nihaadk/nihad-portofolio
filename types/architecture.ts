export interface ArchitectureNode {
  id: string;
  layer: string;
  title: string;
  tech: string[];
  /** grid placement on large screens (Tailwind classes) */
  place: string;
  highlight?: boolean;
}
