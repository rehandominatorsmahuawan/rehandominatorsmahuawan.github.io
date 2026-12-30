/* RDM Official Curated Theme System — 2 Crisp Light + 2 Rich Dark Stadium Editions */
export const THEMES = [
  {
    id: 'royal',
    label: 'Daylight Sapphire',
    desc: 'Light · Crisp Porcelain & Sapphire',
    dark: false,
    statusBg: '#F4F7FC',
    swatches: ['#F4F7FC', '#FFFFFF', '#2563EB']
  },
  {
    id: 'emerald',
    label: 'Heritage Emerald',
    desc: 'Light · Ivory Canvas, Emerald & Gold',
    dark: false,
    statusBg: '#F6FAF7',
    swatches: ['#F6FAF7', '#FFFFFF', '#047857']
  },
  {
    id: 'midnight',
    label: 'Midnight Slate',
    desc: 'Dark · Deep Navy & Floodlight Blue',
    dark: true,
    statusBg: '#080D19',
    swatches: ['#080D19', '#111A2E', '#60A5FA']
  },
  {
    id: 'crimson',
    label: 'Crimson Pitch',
    desc: 'Dark · Team Obsidian, Crimson & Gold',
    dark: true,
    statusBg: '#0F0A0E',
    swatches: ['#0F0A0E', '#1B1218', '#F43F5E']
  }
];

const DARK_LEGACY = new Set([
  'dark', 'floodlight', 'obsidian', 'midnight', 'turf-night',
  'amethyst', 'arctic-dark', 'graphite', 'carbon', 'night'
]);

const THEME_MAP = new Map(THEMES.map((t) => [t.id, t]));

export function migrateThemeId(id) {
  const key = String(id || '').trim().toLowerCase();
  if (key === 'emerald' || key === 'gold' || key === 'jade') return 'emerald';
  if (key === 'crimson' || key === 'crimson-night' || key === 'rose' || key === 'ember') return 'crimson';
  if (DARK_LEGACY.has(key)) return 'midnight';
  return 'royal';
}

export function getThemeInfo(id) {
  return THEME_MAP.get(migrateThemeId(id)) || THEMES[0];
}
