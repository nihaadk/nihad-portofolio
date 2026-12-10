'use client';

import { NAV_LINKS, NAV_SECTION_IDS } from '@/content/navigation';
import { useActiveSection } from '@/hooks/useActiveSection';
import { cn } from '@/lib/utils';

export default function Nav() {
  const active = useActiveSection(NAV_SECTION_IDS);
  return (
    <nav aria-label="Main" className="flex items-center gap-1">
      {NAV_LINKS.map(link => {
        const isActive = active === link.id;
        return (
          <a
            key={link.id}
            href={`#${link.id}`}
            aria-current={isActive ? 'true' : undefined}
            className={cn(
              'relative px-3.5 py-2 text-sm capitalize text-muted transition-colors hover:text-fg',
              isActive && 'text-fg',
            )}
          >
            {link.name}
            <span
              aria-hidden="true"
              className={cn(
                'absolute inset-x-0 -bottom-[17px] mx-auto h-0.5 w-6 bg-accent transition-opacity',
                isActive ? 'opacity-100' : 'opacity-0',
              )}
            />
          </a>
        );
      })}
    </nav>
  );
}
