import { useEffect } from 'react';
import { THEME_MAP } from '../config/siteConfig';
import {
  hydrateThemeAndMetaOnce,
  setThemeStore,
  useThemeStoreValue,
} from '../utils/themeStore';

export function useTheme() {
  const theme = useThemeStoreValue();

  useEffect(() => {
    hydrateThemeAndMetaOnce();
  }, []);

  return {
    theme,
    themeDef: THEME_MAP[theme] ?? THEME_MAP.blue,
    setTheme: setThemeStore,
  };
}
