import React, { memo, useEffect, useState } from 'react';
import { ArrowRight, Globe2, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../hooks/useTheme';
import { scrollToSectionId } from '../utils/navigation';
import {
  setActiveSectionStore,
  useActiveSectionValue,
} from '../utils/themeStore';
import { Button } from './Button';
import { Logo } from './Logo';
import { ThemeSwitcher } from './ThemeSwitcher';

const SECTION_IDS = [
  'home',
  'services',
  'scope-builder',
  'about',
  'portfolio',
  'process',
  'contact',
  'faq',
];

export const Navbar: React.FC = memo(() => {
  const { theme, setTheme } = useTheme();
  const activeSection = useActiveSectionValue();
  const { lang, toggleLang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Zero-reflow IntersectionObserver isolated to Navbar + FloatingWhatsAppButton
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observedElements = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSectionStore(`#${entry.target.id}`);
          }
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0,
      }
    );

    const attachAvailableSections = () => {
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && !observedElements.has(el)) {
          observedElements.add(el);
          observer.observe(el);
        }
      });
    };

    attachAvailableSections();

    // Re-bind automatically when lazy-loaded below-the-fold sections mount
    const mainEl = document.getElementById('main-content');
    const mutationObserver =
      typeof MutationObserver !== 'undefined' && mainEl
        ? new MutationObserver(attachAvailableSections)
        : null;
    mutationObserver?.observe(mainEl!, { childList: true });

    return () => {
      mutationObserver?.disconnect();
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navLabelMap: Record<string, string> = {
    '#home': t.nav.home,
    '#services': t.nav.services,
    '#about': t.nav.about,
    '#portfolio': t.nav.portfolio,
    '#process': t.nav.process,
    '#contact': t.nav.contact,
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setActiveSectionStore(href);
    scrollToSectionId(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Zone 1: Brand Wordmark & Official Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg shrink-0"
        >
          <Logo />
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              activeSection === link.href ||
              (link.href === '#services' && activeSection === '#scope-builder');
            const label = navLabelMap[link.href] ?? link.label;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-xs ${
                  isActive
                    ? 'text-[var(--text)] font-semibold'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                <span>{label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[var(--accent)] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Toggle (EN | हिं), 6-Color Theme Switcher & Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <Button
            variant="outline"
            size="sm"
            disableTilt
            onClick={toggleLang}
            aria-label={
              lang === 'en'
                ? 'Switch website language to Hindi (हिंदी)'
                : 'Switch website language to English'
            }
            title={lang === 'en' ? 'हिंदी में देखें' : 'View in English'}
            className="px-3 py-2 rounded-full min-h-[40px]"
          >
            <Globe2
              className="w-4 h-4 text-[var(--accent-text)] group-hover:text-current transition-colors duration-200 shrink-0"
              aria-hidden="true"
            />
            <span className="text-xs font-semibold text-current">
              {lang === 'en' ? 'हिं' : 'EN'}
            </span>
          </Button>

          <ThemeSwitcher theme={theme} onSelectTheme={setTheme} />

          <Button
            variant="primary"
            size="md"
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="hidden sm:inline-flex rounded-full"
          >
            <span>{t.nav.letsTalk}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            disableTilt
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="lg:hidden rounded-full"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {/* Zero-Reflow CSS Grid Mobile Dropdown Navigation */}
      <div
        id="mobile-navigation-menu"
        data-open={mobileMenuOpen ? 'true' : 'false'}
        aria-hidden={!mobileMenuOpen}
        className={`lg:hidden sgd-grid-collapse bg-[var(--bg)] ${
          mobileMenuOpen ? 'border-t border-[var(--border)] shadow-2xl' : 'pointer-events-none'
        }`}
      >
        <div className="sgd-grid-collapse-inner">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-1 px-4 pt-3 pb-5"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              const label = navLabelMap[link.href] ?? link.label;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-semibold'
                      : 'text-[var(--text)] hover:bg-[var(--bg-elevated)]'
                  }`}
                >
                  {label}
                </a>
              );
            })}

            <div className="pt-3 mt-2 border-t border-[var(--border)] space-y-3">
              <div className="px-1">
                <p className="text-xs font-semibold text-[var(--muted)] mb-2">
                  {t.nav.colorTheme}
                </p>
                <ThemeSwitcher
                  theme={theme}
                  onSelectTheme={setTheme}
                  mode="inline"
                />
              </div>

              <Button
                variant="primary"
                size="md"
                href="#contact"
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={(e) => handleNavClick(e, '#contact')}
                className="w-full rounded-full"
              >
                <span>{t.nav.letsTalk}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
});

Navbar.displayName = 'Navbar';
