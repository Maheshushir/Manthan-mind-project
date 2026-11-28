import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { brandConfig } from '../config/brandConfig';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [programsMenuOpen, setProgramsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProgramsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setProgramsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems = [
    { label: 'About', path: '/about' },
    { label: 'Programs', path: '/programs', hasDropdown: true },
    { label: 'Our Approach', path: '/approach' },
    { label: 'Resources', path: '/resources' },
    { label: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`mx-auto max-w-[1260px] rounded-2xl transition-all duration-300 pointer-events-auto ${
          scrolled ? 'glass-ivory-scrolled' : 'glass-ivory'
        }`}
      >
        <div className="flex items-center justify-between gap-8 px-4 sm:px-6 h-16">
          {/* Zone 1: Brand Mark (Single-line lockup) */}
          <Link
            to="/"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#202F49] rounded-lg shrink-0"
            aria-label="Manthan Minds Home"
          >
            <BrandLogo compact />
          </Link>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Primary Navigation"
          >
            {navItems.map((item) => {
              const active = isActive(item.path);
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.path}
                    className="relative"
                    onMouseEnter={() => setProgramsMenuOpen(true)}
                    onMouseLeave={() => setProgramsMenuOpen(false)}
                  >
                    <div className="flex items-center gap-1">
                      <Link
                        to={item.path}
                        className={`text-sm font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors relative ${
                          active
                            ? 'text-[#202F49]'
                            : 'text-[#202F49]/75 hover:text-[#202F49]'
                        }`}
                      >
                        {item.label}
                        <span
                          className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#202F49] transition-transform duration-200 origin-left ${
                            active ? 'scale-x-100' : 'scale-x-0'
                          }`}
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setProgramsMenuOpen((o) => !o)}
                        aria-expanded={programsMenuOpen}
                        aria-label="Toggle programs menu"
                        className="p-1 text-[#202F49]/70 hover:text-[#202F49] transition-colors cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            programsMenuOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {programsMenuOpen && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[440px]">
                        <div className="rounded-xl bg-[#FAF8F4] border border-[#202F49]/12 shadow-xl p-3">
                          <div className="px-3 py-2 border-b border-[#202F49]/10 flex items-center justify-between">
                            <span className="text-xs font-medium text-[#55657A]">
                              Learning Pathways
                            </span>
                            <Link
                              to="/programs"
                              className="text-xs font-medium text-[#202F49] hover:underline"
                            >
                              View All Tracks
                            </Link>
                          </div>
                          <div className="mt-1.5 divide-y divide-[#202F49]/6">
                            {brandConfig.programs.map((prog) => (
                              <Link
                                key={prog.slug}
                                to={`/programs/${prog.slug}`}
                                className="block px-3 py-2.5 rounded-lg hover:bg-[#EBE5D9]/65 transition-colors"
                              >
                                <div className="text-sm font-medium text-[#202F49]">
                                  {prog.title}
                                </div>
                                <div className="text-xs text-[#55657A] mt-0.5">
                                  {prog.ageGroup} · {prog.format}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors relative ${
                    active
                      ? 'text-[#202F49]'
                      : 'text-[#202F49]/75 hover:text-[#202F49]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#202F49] transition-transform duration-200 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/book"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#202F49] text-[#FAF8F4] text-xs font-medium whitespace-nowrap shrink-0 hover:bg-[#101B2D] active:scale-[0.98] transition-all"
            >
              Book a Consultation
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#202F49] hover:bg-[#202F49]/8 transition-colors cursor-pointer"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#202F49]/10 px-4 py-4 space-y-1 bg-[#FAF8F4]/95 rounded-b-2xl">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.path)
                    ? 'bg-[#202F49]/8 text-[#202F49]'
                    : 'text-[#202F49]/80 hover:bg-[#202F49]/5'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-[#202F49]/10">
              <Link
                to="/book"
                className="flex items-center justify-center w-full px-4 py-2.5 rounded-lg bg-[#202F49] text-[#FAF8F4] text-sm font-medium"
              >
                Book a Consultation
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
