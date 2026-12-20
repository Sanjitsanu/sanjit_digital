import { useSyncExternalStore } from 'react';
import { SITE_CONFIG, THEME_MAP, THEME_STORAGE_KEY } from '../config/siteConfig';
import { ThemeName } from '../types';

function isValidTheme(val: string | null): val is ThemeName {
  return Boolean(val && val in THEME_MAP);
}

function resolveInitialTheme(): ThemeName {
  if (typeof window === 'undefined') return 'blue';
  const domAttr = document.documentElement.getAttribute('data-theme');
  if (isValidTheme(domAttr)) {
    return domAttr;
  }
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isValidTheme(saved)) {
      return saved;
    }
    if (
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: light)').matches
    ) {
      return 'white';
    }
  } catch {
    // Ignore storage read errors
  }
  return 'blue';
}

let currentTheme: ThemeName = resolveInitialTheme();
const themeListeners = new Set<() => void>();

function applyThemeToDom(theme: ThemeName) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const def = THEME_MAP[theme] ?? THEME_MAP.blue;

  root.setAttribute('data-theme', def.id);
  root.style.colorScheme = def.isDark ? 'dark' : 'light';

  if (def.isDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  const metaTheme = document.getElementById('sgd-theme-color');
  if (metaTheme) {
    metaTheme.setAttribute('content', def.three.bg);
  }

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, def.id);
  } catch {
    // Ignore storage write errors
  }
}

let domHydrated = false;

export function hydrateThemeAndMetaOnce(): void {
  if (domHydrated || typeof window === 'undefined') return;
  domHydrated = true;

  applyThemeToDom(currentTheme);

  // Enable smooth 0.4s CSS color transitions right after first paint so initial load never animates/flashes
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      document.documentElement.classList.add('theme-ready');
    });
  });

  if (window.location?.origin) {
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${window.location.pathname}`;
    const absoluteLogoUrl = new URL(SITE_CONFIG.ogLogoUrl, origin).href;

    document.getElementById('sgd-canonical')?.setAttribute('href', canonicalUrl);
    document
      .getElementById('sgd-og-url')
      ?.setAttribute('content', canonicalUrl);
    document
      .getElementById('sgd-og-image')
      ?.setAttribute('content', absoluteLogoUrl);
    document
      .getElementById('sgd-twitter-image')
      ?.setAttribute('content', absoluteLogoUrl);
  }
}

export function getThemeSnapshot(): ThemeName {
  return currentTheme;
}

export function setThemeStore(next: ThemeName): void {
  const valid = THEME_MAP[next] ? next : 'blue';
  if (valid === currentTheme) return;
  currentTheme = valid;
  applyThemeToDom(currentTheme);
  themeListeners.forEach((listener) => listener());
}

export function subscribeThemeStore(listener: () => void): () => void {
  themeListeners.add(listener);
  return () => {
    themeListeners.delete(listener);
  };
}

export function useThemeStoreValue(): ThemeName {
  return useSyncExternalStore(
    subscribeThemeStore,
    getThemeSnapshot,
    () => 'blue'
  );
}

// Lightweight active-section store so scrolling never re-renders App or the 3D Canvas
let currentActiveSection = '#home';
const sectionListeners = new Set<() => void>();

export function getActiveSectionSnapshot(): string {
  return currentActiveSection;
}

export function setActiveSectionStore(nextHref: string): void {
  if (!nextHref || nextHref === currentActiveSection) return;
  currentActiveSection = nextHref;
  sectionListeners.forEach((listener) => listener());
}

export function subscribeActiveSectionStore(listener: () => void): () => void {
  sectionListeners.add(listener);
  return () => {
    sectionListeners.delete(listener);
  };
}

export function useActiveSectionValue(): string {
  return useSyncExternalStore(
    subscribeActiveSectionStore,
    getActiveSectionSnapshot,
    () => '#home'
  );
}
