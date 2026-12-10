import HireMeButton from '@/components/ui/HireMeButton';
import MobileNav from './MobileNav';
import Nav from './Nav';

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/70 backdrop-blur-xl">
      <div className="container flex h-[72px] items-center justify-between gap-4">
        <a
          href="#home"
          aria-label="Back to top"
          className="flex items-center gap-1 text-xl font-semibold tracking-tight"
        >
          Nihad<span className="text-accent">.</span>
          <span className="ml-2 hidden font-mono text-xs font-normal text-muted sm:inline">
            /software-engineer
          </span>
        </a>

        <div className="hidden items-center gap-6 xl:flex">
          <Nav />
          <HireMeButton className="px-5 py-2.5" />
        </div>

        <div className="flex items-center gap-3 xl:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
