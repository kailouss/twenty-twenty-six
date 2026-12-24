export interface JingleStep {
  note: string | null;
  beats: number;
  bass?: string;
}

export interface MonthlySong {
  monthIndex: number;
  month: string;
  title: string;
  artist: string;
  bpm: number; // tuned so total beats ≈ 2.0 seconds!
  notes: JingleStep[];
}

/**
 * 12 Monthly 2-second jingle-bell / celesta instrumental hooks (no voice).
 * Each month's melody is timed to ~2.0s to match the 2 photos (1s each) in the Wrapped showcase.
 * You can freely edit any note/beat values below to fine-tune a motif.
 */
export const MONTHLY_SONGS: MonthlySong[] = [
  {
    monthIndex: 0,
    month: 'JANUARY',
    title: 'The Fate of Ophelia',
    artist: 'Taylor Swift',
    bpm: 240, // 8 beats = 2.0s — dreamy shimmering pop-synth arpeggio motif
    notes: [
      { note: 'E5', beats: 1, bass: 'A4' },
      { note: 'G5', beats: 0.5 },
      { note: 'A5', beats: 1 },
      { note: 'G5', beats: 0.5 },
      { note: 'E5', beats: 1, bass: 'F4' },
      { note: 'D5', beats: 1 },
      { note: 'C5', beats: 1, bass: 'G4' },
      { note: 'E5', beats: 2, bass: 'A4' },
    ],
  },
  {
    monthIndex: 1,
    month: 'FEBRUARY',
    title: 'Opalite',
    artist: 'Taylor Swift',
    bpm: 240, // 8 beats = 2.0s — sparkling bright crystal chime motif
    notes: [
      { note: 'C5', beats: 0.5, bass: 'C4' },
      { note: 'E5', beats: 0.5 },
      { note: 'G5', beats: 1 },
      { note: 'B5', beats: 1, bass: 'G4' },
      { note: 'A5', beats: 1 },
      { note: 'G5', beats: 1, bass: 'F4' },
      { note: 'E5', beats: 1 },
      { note: 'G5', beats: 2, bass: 'C4' },
    ],
  },
  {
    monthIndex: 2,
    month: 'MARCH',
    title: 'Golden',
    artist: 'HUNTR/X',
    bpm: 240, // 8 beats = 2.0s — energetic K-pop anthemic rising hook
    notes: [
      { note: 'D5', beats: 0.5, bass: 'D4' },
      { note: 'F#5', beats: 0.5 },
      { note: 'A5', beats: 1 },
      { note: 'A5', beats: 0.5, bass: 'G4' },
      { note: 'B5', beats: 1 },
      { note: 'A5', beats: 0.5 },
      { note: 'F#5', beats: 1, bass: 'A4' },
      { note: 'E5', beats: 1 },
      { note: 'D5', beats: 2, bass: 'D4' },
    ],
  },
  {
    monthIndex: 3,
    month: 'APRIL',
    title: 'Risk It All',
    artist: 'Bruno Mars',
    bpm: 240, // 8 beats = 2.0s — bouncy retro-funk syncopated bell riff
    notes: [
      { note: 'G5', beats: 0.75, bass: 'E4' },
      { note: 'E5', beats: 0.75 },
      { note: 'D5', beats: 0.5 },
      { note: 'E5', beats: 1, bass: 'A4' },
      { note: 'G5', beats: 1 },
      { note: 'A5', beats: 1, bass: 'D4' },
      { note: 'G5', beats: 1 },
      { note: 'E5', beats: 2, bass: 'E4' },
    ],
  },
  {
    monthIndex: 4,
    month: 'MAY',
    title: 'So Easy (To Fall In Love)',
    artist: 'Olivia Dean',
    bpm: 240, // 8 beats = 2.0s — warm jazzy neo-soul descending chime
    notes: [
      { note: 'A5', beats: 1, bass: 'F4' },
      { note: 'G5', beats: 1 },
      { note: 'E5', beats: 1, bass: 'C4' },
      { note: 'F5', beats: 0.5 },
      { note: 'E5', beats: 0.5 },
      { note: 'D5', beats: 1, bass: 'G4' },
      { note: 'E5', beats: 1 },
      { note: 'C5', beats: 2, bass: 'C4' },
    ],
  },
  {
    monthIndex: 5,
    month: 'JUNE',
    title: 'I Knew It, I Knew You',
    artist: 'Taylor Swift',
    bpm: 240, // 8 beats = 2.0s — soaring melodic pop-ballad refrain
    notes: [
      { note: 'G5', beats: 1, bass: 'C4' },
      { note: 'G5', beats: 0.5 },
      { note: 'A5', beats: 0.5 },
      { note: 'G5', beats: 1, bass: 'G4' },
      { note: 'E5', beats: 1 },
      { note: 'F5', beats: 1, bass: 'F4' },
      { note: 'E5', beats: 1 },
      { note: 'D5', beats: 2, bass: 'G4' },
    ],
  },
  {
    monthIndex: 6,
    month: 'JULY',
    title: 'Lifetime (Reimagined)',
    artist: 'Ben&Ben',
    bpm: 240, // 8 beats = 2.0s — heartfelt acoustic OPM ballad melody
    notes: [
      { note: 'E5', beats: 1, bass: 'C4' },
      { note: 'F5', beats: 0.5 },
      { note: 'G5', beats: 1.5, bass: 'G4' },
      { note: 'E5', beats: 1 },
      { note: 'D5', beats: 1, bass: 'A4' },
      { note: 'C5', beats: 1 },
      { note: 'D5', beats: 2, bass: 'F4' },
    ],
  },
  {
    monthIndex: 7,
    month: 'AUGUST',
    title: "Ain't in LA",
    artist: 'Adéla',
    bpm: 240, // 8 beats = 2.0s — punchy upbeat dance-pop chime hook
    notes: [
      { note: 'B5', beats: 0.5, bass: 'E4' },
      { note: 'B5', beats: 0.5 },
      { note: 'A5', beats: 1 },
      { note: 'G5', beats: 0.5, bass: 'C4' },
      { note: 'F#5', beats: 0.5 },
      { note: 'G5', beats: 1 },
      { note: 'A5', beats: 1, bass: 'D4' },
      { note: 'B5', beats: 1 },
      { note: 'G5', beats: 2, bass: 'E4' },
    ],
  },
  {
    monthIndex: 8,
    month: 'SEPTEMBER',
    title: 'Na Para Bang',
    artist: 'Mariah Deborah',
    bpm: 240, // 8 beats = 2.0s — tender sweet lyrical OPM chime phrase
    notes: [
      { note: 'D5', beats: 1, bass: 'G4' },
      { note: 'G5', beats: 1 },
      { note: 'F#5', beats: 1, bass: 'D4' },
      { note: 'E5', beats: 1 },
      { note: 'D5', beats: 1, bass: 'C4' },
      { note: 'E5', beats: 1 },
      { note: 'G5', beats: 2, bass: 'G4' },
    ],
  },
  {
    monthIndex: 9,
    month: 'OCTOBER',
    title: 'I Just Might',
    artist: 'Bruno Mars',
    bpm: 240, // 8 beats = 2.0s — smooth silky R&B groove chime
    notes: [
      { note: 'A5', beats: 0.75, bass: 'F4' },
      { note: 'G5', beats: 0.75 },
      { note: 'F5', beats: 0.5 },
      { note: 'G5', beats: 1, bass: 'G4' },
      { note: 'A5', beats: 1 },
      { note: 'C6', beats: 1, bass: 'C4' },
      { note: 'A5', beats: 1 },
      { note: 'G5', beats: 2, bass: 'G4' },
    ],
  },
  {
    monthIndex: 10,
    month: 'NOVEMBER',
    title: 'All I Want For Christmas Is You',
    artist: 'Mariah Carey',
    bpm: 240, // 8 beats = 2.0s — iconic sparkling Christmas bell intro/chorus motif!
    notes: [
      { note: 'G5', beats: 0.5, bass: 'G4' },
      { note: 'B5', beats: 0.5 },
      { note: 'D6', beats: 1 },
      { note: 'C6', beats: 0.5, bass: 'C4' },
      { note: 'B5', beats: 0.5 },
      { note: 'A5', beats: 1 },
      { note: 'G5', beats: 1, bass: 'G4' },
      { note: 'E5', beats: 1 },
      { note: 'G5', beats: 2, bass: 'G4' },
    ],
  },
  {
    monthIndex: 11,
    month: 'DECEMBER',
    title: 'Santa Baby',
    artist: 'Eartha Kitt',
    bpm: 240, // 8 beats = 2.0s — playful jazzy swing "Santa baby..." motif!
    notes: [
      { note: 'G5', beats: 1, bass: 'C4' },
      { note: 'E5', beats: 1 },
      { note: 'C5', beats: 1, bass: 'A4' },
      { note: 'D5', beats: 1 },
      { note: 'E5', beats: 1, bass: 'D4' },
      { note: 'G5', beats: 1, bass: 'G4' },
      { note: 'A5', beats: 1 },
      { note: 'G5', beats: 1, bass: 'C4' },
    ],
  },
];
