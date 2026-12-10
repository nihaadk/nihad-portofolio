import type { ExternalLinkProps } from '@/types';

/** Link to another site, opened in a new tab without access to this page. */
export default function ExternalLink({
  href,
  children,
  className,
  ...rest
}: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      {children}
    </a>
  );
}
