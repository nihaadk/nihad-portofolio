'use client';

import { LINKS } from '@/utils/nav.util';
import { useActiveSection } from '@/hooks/useActiveSection';
import { cn } from '@/lib/utils';

const Nav = () => {
  const active = useActiveSection(LINKS.map(l => l.id));
  return (
    <nav aria-label="Main" className="flex items-center gap-1">
      {LINKS.map(link => (
        <a
          key={link.id}
          href={`#${link.id}`}
          aria-current={active === link.id ? 'true' : undefined}
          className={cn(
            'relative px-3.5 py-2 text-sm capitalize text-muted transition-colors hover:text-fg',
            active === link.id && 'text-fg',
          )}
        >
          {link.name}
          <span
            aria-hidden="true"
            className={cn(
              'absolute inset-x-0 -bottom-[17px] mx-auto h-0.5 w-6 bg-accent transition-opacity',
              active === link.id ? 'opacity-100' : 'opacity-0',
            )}
          />
        </a>
      ))}
    </nav>
  );
};

export default Nav;
