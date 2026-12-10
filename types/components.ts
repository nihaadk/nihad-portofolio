import type { ReactNode, Ref } from 'react';
import type { DiagramEdge } from './diagram';
import type { IllustrationKind } from './illustration';
import type { Recommendation } from './recommendation';
import type { SectionContent } from './section';
import type { SketchMode } from './sketch';

export interface ClassNameProps {
  className?: string;
}

export interface SketchProps extends ClassNameProps {
  children: ReactNode;
  mode?: SketchMode;
  /** horizontal scroll tween that moves this sketch (pinned horizontal sections) */
  containerAnimation?: gsap.core.Animation | null;
  seed?: number;
}

export interface SectionHeadingProps extends ClassNameProps {
  content: SectionContent;
  /** id of the `<h2>`, used by `aria-labelledby` */
  titleId: string;
}

export interface SectionEyebrowProps extends ClassNameProps {
  index: string;
  children: ReactNode;
}

export interface SectionProps extends ClassNameProps {
  content: SectionContent;
  seed: number;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
  /** classes of the heading block, e.g. a smaller bottom margin */
  headingClassName?: string;
  /** content rendered after the sketched container, outside of it (e.g. a pinned track) */
  trailing?: ReactNode;
}

export interface ExternalLinkProps extends ClassNameProps {
  href: string;
  children: ReactNode;
  'aria-label'?: string;
}

export interface LinkButtonProps {
  href: string;
  label: string;
  icon: ReactNode;
}

export interface HireMeButtonProps extends ClassNameProps {
  /** show the arrow icon after the label */
  withIcon?: boolean;
}

export interface DiagramProps extends ClassNameProps {
  edges: DiagramEdge[];
  children: ReactNode;
  /** edges only render from this viewport width up */
  minWidth?: number;
}

export interface KeywordSketchProps extends ClassNameProps {
  /** accessible name of the drawing */
  label: string;
}

export interface ServiceIllustrationProps {
  kind: IllustrationKind;
}

export interface MarqueeBandProps extends ClassNameProps {
  words: string[];
  reverse?: boolean;
}

export interface CarouselControlsProps {
  index: number;
  count: number;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  /** id of the scroll container the buttons control */
  controls: string;
}

export interface RecommendationCardProps {
  recommendation: Recommendation;
  /** position in the list, for the slide label */
  index: number;
  count: number;
}
