import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { NAV_ITEMS, BUSINESS } from '../data/business';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeSection: string;
  onBookClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onBookClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  const handleMobileBook = () => {
    setIsMenuOpen(false);
    onBookClick();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        isScrolled || isMenuOpen
          ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#BFC3C7]/15'
          : 'bg-gradient-to-b from-[#0A0A0A]/90 via-[#0A0A0A]/55 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
        {/* Zone 1: Original SVG Brand Logo */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-[#FF6A00]"
          aria-label={`${BUSINESS.name} Home`}
        >
          <BrandLogo variant="navbar" />
        </a>

        {/* Zone 2: Desktop Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1 text-[13px] font-medium tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#F5F5F5]'
                    : 'text-[#BFC3C7] hover:text-[#F5F5F5]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[2px] w-full bg-[#FF6A00] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Call Action + Primary CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={BUSINESS.phoneHref}
            aria-label={`Call ${BUSINESS.phoneDisplay}`}
            className="font-button inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm border border-[#BFC3C7]/30 bg-[#14171A]/90 px-3.5 py-2 text-[12px] font-semibold tracking-[0.08em] text-[#F5F5F5] transition-colors duration-200 hover:border-[#FF6A00] hover:text-[#FF8C32] whitespace-nowrap shrink-0"
          >
            <Phone className="h-4 w-4 text-[#FF6A00]" aria-hidden="true" />
            <span className="hidden xl:inline">CALL</span>
          </a>

          <button
            type="button"
            onClick={onBookClick}
            className="font-button hidden sm:inline-flex min-h-[42px] items-center justify-center rounded-sm bg-[#FF6A00] px-5 py-2.5 text-[12px] font-semibold tracking-[0.1em] text-[#0A0A0A] transition-colors duration-200 hover:bg-[#FF8C32] whitespace-nowrap shrink-0 cursor-pointer"
          >
            BOOK NOW
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#BFC3C7]/20 bg-[#14171A] text-[#F5F5F5] transition-colors hover:border-[#FF6A00] lg:hidden cursor-pointer"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-menu"
        aria-hidden={!isMenuOpen}
        className={`fixed inset-x-0 top-[74px] bottom-0 z-40 bg-[#0A0A0A]/98 backdrop-blur-lg transition-opacity duration-200 lg:hidden ${
          isMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="flex h-full flex-col justify-between overflow-y-auto px-6 py-8"
        >
          <ul className="flex flex-col divide-y divide-[#BFC3C7]/12">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={handleNavClick}
                    className={`flex min-h-[54px] items-center justify-between font-display text-3xl tracking-[0.06em] transition-colors ${
                      isActive ? 'text-[#FF6A00]' : 'text-[#F5F5F5] hover:text-[#FF8C32]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-[2px] w-6 bg-[#FF6A00]" aria-hidden="true" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 space-y-3 border-t border-[#BFC3C7]/14 pt-6">
            <button
              type="button"
              onClick={handleMobileBook}
              className="font-button flex w-full min-h-[48px] items-center justify-center rounded-sm bg-[#FF6A00] px-6 py-3 text-[13px] font-semibold tracking-[0.12em] text-[#0A0A0A] transition-colors hover:bg-[#FF8C32] cursor-pointer"
            >
              BOOK NOW
            </button>
            <a
              href={BUSINESS.phoneHref}
              onClick={handleNavClick}
              className="font-button flex w-full min-h-[48px] items-center justify-center rounded-sm border border-[#BFC3C7]/30 px-6 py-3 text-[13px] font-semibold tracking-[0.1em] text-[#F5F5F5] transition-colors hover:border-[#FF6A00] hover:text-[#FF8C32]"
            >
              CALL {BUSINESS.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};
