import { ArrowUpRight } from 'lucide-react';
import { hero } from '@/content/hero';
import { MAILTO } from '@/content/site';
import { cn } from '@/lib/utils';
import type { HireMeButtonProps } from '@/types';

/** Primary call to action: opens a new email. */
export default function HireMeButton({ className, withIcon = false }: HireMeButtonProps) {
  return (
    <a href={MAILTO} className={cn('btn btn-accent', className)}>
      {hero.primaryCta}
      {withIcon && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
    </a>
  );
}
