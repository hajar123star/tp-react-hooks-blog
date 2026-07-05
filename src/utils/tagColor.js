// Palette curatée : chaque tag est associé de façon déterministe à une
// couleur (via un hash simple), pour créer un code couleur cohérent à
// travers tout le blog — la "tranche" de chaque carte d'article.
const PALETTE = [
  { light: '#2D3E8C', lightBg: '#E8EAF5' }, // indigo
  { light: '#2F6F4E', lightBg: '#E5F0E9' }, // forêt
  { light: '#A23E48', lightBg: '#F5E6E7' }, // brique
  { light: '#8B5A2B', lightBg: '#F2E9DD' }, // ambre
  { light: '#1E7A78', lightBg: '#E1F0EF' }, // sarcelle
  { light: '#6B4C9A', lightBg: '#EEE7F5' }, // prune
  { light: '#B8860B', lightBg: '#F5EEDA' }, // or
];

const PALETTE_DARK = [
  { dark: '#8DA0F0', darkBg: '#232A45' },
  { dark: '#7FCB9F', darkBg: '#1F3129' },
  { dark: '#EF9AA3', darkBg: '#3A2226' },
  { dark: '#E0AE6C', darkBg: '#332A1C' },
  { dark: '#6FD1CE', darkBg: '#1B2E2D' },
  { dark: '#C3A6EA', darkBg: '#2A2338' },
  { dark: '#F0C24B', darkBg: '#332B18' },
];

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

/**
 * Retourne la couleur d'accent et de fond associée à un tag, selon le thème.
 * @param {string} tag
 * @param {boolean} isDark
 * @returns {{ color: string, background: string }}
 */
export function getTagColors(tag = 'article', isDark = false) {
  const index = hashString(tag) % PALETTE.length;
  if (isDark) {
    const entry = PALETTE_DARK[index];
    return { color: entry.dark, background: entry.darkBg };
  }
  const entry = PALETTE[index];
  return { color: entry.light, background: entry.lightBg };
}

/**
 * Estime le temps de lecture d'un texte, en minutes (arrondi, minimum 1).
 * @param {string} text
 * @returns {number}
 */
export function estimateReadingTime(text = '') {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
