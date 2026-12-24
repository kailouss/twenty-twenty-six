export type CharacterShape = 'bean' | 'fluffy' | 'pill';
export type CharacterAccessory =
  | 'crown'
  | 'flower'
  | 'santa-hat'
  | 'antlers'
  | 'beanie'
  | 'antennae'
  | 'none';

export interface CharacterConfig {
  name: string;
  color: string;
  shape: CharacterShape;
  accessory: CharacterAccessory;
}

// Reference palette inspired directly by the first uploaded illustration
export const CHARACTER_COLORS = [
  { name: 'Sky Blue', hex: '#2EA8E6' },
  { name: 'Berry Pink', hex: '#E86B94' },
  { name: 'Mint', hex: '#6CC4A1' },
  { name: 'Buttercup', hex: '#F7C143' },
  { name: 'Periwinkle', hex: '#6F93C9' },
  { name: 'Lime', hex: '#A8C94D' },
  { name: 'Coral', hex: '#EB5E3C' },
  { name: 'Charcoal', hex: '#433E3F' },
];

export const DEFAULT_CHARACTER: CharacterConfig = {
  name: '',
  color: '#2EA8E6',
  shape: 'bean',
  accessory: 'crown',
};

/** Darkens a hex color by `amount` (0..1) for flat shading & back limbs */
export function darkenHex(hex: string, amount = 0.2): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '#2290C9';
  const r = Math.max(0, Math.round(parseInt(clean.slice(0, 2), 16) * (1 - amount)));
  const g = Math.max(0, Math.round(parseInt(clean.slice(2, 4), 16) * (1 - amount)));
  const b = Math.max(0, Math.round(parseInt(clean.slice(4, 6), 16) * (1 - amount)));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

export function formatMerryChristmas(name: string): string {
  const trimmed = name.trim();
  return trimmed ? `MERRY CHRISTMAS, ${trimmed.toUpperCase()}!` : 'MERRY CHRISTMAS';
}
