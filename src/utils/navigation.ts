import {
  areLazySectionsLoaded,
  preloadAllLazySections,
} from './sectionLoader';

/**
 * Shared reduced-motion-aware section scroll utility.
 * Ensures lazy-loaded below-the-fold sections are resolved and committed before
 * measuring scroll offsets so navbar links never jump or land short.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const EAGER_SECTIONS = new Set(['home', 'services']);

export function scrollToSectionId(sectionIdOrHref: string): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const cleanId = sectionIdOrHref.replace(/^#/, '');
  if (!cleanId) return;

  const performScroll = () => {
    const target = document.getElementById(cleanId);
    if (!target) return;
    const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
    target.scrollIntoView({ behavior, block: 'start' });
    window.history.replaceState(null, '', `#${cleanId}`);
  };

  if (EAGER_SECTIONS.has(cleanId) || areLazySectionsLoaded()) {
    performScroll();
    return;
  }

  // Resolve below-the-fold chunks first and wait 2 animation frames for React DOM commit
  void preloadAllLazySections().then(() => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        performScroll();
      });
    });
  });
}
