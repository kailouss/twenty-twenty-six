export interface WrappedMonth {
  id: string;
  month: string;
  short: string;
  year: string;
  image: string;
  accent: string;
}

/**
 * 12 Monthly Wrapped photos shown during space travel (2 seconds per month).
 * Replace `image` paths with your own photos inside `/public` (e.g. '/january.jpg').
 */
export const WRAPPED_MONTHS: WrappedMonth[] = [
  { id: 'jan', month: 'JANUARY', short: 'JAN', year: '2026', image: '/placeholder.png', accent: '#4CC9F0' },
  { id: 'feb', month: 'FEBRUARY', short: 'FEB', year: '2026', image: '/placeholder.png', accent: '#FF4D6D' },
  { id: 'mar', month: 'MARCH', short: 'MAR', year: '2026', image: '/placeholder.png', accent: '#06D6A0' },
  { id: 'apr', month: 'APRIL', short: 'APR', year: '2026', image: '/placeholder.png', accent: '#FFD166' },
  { id: 'may', month: 'MAY', short: 'MAY', year: '2026', image: '/placeholder.png', accent: '#F72585' },
  { id: 'jun', month: 'JUNE', short: 'JUN', year: '2026', image: '/placeholder.png', accent: '#FF9F1C' },
  { id: 'jul', month: 'JULY', short: 'JUL', year: '2026', image: '/placeholder.png', accent: '#2EC4B6' },
  { id: 'aug', month: 'AUGUST', short: 'AUG', year: '2026', image: '/placeholder.png', accent: '#FFBF69' },
  { id: 'sep', month: 'SEPTEMBER', short: 'SEP', year: '2026', image: '/placeholder.png', accent: '#9B5DE5' },
  { id: 'oct', month: 'OCTOBER', short: 'OCT', year: '2026', image: '/placeholder.png', accent: '#F15BB5' },
  { id: 'nov', month: 'NOVEMBER', short: 'NOV', year: '2026', image: '/placeholder.png', accent: '#00BBF9' },
  { id: 'dec', month: 'DECEMBER', short: 'DEC', year: '2026', image: '/placeholder.png', accent: '#D9383A' },
];
