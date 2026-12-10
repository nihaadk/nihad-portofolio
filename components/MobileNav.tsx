'use client';

import { Menu } from 'lucide-react';
import { useRef, useState, type MouseEvent } from 'react';
import HireMeButton from '@/components/ui/HireMeButton';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { NAV_LINKS, NAV_SECTION_IDS } from '@/content/navigation';
import { useActiveSection } from '@/hooks/useActiveSection';
import { formatIndex } from '@/lib/format';
import { scrollToSection } from '@/lib/scroll';
import { cn } from '@/lib/utils';

/** Fullscreen menu for small screens. */
export default function MobileNav() {
  const active = useActiveSection(NAV_SECTION_IDS);
  const [open, setOpen] = useState(false);
  // section to scroll to once the menu has finished closing
  const pendingSection = useRef<string | null>(null);

  const navigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    pendingSection.current = id;
    setOpen(false);
  };

  // runs after the close animation, when the page can scroll again
  const scrollAfterClose = (event: Event) => {
    const id = pendingSection.current;
    if (!id) return;
    event.preventDefault(); // keep the focus from jumping back to the menu button
    pendingSection.current = null;
    requestAnimationFrame(() => scrollToSection(id));
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="grid h-10 w-10 place-items-center border border-line text-fg transition-colors hover:border-accent"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </SheetTrigger>
      <SheetContent
        side="full"
        onCloseAutoFocus={scrollAfterClose}
        className="flex flex-col overflow-y-auto px-5 pt-6 pb-8"
      >
        <SheetHeader>
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>

        <p className="eyebrow mt-16">Navigate</p>
        <nav aria-label="Mobile" className="mt-8 flex flex-col gap-3">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={event => navigate(event, link.id)}
              aria-current={active === link.id ? 'true' : undefined}
              className={cn(
                'flex items-baseline gap-4 text-[clamp(2.5rem,12vw,4.5rem)] leading-none font-semibold tracking-[-0.04em] capitalize transition-colors hover:text-accent',
                active === link.id ? 'text-accent' : 'text-fg',
              )}
            >
              <span className="font-mono text-xs tracking-normal text-muted">
                {formatIndex(i)}
              </span>
              {link.name}
            </a>
          ))}
        </nav>
        <HireMeButton className="mt-auto w-full" withIcon />
      </SheetContent>
    </Sheet>
  );
}
