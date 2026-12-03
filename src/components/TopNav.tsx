import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE_META } from '../data/cvData';
import { DownloadCvButton } from './DownloadCvButton';

const NAV_LINKS = [
  { label: 'Perspective', href: '#competencies' },
  { label: 'Experience', href: '#experience' },
  { label: 'Deployments', href: '#deployments' },
  { label: 'Policy & Awards', href: '#policy' },
  { label: 'Contact', href: '#contact' },
];

export function TopNav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const next = Math.min(
        100,
        Math.max(0, (window.scrollY / docHeight) * 100)
      );
      setScrollProgress(next);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#08090b]/92 backdrop-blur-md border-b border-white/10 text-[#f4f1ea]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-lg md:text-xl tracking-tight text-[#f4f1ea] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8a58a]"
        >
          {PROFILE_META.shortName}
        </a>

        {/* Zone 2: Clean single-line uppercase wide-tracked editorial nav */}
        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-7 text-[11px] font-medium tracking-[0.2em] uppercase text-[#a7adb6]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 text-[#a7adb6] hover:text-[#f4f1ea] border-b border-transparent hover:border-[#b8a58a] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8a58a]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Outlined editorial primary CTA + Mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <DownloadCvButton
            label="Download CV"
            iconSize="w-3.5 h-3.5"
            className="inline-flex items-center gap-2 px-4 py-2 text-[11px] font-medium tracking-[0.16em] uppercase text-[#f4f1ea] border border-white/30 hover:border-[#b8a58a] hover:text-[#b8a58a] transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8a58a]"
          />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-white/20 text-[#f4f1ea] hover:border-[#b8a58a] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8a58a]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* 1px Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full bg-white/10 overflow-hidden"
      >
        <div
          className="h-full bg-[#b8a58a] origin-left transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-white/10 bg-[#08090b] px-5 py-4"
        >
          <nav aria-label="Mobile sections" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-3 min-h-[44px] text-xs font-medium tracking-[0.18em] uppercase text-[#f4f1ea] border-b border-white/10 last:border-b-0 hover:text-[#b8a58a] transition-colors duration-150"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
