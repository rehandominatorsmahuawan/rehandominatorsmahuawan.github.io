/* RDM Official Theme System — Light, Dark & Auto (One-Tap Cycle) */
export const THEMES = [
  {
    id: 'light',
    label: 'Light',
    desc: 'Royal Ivory & Champagne Gold',
    dark: false,
    statusBg: '#FCF8F0',
    swatches: ['#FCF8F0', '#FFFFFF', '#D4AF37']
  },
  {
    id: 'dark',
    label: 'Dark',
    desc: 'Royal Obsidian & Champagne Gold',
    dark: true,
    statusBg: '#09090D',
    swatches: ['#09090D', '#141219', '#D4AF37']
  },
  {
    id: 'auto',
    label: 'Auto',
    desc: 'Follows device Light / Dark mode',
    dark: false,
    statusBg: '#FCF8F0',
    swatches: ['#FCF8F0', '#09090D', '#D4AF37']
  }
];

const DARK_LEGACY = new Set([
  'dark', 'floodlight', 'obsidian', 'midnight', 'turf-night',
  'amethyst', 'arctic-dark', 'graphite', 'carbon', 'night',
  'crimson', 'crimson-night', 'rose', 'ember'
]);

const THEME_MAP = new Map(THEMES.map((t) => [t.id, t]));

export function migrateThemeId(id) {
  const key = String(id || '').trim().toLowerCase();
  if (key === 'auto') return 'auto';
  if (DARK_LEGACY.has(key)) return 'dark';
  return 'light';
}

export function resolveIsDark(id) {
  const mode = migrateThemeId(id);
  if (mode === 'auto') {
    try { return window.matchMedia('(prefers-color-scheme: dark)').matches; } catch { return false; }
  }
  return mode === 'dark';
}

export function getThemeInfo(id) {
  const mode = migrateThemeId(id);
  if (mode === 'auto') {
    const isDark = resolveIsDark('auto');
    return {
      ...THEME_MAP.get('auto'),
      dark: isDark,
      statusBg: isDark ? '#09090D' : '#FCF8F0'
    };
  }
  return THEME_MAP.get(mode) || THEMES[0];
}
