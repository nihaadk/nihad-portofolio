import type { LinkButtonProps } from '@/types';
import ExternalLink from './ExternalLink';

/** Outlined button that links to another site. */
export default function LinkButton({ href, label, icon }: LinkButtonProps) {
  return (
    <ExternalLink href={href} className="btn btn-ghost">
      <span aria-hidden="true" className="text-base">
        {icon}
      </span>
      {label}
    </ExternalLink>
  );
}
