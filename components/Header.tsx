import Nav from './Nav';
import MobileNav from './MobileNav';
import { CONTACT_EMAIL } from '@/lib/site';

const Header = () => {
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
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-accent px-5 py-2.5">
            Hire me
          </a>
        </div>

        <div className="flex items-center gap-3 xl:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header;
