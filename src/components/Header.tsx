import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onRequestService: () => void;
  currentPath: string;
  onNavigate: (path: string) => void;
  onSignOut?: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Scope Estimator', href: '/estimator' },
  { label: 'Why Us', href: '/why-us' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Header({ onRequestService, currentPath, onNavigate, onSignOut }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#DCE3EA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Zone */}
        <a
          href="/"
          onClick={(event) => { event.preventDefault(); onNavigate('/'); }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009C98] rounded-sm"
        >
          <div className="h-10 w-16 rounded-sm bg-white shrink-0 flex items-center justify-center p-0.5">
            <img
              src="/assets/aistudio/Logo1_a19d334e.jpeg"
              alt="EverBreeze Comfort EBC logo"
              referrerPolicy="no-referrer"
              className="max-w-full max-h-full object-contain"
            />
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-[#092248] whitespace-nowrap shrink-0">
            EverBreeze Comfort
          </span>
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4C5D73]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={currentPath === link.href ? 'page' : undefined}
              onClick={(event) => { event.preventDefault(); onNavigate(link.href); }}
              className={`hover:text-[#092248] transition-colors duration-150 py-1 border-b-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009C98] ${currentPath === link.href ? 'text-[#092248] border-[#009C98]' : 'border-transparent hover:border-[#009C98]'}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestService}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#092248] hover:bg-[#007A77] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009C98]"
          >
            Request Service
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#DCE3EA] text-[#092248] hover:bg-[#EFF3F6] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#DCE3EA] bg-white px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={currentPath === link.href ? 'page' : undefined}
              onClick={(event) => { event.preventDefault(); setMobileOpen(false); onNavigate(link.href); }}
              className={`block rounded-md border-l-4 px-3 py-2.5 text-sm font-medium transition-colors ${currentPath === link.href ? 'border-[#009C98] bg-[#EFF3F6] text-[#007A77]' : 'border-transparent text-[#092248] hover:bg-[#EFF3F6]'}`}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onRequestService();
            }}
            className="w-full mt-2 px-5 py-3 text-sm font-semibold text-white bg-[#092248] hover:bg-[#007A77] rounded-md transition-colors cursor-pointer"
          >
            Request Service
          </button>
        </div>
      )}
    </header>
  );
}

