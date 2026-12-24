export type FaceReaction =
  | 'big-smile'
  | 'heart-eyes'
  | 'wink'
  | 'star-eyes'
  | 'cool'
  | 'whistle'
  | 'laugh'
  | 'blush-happy'
  | 'festive-star';

export interface WrappedSlide {
  id: string;
  monthIndex: number; // 0..11
  photoNum: 1 | 2;
  month: string;
  year: string;
  image: string;
  accent: string;
  reaction: FaceReaction;
}

interface MonthSeed {
  slug: string;
  month: string;
  accent: string;
  reactions: [FaceReaction, FaceReaction];
}

// 12 months × 2 photos each = 24 slides (1 second per photo = 24 seconds total)
// All reactions are upbeat & positive!
const MONTH_SEEDS: MonthSeed[] = [
  { slug: 'january', month: 'JANUARY', accent: '#4CC9F0', reactions: ['big-smile', 'star-eyes'] },
  { slug: 'february', month: 'FEBRUARY', accent: '#FF4D6D', reactions: ['heart-eyes', 'blush-happy'] },
  { slug: 'march', month: 'MARCH', accent: '#06D6A0', reactions: ['wink', 'big-smile'] },
  { slug: 'april', month: 'APRIL', accent: '#FFD166', reactions: ['laugh', 'star-eyes'] },
  { slug: 'may', month: 'MAY', accent: '#F72585', reactions: ['star-eyes', 'heart-eyes'] },
  { slug: 'june', month: 'JUNE', accent: '#FF9F1C', reactions: ['cool', 'wink'] },
  { slug: 'july', month: 'JULY', accent: '#2EC4B6', reactions: ['whistle', 'laugh'] },
  { slug: 'august', month: 'AUGUST', accent: '#FFBF69', reactions: ['laugh', 'big-smile'] },
  { slug: 'september', month: 'SEPTEMBER', accent: '#9B5DE5', reactions: ['blush-happy', 'star-eyes'] },
  { slug: 'october', month: 'OCTOBER', accent: '#F15BB5', reactions: ['wink', 'cool'] },
  { slug: 'november', month: 'NOVEMBER', accent: '#00BBF9', reactions: ['blush-happy', 'heart-eyes'] },
  { slug: 'december', month: 'DECEMBER', accent: '#D9383A', reactions: ['festive-star', 'heart-eyes'] },
];

export const WRAPPED_MONTHS = MONTH_SEEDS;

export const WRAPPED_SLIDES: WrappedSlide[] = MONTH_SEEDS.flatMap((m, monthIndex) => [
  {
    id: `${m.slug}-01`,
    monthIndex,
    photoNum: 1,
    month: m.month,
    year: '2026',
    image: `/${m.slug}01.jpg`,
    accent: m.accent,
    reaction: m.reactions[0],
  },
  {
    id: `${m.slug}-02`,
    monthIndex,
    photoNum: 2,
    month: m.month,
    year: '2026',
    image: `/${m.slug}02.jpg`,
    accent: m.accent,
    reaction: m.reactions[1],
  },
]);
