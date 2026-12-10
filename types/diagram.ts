/** A connector between two `data-node` elements of a Diagram. */
export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  /** draw the edge as an arc above the nodes (for loops back), in px */
  arc?: number;
}

/** An edge after layout: SVG path data plus where its label goes. */
export interface DrawnEdge {
  d: string;
  head: string;
  label?: string;
  lx: number;
  ly: number;
  dashed?: boolean;
}
