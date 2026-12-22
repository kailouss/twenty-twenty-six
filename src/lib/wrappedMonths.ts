export type FaceReaction =
  | 'big-smile'
  | 'heart-eyes'
  | 'wink'
  | 'wow'
  | 'star-eyes'
  | 'cool'
  | 'whistle'
  | 'laugh'
  | 'head-explode'
  | 'spooky-ooh'
  | 'blush-happy'
  | 'festive-star';

export interface WrappedMonth {
  id: string;
  month: string;
  short: string;
  year: string;
  image: string;
  accent: string;
  reaction: FaceReaction;
}

/**
 * 12 Monthly Wrapped photos shown during space travel (2 seconds per month).
 * Replace `image` paths with your own photos inside `/public` (e.g. '/january.jpg').
 */
export const WRAPPED_MONTHS: WrappedMonth[] = [
  { id: 'jan', month: 'JANUARY', short: 'JAN', year: '2026', image: '/placeholder.png', accent: '#4CC9F0', reaction: 'big-smile' },
  { id: 'feb', month: 'FEBRUARY', short: 'FEB', year: '2026', image: '/placeholder.png', accent: '#FF4D6D', reaction: 'heart-eyes' },
  { id: 'mar', month: 'MARCH', short: 'MAR', year: '2026', image: '/placeholder.png', accent: '#06D6A0', reaction: 'wink' },
  { id: 'apr', month: 'APRIL', short: 'APR', year: '2026', image: '/placeholder.png', accent: '#FFD166', reaction: 'wow' },
  { id: 'may', month: 'MAY', short: 'MAY', year: '2026', image: '/placeholder.png', accent: '#F72585', reaction: 'star-eyes' },
  { id: 'jun', month: 'JUNE', short: 'JUN', year: '2026', image: '/placeholder.png', accent: '#FF9F1C', reaction: 'cool' },
  { id: 'jul', month: 'JULY', short: 'JUL', year: '2026', image: '/placeholder.png', accent: '#2EC4B6', reaction: 'whistle' },
  { id: 'aug', month: 'AUGUST', short: 'AUG', year: '2026', image: '/placeholder.png', accent: '#FFBF69', reaction: 'laugh' },
  { id: 'sep', month: 'SEPTEMBER', short: 'SEP', year: '2026', image: '/placeholder.png', accent: '#9B5DE5', reaction: 'head-explode' },
  { id: 'oct', month: 'OCTOBER', short: 'OCT', year: '2026', image: '/placeholder.png', accent: '#F15BB5', reaction: 'spooky-ooh' },
  { id: 'nov', month: 'NOVEMBER', short: 'NOV', year: '2026', image: '/placeholder.png', accent: '#00BBF9', reaction: 'blush-happy' },
  { id: 'dec', month: 'DECEMBER', short: 'DEC', year: '2026', image: '/placeholder.png', accent: '#D9383A', reaction: 'festive-star' },
];
