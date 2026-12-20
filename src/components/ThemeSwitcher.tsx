import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Palette } from 'lucide-react';
import { THEMES } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { ThemeName } from '../types';
import { Button } from './Button';

interface ThemeSwitcherProps {
  theme: ThemeName;
  onSelectTheme: (theme: ThemeName) => void;
  mode?: 'dropdown' | 'inline';
}

const SWATCH_BG_CLASSES: Record<ThemeName, string> = {
  blue: 'bg-[#2563EB] border-[#60A5FA]/70',
  black: 'bg-[#09090B] border-white/65',
  white: 'bg-[#FFFFFF] border-slate-300',
  red: 'bg-[#EF4444] border-[#FCA5A5]/70',
  pink: 'bg-[#EC4899] border-[#F9A8D4]/70',
  orange: 'bg-[#F97316] border-[#FDBA74]/70',
};

/**
 * Accessible 6-Color Theme Switcher (#1, #8, #9, #19).
 * Fixes hover text/icon contrast across Black and White themes, uses AnimatePresence for smooth open/close,
 * provides >=36px–40px touch targets, and applies unified Button ripple feedback to theme items.
 */
export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  theme,
  onSelectTheme,
  mode = 'dropdown',
}) => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (mode === 'inline') {
    return (
      <div
        role="group"
        aria-label={t.nav.colorTheme}
        className="flex items-center flex-wrap gap-3"
      >
        {THEMES.map((item) => {
          const isActive = theme === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTheme(item.id)}
              aria-label={`Switch to ${item.label} theme`}
              aria-pressed={isActive}
              title={`Switch to ${item.label} theme`}
              className={`relative w-10 h-10 rounded-full border transition-transform duration-200 cursor-pointer flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                SWATCH_BG_CLASSES[item.id]
              } ${
                isActive
                  ? 'ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--bg-card)] scale-105'
                  : 'hover:scale-105 opacity-90 hover:opacity-100'
              }`}
            >
              {isActive && (
                <Check
                  className={`w-4 h-4 ${
                    item.id === 'white' ? 'text-[#0F172A]' : 'text-white'
                  }`}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    );
  }

  const activeDef = THEMES.find((item) => item.id === theme) ?? THEMES[0];

  return (
    <div ref={containerRef} className="relative">
      {/* Inherits var(--text) at rest and flips cleanly to var(--accent-fg) on hover in ALL 6 themes (#1) */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`Color theme (${activeDef.label}). Open theme menu`}
        aria-expanded={open}
        aria-haspopup="menu"
        className="px-3 py-2 rounded-full min-h-[40px]"
      >
        <Palette
          className="w-4 h-4 text-[var(--accent-text)] group-hover:text-current transition-colors duration-200 shrink-0"
          aria-hidden="true"
        />
        <span
          aria-hidden="true"
          className={`w-3 h-3 rounded-full border shrink-0 ${
            SWATCH_BG_CLASSES[activeDef.id]
          }`}
        />
        <span className="hidden xl:inline text-xs font-semibold text-current">
          {activeDef.label}
        </span>
      </Button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Choose website color theme"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 mt-2.5 w-64 rounded-2xl glass-surface p-3.5 z-50 origin-top-right"
          >
            <p className="text-xs font-semibold text-[var(--muted)] px-1 mb-2.5">
              {t.nav.selectTheme}
            </p>

            {/* Row of 6 Accessible Round Color Dots (>=36px hit area) */}
            <div className="flex items-center justify-between gap-1 px-0.5 pb-3 border-b border-[var(--border)]">
              {THEMES.map((item) => {
                const isActive = theme === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isActive}
                    aria-label={`Switch to ${item.label} theme`}
                    title={`Switch to ${item.label} theme`}
                    onClick={() => {
                      onSelectTheme(item.id);
                      setOpen(false);
                    }}
                    className={`relative w-9 h-9 rounded-full border transition-transform duration-200 cursor-pointer flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      SWATCH_BG_CLASSES[item.id]
                    } ${
                      isActive
                        ? 'ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--bg-card)] scale-105'
                        : 'hover:scale-110 opacity-85 hover:opacity-100'
                    }`}
                  >
                    {isActive && (
                      <Check
                        className={`w-3.5 h-3.5 ${
                          item.id === 'white' ? 'text-[#0F172A]' : 'text-white'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Unified Ripple Button Labeled Theme List (#8) */}
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {THEMES.map((item) => {
                const isActive = theme === item.id;
                return (
                  <Button
                    key={`${item.id}-label`}
                    variant={isActive ? 'primary' : 'ghost'}
                    size="sm"
                    disableTilt
                    role="menuitemradio"
                    aria-checked={isActive}
                    aria-label={`Switch to ${item.label} theme`}
                    onClick={() => {
                      onSelectTheme(item.id);
                      setOpen(false);
                    }}
                    className="justify-start px-2.5 py-2 rounded-lg text-xs"
                  >
                    <span
                      aria-hidden="true"
                      className={`w-2.5 h-2.5 rounded-full border shrink-0 ${
                        SWATCH_BG_CLASSES[item.id]
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </Button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
