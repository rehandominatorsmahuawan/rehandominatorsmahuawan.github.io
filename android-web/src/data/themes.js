export const THEMES = [
  { id: 'crimson', label: 'RDM Crimson', desc: 'Mineral Chalk & RDM Crimson', dark: false, statusBg: '#F5F5F7', swatches: ['#F5F5F7', '#FFFFFF', '#D11924'] },
  { id: 'floodlight', label: 'Floodlight Carbon', desc: 'Stadium Night & Match Crimson', dark: true, statusBg: '#050608', swatches: ['#050608', '#111319', '#E11D2E'] },
  { id: 'royal', label: 'Royal Cobalt', desc: 'Daylight Frost & Midnight Cobalt', dark: false, statusBg: '#F4F6FB', swatches: ['#F4F6FB', '#FFFFFF', '#1D4ED8'] },
  { id: 'emerald', label: 'Pavilion Emerald', desc: 'Turf Mint & Pavilion Green', dark: false, statusBg: '#F4F7F5', swatches: ['#F4F7F5', '#FFFFFF', '#0F5132'] },
  { id: 'saffron', label: 'Bharat Saffron', desc: 'Warm Ivory & Championship Saffron', dark: false, statusBg: '#FDF8F3', swatches: ['#FDF8F3', '#FFFFFF', '#EA580C'] },
  { id: 'gold', label: 'Trophy Gold', desc: 'Alabaster Cream & Heritage Gold', dark: false, statusBg: '#FAF7EF', swatches: ['#FAF7EF', '#FFFFFF', '#B45309'] },
  { id: 'violet', label: 'Imperial Plum', desc: 'Lavender Mist & Royal Violet', dark: false, statusBg: '#F6F4FB', swatches: ['#F6F4FB', '#FFFFFF', '#6D28D9'] },
  { id: 'teal', label: 'Coastal Teal', desc: 'Seafoam Pearl & Ocean Teal', dark: false, statusBg: '#F2F8F8', swatches: ['#F2F8F8', '#FFFFFF', '#0F766E'] },
  { id: 'rose', label: 'Sunset Rose', desc: 'Blush Porcelain & Match Rose', dark: false, statusBg: '#FDF4F6', swatches: ['#FDF4F6', '#FFFFFF', '#BE123C'] },
  { id: 'indigo', label: 'Deccan Indigo', desc: 'Crisp Silver & Deep Indigo', dark: false, statusBg: '#F4F5FA', swatches: ['#F4F5FA', '#FFFFFF', '#4338CA'] },
  { id: 'jade', label: 'Outfield Jade', desc: 'Morning Dew & Botanical Jade', dark: false, statusBg: '#F2FAF6', swatches: ['#F2FAF6', '#FFFFFF', '#047857'] },
  { id: 'amber', label: 'Pitch Terracotta', desc: 'Warm Clay & Burnt Sienna', dark: false, statusBg: '#FBF5F1', swatches: ['#FBF5F1', '#FFFFFF', '#C2410C'] },
  { id: 'cyan', label: 'Glacier Cyan', desc: 'Arctic Frost & Electric Sky', dark: false, statusBg: '#F2F8FC', swatches: ['#F2F8FC', '#FFFFFF', '#0284C7'] },
  { id: 'obsidian', label: 'Obsidian Gold', desc: 'Deep Onyx & Championship Gold', dark: true, statusBg: '#08080A', swatches: ['#08080A', '#141310', '#D97706'] },
  { id: 'midnight', label: 'Midnight Sapphire', desc: 'Night Sky & Electric Blue', dark: true, statusBg: '#060A14', swatches: ['#060A14', '#0F172A', '#3B82F6'] },
  { id: 'turf-night', label: 'Night Outfield', desc: 'Floodlit Turf & Neon Emerald', dark: true, statusBg: '#050C09', swatches: ['#050C09', '#0C1A13', '#10B981'] },
  { id: 'amethyst', label: 'Dusk Amethyst', desc: 'Deep Slate & Luminous Violet', dark: true, statusBg: '#090711', swatches: ['#090711', '#141022', '#8B5CF6'] },
  { id: 'ember', label: 'Volcanic Ember', desc: 'Charcoal Ash & Solar Orange', dark: true, statusBg: '#0B0706', swatches: ['#0B0706', '#19110E', '#F97316'] },
  { id: 'arctic-dark', label: 'Nordic Cyber', desc: 'Dark Graphite & Arctic Cyan', dark: true, statusBg: '#060B0E', swatches: ['#060B0E', '#0F1920', '#06B6D4'] },
  { id: 'graphite', label: 'Titanium Pro', desc: 'Space Titanium & Pure Silver', dark: true, statusBg: '#090A0D', swatches: ['#090A0D', '#16181F', '#52525B'] }
];

const THEME_MAP = new Map(THEMES.map(t => [t.id, t]));

export function migrateThemeId(id) {
  if (id === 'copper' || id === 'leather' || id === 'turf' || id === 'azure' || id === 'alabaster' || id === 'daylight') return 'crimson';
  if (id === 'carbon' || id === 'night') return 'floodlight';
  return THEME_MAP.has(id) ? id : 'crimson';
}

export function getThemeInfo(id) {
  return THEME_MAP.get(migrateThemeId(id)) || THEMES[0];
}
