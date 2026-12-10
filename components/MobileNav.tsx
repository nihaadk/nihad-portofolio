'use client';

import { ReactElement } from 'react';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { LINKS } from '@/utils/nav.util';
import { CONTACT_EMAIL } from '@/lib/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { cn } from '@/lib/utils';

const MobileNav = (): ReactElement => {
  const active = useActiveSection(LINKS.map(l => l.id));
  return (
    <Sheet>
      <SheetTrigger
        className="grid h-10 w-10 place-items-center border border-line text-fg transition-colors hover:border-accent"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>

        <p className="eyebrow mt-16">Navigate</p>
        <nav aria-label="Mobile" className="mt-6 flex flex-col gap-2">
          {LINKS.map((link, index) => (
            <SheetClose key={link.id} asChild>
              <a
                href={`#${link.id}`}
                className={cn(
                  'flex items-baseline gap-4 text-4xl font-semibold capitalize tracking-tight transition-colors hover:text-accent',
                  active === link.id ? 'text-accent' : 'text-fg',
                )}
              >
                <span className="font-mono text-xs text-muted">0{index + 1}</span>
                {link.name}
              </a>
            </SheetClose>
          ))}
        </nav>
        <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-accent mt-auto">
          Hire me
        </a>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
