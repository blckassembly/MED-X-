import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenInquiry: (preselectedModel?: string) => void;
}

const NAV_LINKS = [
  { label: 'Hardware', href: '#hardware' },
  { label: 'Technology', href: '#technology' },
  { label: 'Design', href: '#design' },
  { label: 'Applications', href: '#applications' },
];

export default function Header({ onOpenInquiry }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF] border-b border-[#DEDCD8]">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-8 px-6 sm:px-10 lg:px-12 xl:px-[72px]">
        {/* Zone 1: Wordmark */}
        <a
          href="#top"
          className="text-[20px] font-extrabold tracking-[-0.04em] text-[#0C0C0C] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-75"
          aria-label="MED-X Home"
        >
          MED-X<span className="text-[12px] align-super font-semibold ml-0.5">™</span>
        </a>

        {/* Zone 2: Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 lg:gap-10"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-[14px] font-medium tracking-[-0.01em] text-[#0C0C0C] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#FF5500] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#FF5500] after:transition-[width] after:duration-150 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action & Mobile Toggle */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onOpenInquiry()}
            className="hidden md:inline-flex items-center justify-center bg-[#FF5500] px-5 py-2.5 font-mono text-[12px] font-medium uppercase tracking-[0.09em] text-[#FFFFFF] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-[#E04A00] active:bg-[#CC4200]"
          >
            Request Information
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center text-[#0C0C0C] border border-transparent hover:border-[#DEDCD8] transition-colors duration-150 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Full-Width Editorial Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-[#FFFFFF] border-t border-[#DEDCD8] flex flex-col justify-between px-6 py-8"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#DEDCD8]">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-baseline justify-between py-5 text-[28px] font-bold tracking-[-0.03em] text-[#0C0C0C] hover:text-[#FF5500] transition-colors duration-150"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[12px] font-normal tracking-[0.1em] text-[#6E7278] tabular-figure">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="pt-8 border-t border-[#DEDCD8]">
            <p className="technical-caption text-[#6E7278] mb-4">
              MED-X™ / MULTIMODAL MEDICAL HARDWARE
            </p>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry();
              }}
              className="w-full min-h-[48px] bg-[#FF5500] px-6 py-3.5 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-[#FFFFFF] cursor-pointer transition-colors duration-150 hover:bg-[#E04A00]"
            >
              Request Information
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
