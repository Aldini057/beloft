import type { BeloftTheme } from '../shared/promo.js';

export type { BeloftTheme };
export type BeloftLightTheme = 'perla' | 'marfil';

const THEME_STORAGE_KEY = 'beloft_theme';
const LIGHT_THEME_STORAGE_KEY = 'beloft_light_theme';

const THEME_META_COLORS: Record<BeloftTheme, string> = {
  perla: '#FDFBFA',
  marfil: '#FAF8F5',
  obsidiana: '#111012'
};

export function isValidBeloftTheme(raw?: string | null): raw is BeloftTheme {
  return raw === 'perla' || raw === 'marfil' || raw === 'obsidiana';
}

export function getSavedLightTheme(): BeloftLightTheme {
  if (typeof window === 'undefined') return 'perla';
  try {
    const raw = localStorage.getItem(LIGHT_THEME_STORAGE_KEY);
    return raw === 'marfil' ? 'marfil' : 'perla';
  } catch {
    return 'perla';
  }
}

export function getActiveTheme(): BeloftTheme {
  if (typeof window === 'undefined') return 'perla';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (isValidBeloftTheme(saved)) return saved;
  } catch {
    // ignore storage access errors
  }
  const attr = document.documentElement.getAttribute('data-theme');
  return isValidBeloftTheme(attr) ? attr : 'perla';
}

export function applyTheme(theme: BeloftTheme, persist: boolean = true): BeloftTheme {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', THEME_META_COLORS[theme]);
    }
  }
  if (typeof window !== 'undefined') {
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
        if (theme === 'perla' || theme === 'marfil') {
          localStorage.setItem(LIGHT_THEME_STORAGE_KEY, theme);
        }
      } catch {
        // ignore storage access errors
      }
    }
    window.dispatchEvent(new CustomEvent('beloft-theme-change', { detail: { theme } }));
  }
  return theme;
}

export function getSavedThemePreference(): BeloftTheme | null {
  if (typeof window === 'undefined') return null;
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return isValidBeloftTheme(saved) ? saved : null;
  } catch {
    return null;
  }
}

export function getAppliedTheme(): BeloftTheme {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (isValidBeloftTheme(attr)) return attr;
  }
  return getSavedThemePreference() ?? 'perla';
}

export function hasManualThemePreference(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return isValidBeloftTheme(localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return false;
  }
}

export function toggleLightDarkTheme(): BeloftTheme {
  const current = getAppliedTheme();
  if (current === 'obsidiana') {
    const targetLight = getSavedLightTheme();
    return applyTheme(targetLight, true);
  }
  try {
    localStorage.setItem(LIGHT_THEME_STORAGE_KEY, current);
  } catch {
    // ignore
  }
  return applyTheme('obsidiana', true);
}
