import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BUSINESS_INFO } from '../data/business';
import BrandCrest from './BrandCrest';

const LEFT_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
];

const RIGHT_LINKS = [
  { label: 'Portfolio', href: '#gallery' },
  { label: 'Packages', href: '#packages' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="relative z-40 w-full">
      {/* Top Mauve Announcement Strip (matching reference screenshot) */}
      <div className="w-full bg-[#9E636B] px-4 py-2 text-center text-xs font-medium tracking-wide text-white sm:text-[13px]">
        <span>{BUSINESS_INFO.tagline}</span>
        <span aria-hidden="true" className="mx-2 opacity-65">
          ·
        </span>
        <span>{BUSINESS_INFO.shortLocation}</span>
        <span aria-hidden="true" className="mx-2 hidden sm:inline opacity-65">
          ·
        </span>
        <span className="hidden sm:inline">{BUSINESS_INFO.hours}</span>
      </div>

      {/* Centered Split Navigation overlaid on Hero */}
      <div className="absolute inset-x-0 top-9 z-30">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 pt-3 sm:px-6 md:justify-center md:gap-10">
          {/* Mobile spacer to keep crest centered */}
          <div className="w-10 md:hidden" aria-hidden="true" />

          {/* Left Nav Links (Desktop) */}
          <nav
            aria-label="Primary navigation left"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
          >
            {LEFT_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 hover:text-[#F5E0DC] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Center Emblem Crest */}
          <a
            href="#top"
            aria-label={`${BUSINESS_INFO.name} Home`}
            className="shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
          >
            <BrandCrest tone="light" compact />
          </a>

          {/* Right Nav Links (Desktop) */}
          <nav
            aria-label="Primary navigation right"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
          >
            {RIGHT_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 hover:text-[#F5E0DC] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-[#4A3535] shadow-sm backdrop-blur-sm md:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="mx-4 mt-2 overflow-hidden rounded-2xl border border-[#DFC0BC] bg-white/97 p-3 shadow-lg backdrop-blur-md md:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {[...LEFT_LINKS, ...RIGHT_LINKS].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-4 text-base font-medium text-[#3A2B2B] hover:bg-[#F5ECEB] hover:text-[#9E636B] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
