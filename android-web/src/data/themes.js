/* Study Web Dual Theme — Vibrant Daylight Sapphire (Light) + Rich Midnight Multi-Hue (Dark) */
export const THEMES = [
  {
    id: 'royal',
    label: 'Daylight Sapphire',
    desc: 'Light Canvas · Sapphire & Indigo Accents',
    dark: false,
    statusBg: '#F3F6FC',
    swatches: ['#F3F6FC', '#FFFFFF', '#2563EB']
  },
  {
    id: 'midnight',
    label: 'Midnight Multi-Hue',
    desc: 'Rich Midnight · Luminous Sapphire & Violet',
    dark: true,
    statusBg: '#080C15',
    swatches: ['#080C15', '#101829', '#3B82F6']
  }
];

const DARK_LEGACY = new Set([
  'dark', 'floodlight', 'obsidian', 'midnight', 'turf-night',
  'amethyst', 'ember', 'arctic-dark', 'graphite', 'carbon', 'night'
]);

const THEME_MAP = new Map(THEMES.map((t) => [t.id, t]));

export function migrateThemeId(id) {
  const key = String(id || '').trim().toLowerCase();
  if (DARK_LEGACY.has(key)) return 'midnight';
  return 'royal';
}

export function getThemeInfo(id) {
  return THEME_MAP.get(migrateThemeId(id)) || THEMES[0];
}
