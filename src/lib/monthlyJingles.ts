export interface JingleStep {
  note: string | null; // null = musical rest
  beats: number;
  bass?: string;
  chord?: string[]; // full left-hand piano/celesta chord accompaniment
  jingle?: boolean;
}

export interface MonthlySong {
  monthIndex: number;
  month: string;
  title: string;
  artist: string;
  bpm: number;
  notes: JingleStep[];
}

/**
 * Every month gets 6.0 seconds total (3.0s per photo × 2 photos) so every single score
 * plays at its authentic tempo, rhythm, and full chord progression!
 */
export const MONTH_DURATION_SEC = 6.0;

// Reusable warm left-hand chord voicings (Octave 3–4)
const CHORD = {
  C: ['C3', 'E3', 'G3'],
  Cm: ['C3', 'Eb3', 'G3'],
  C7: ['C3', 'E3', 'G3', 'Bb3'],
  D: ['D3', 'F#3', 'A3'],
  D7: ['D3', 'F#3', 'A3', 'C4'],
  Dm7: ['D3', 'F3', 'A3', 'C4'],
  Em: ['E3', 'G3', 'B3'],
  E7: ['E3', 'G#3', 'B3', 'D4'],
  F: ['F3', 'A3', 'C4'],
  F6: ['F3', 'A3', 'C4', 'D4'],
  G: ['G3', 'B3', 'D4'],
  G7: ['G3', 'B3', 'D4', 'F4'],
  Gm: ['G3', 'Bb3', 'D4'],
  Gm7: ['G3', 'Bb3', 'D4', 'F4'],
  Gsm: ['G#3', 'B3', 'D#4'],
  A: ['A3', 'C#4', 'E4'],
  Am: ['A3', 'C4', 'E4'],
  Am7: ['A3', 'C4', 'E4', 'G4'],
  Bm: ['B3', 'D4', 'F#4'],
  Bm7: ['B3', 'D4', 'F#4', 'A4'],
  B7: ['B3', 'D#4', 'F#4', 'A4'],
  D_Fsharp: ['F#3', 'A3', 'D4'],
  G_B: ['B3', 'D4', 'G4'],
};

export const MONTHLY_SONGS: MonthlySong[] = [
  // 1. JANUARY — The Fate of Ophelia (Taylor Swift) — F Major: F -> C -> Gm (from Image 1)
  {
    monthIndex: 0,
    month: 'JANUARY',
    title: 'The Fate of Ophelia',
    artist: 'Taylor Swift',
    bpm: 124,
    notes: [
      { note: 'A5', beats: 1.0, chord: CHORD.F, jingle: true },
      { note: 'A5', beats: 0.5 },
      { note: 'A5', beats: 0.5 },
      { note: 'C6', beats: 1.0, chord: CHORD.F, jingle: true },
      { note: 'F5', beats: 0.5 },
      { note: 'E5', beats: 2.5, chord: CHORD.C, jingle: true },
      { note: null, beats: 1.0 },
      { note: 'C5', beats: 0.5 },
      { note: 'C5', beats: 1.0, chord: CHORD.C, jingle: true },
      { note: 'C5', beats: 1.0 },
      { note: 'C5', beats: 0.5 },
      { note: 'C5', beats: 0.5 },
      { note: 'C5', beats: 0.5 },
      { note: 'D5', beats: 1.0, chord: CHORD.Gm, jingle: true },
    ],
  },

  // 2. FEBRUARY — Opalite (Taylor Swift) — C Major: F -> C -> G -> Am -> G -> F (from Image 2)
  {
    monthIndex: 1,
    month: 'FEBRUARY',
    title: 'Opalite',
    artist: 'Taylor Swift',
    bpm: 126,
    notes: [
      { note: null, beats: 0.5, chord: CHORD.F },
      { note: 'F4', beats: 0.5 },
      { note: 'F5', beats: 1.0, chord: CHORD.C, jingle: true },
      { note: 'E5', beats: 0.5 },
      { note: 'D5', beats: 0.5 },
      { note: 'C5', beats: 0.5 },
      { note: 'C5', beats: 1.0, chord: CHORD.C, jingle: true },
      { note: 'C5', beats: 1.0 },
      { note: 'C5', beats: 0.5 },
      { note: 'D5', beats: 1.5, chord: CHORD.G, jingle: true },
      { note: 'E5', beats: 1.0, chord: CHORD.Am, jingle: true },
      { note: 'D5', beats: 1.0 },
      { note: 'C5', beats: 1.0, chord: CHORD.G },
      { note: 'B4', beats: 1.0 },
      { note: 'A4', beats: 1.25, chord: CHORD.F, jingle: true },
    ],
  },

  // 3. MARCH — Golden Hour (JVKE) — E Major, 6/8 (♩. = 64 -> 192 8th-BPM), Bars 1–3: A -> A -> G#m (5.625s)
  {
    monthIndex: 2,
    month: 'MARCH',
    title: 'Golden Hour',
    artist: 'JVKE',
    bpm: 192,
    notes: [
      // Bar 1 (A) — Beat 1
      { note: 'F#5', beats: 0.5, chord: CHORD.A, jingle: true },
      { note: 'G#5', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'C#6', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'G#5', beats: 0.5 },
      // Bar 1 (A) — Beat 2
      { note: 'F#5', beats: 0.5, chord: CHORD.A, jingle: true },
      { note: 'G#5', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'C#6', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'G#5', beats: 0.5 },
      // Bar 2 (A) — Beat 1
      { note: 'F#5', beats: 0.5, chord: CHORD.A, jingle: true },
      { note: 'G#5', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'C#6', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'G#5', beats: 0.5 },
      // Bar 2 (A) — Beat 2
      { note: 'F#5', beats: 0.5, chord: CHORD.A, jingle: true },
      { note: 'G#5', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'C#6', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'G#5', beats: 0.5 },
      // Bar 3 (G#m) — Beat 1
      { note: 'E5', beats: 0.5, chord: CHORD.Gsm, jingle: true },
      { note: 'G#5', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'C#6', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'G#5', beats: 0.5 },
      // Bar 3 (G#m) — Beat 2
      { note: 'E5', beats: 0.5, chord: CHORD.Gsm, jingle: true },
      { note: 'G#5', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'C#6', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'G#5', beats: 0.5 },
    ],
  },

  // 4. APRIL — Risk It All (Bruno Mars) — D Major: D -> G -> A -> D (from Image 4 + resolution)
  {
    monthIndex: 3,
    month: 'APRIL',
    title: 'Risk It All',
    artist: 'Bruno Mars',
    bpm: 98,
    notes: [
      { note: 'B4', beats: 0.25 },
      { note: 'G5', beats: 0.5, chord: CHORD.D, jingle: true },
      { note: 'F#5', beats: 1.0 },
      { note: 'E5', beats: 0.25 },
      { note: 'D5', beats: 0.25 },
      { note: 'E5', beats: 1.5, chord: CHORD.G, jingle: true },
      { note: null, beats: 0.25 },
      { note: 'B4', beats: 0.25 },
      { note: 'G5', beats: 0.5, chord: CHORD.G, jingle: true },
      { note: 'F#5', beats: 0.5 },
      { note: 'E5', beats: 0.5 },
      { note: 'D5', beats: 0.5 },
      { note: 'C#5', beats: 2.0, chord: CHORD.A, jingle: true },
      { note: 'B4', beats: 0.25 },
      { note: 'C#5', beats: 0.25 },
      { note: 'D5', beats: 1.0, chord: CHORD.D, jingle: true },
    ],
  },

  // 5. MAY — So Easy (To Fall In Love) (Olivia Dean) — C Major: F -> C -> Dm7 -> G7 -> C (from Image 5)
  {
    monthIndex: 4,
    month: 'MAY',
    title: 'So Easy (To Fall In Love)',
    artist: 'Olivia Dean',
    bpm: 132,
    notes: [
      { note: 'C5', beats: 0.5 },
      { note: 'A5', beats: 1.0, chord: CHORD.F, jingle: true },
      { note: 'G5', beats: 1.0 },
      { note: 'F5', beats: 1.0, chord: CHORD.C, jingle: true },
      { note: 'E5', beats: 1.0 },
      { note: 'F5', beats: 2.5, chord: CHORD.Dm7, jingle: true },
      { note: null, beats: 0.5 },
      { note: 'E5', beats: 0.5 },
      { note: 'D5', beats: 0.5 },
      { note: 'F5', beats: 2.5, chord: CHORD.G7, jingle: true },
      { note: null, beats: 0.5 },
      { note: 'G5', beats: 1.0, chord: CHORD.G7, jingle: true },
      { note: 'E5', beats: 0.25 },
      { note: 'D5', beats: 0.25 },
      { note: 'E5', beats: 1.5, chord: CHORD.C, jingle: true },
    ],
  },

  // 6. JUNE — I Knew It, I Knew You (Taylor Swift) — C Major: C -> G -> Am -> F (from Image 6)
  {
    monthIndex: 5,
    month: 'JUNE',
    title: 'I Knew It, I Knew You',
    artist: 'Taylor Swift',
    bpm: 128,
    notes: [
      { note: 'G4', beats: 0.35 },
      { note: 'G4', beats: 0.35 },
      { note: 'G4', beats: 0.35 },
      { note: 'G4', beats: 0.45 },
      { note: 'E5', beats: 1.0, chord: CHORD.C, jingle: true },
      { note: 'D5', beats: 1.0, chord: CHORD.C, jingle: true },
      { note: 'C5', beats: 1.75 },
      { note: 'E5', beats: 1.0, chord: CHORD.G, jingle: true },
      { note: 'D5', beats: 0.75 },
      { note: 'D5', beats: 0.35, chord: CHORD.Am },
      { note: 'D5', beats: 0.35 },
      { note: 'D5', beats: 0.35 },
      { note: 'D5', beats: 0.5 },
      { note: 'E5', beats: 0.75, jingle: true },
      { note: 'D5', beats: 1.0, chord: CHORD.F, jingle: true },
      { note: 'C5', beats: 1.75, chord: CHORD.F },
    ],
  },

  // 7. JULY — Lifetime (Reimagined) (Ben&Ben) — G Major (8va): Em -> G -> Bm -> C -> D -> G (5.90s)
  {
    monthIndex: 6,
    month: 'JULY',
    title: 'Lifetime (Reimagined)',
    artist: 'Ben&Ben',
    bpm: 94,
    notes: [
      { note: 'G5', beats: 0.5, jingle: true },
      { note: 'B5', beats: 0.5 },
      { note: 'D6', beats: 0.5 },
      { note: 'F#6', beats: 1.0, chord: CHORD.Em, jingle: true },
      { note: 'G6', beats: 1.0, chord: CHORD.G },
      { note: 'F#6', beats: 0.5, jingle: true },
      { note: 'D6', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'D6', beats: 1.0, chord: CHORD.Bm, jingle: true },
      { note: 'E6', beats: 0.5, chord: CHORD.C, jingle: true },
      { note: 'D6', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'A5', beats: 0.5, chord: CHORD.D },
      { note: 'B5', beats: 0.5 },
      { note: 'G5', beats: 0.75, chord: CHORD.G, jingle: true },
    ],
  },

  // 8. AUGUST — Golden (HUNTR/X) — G Major / E Minor: C -> D -> G -> D/F# -> Em (5.93s)
  {
    monthIndex: 7,
    month: 'AUGUST',
    title: 'Golden',
    artist: 'HUNTR/X',
    bpm: 124,
    notes: [
      { note: 'D5', beats: 0.33, jingle: true },
      { note: 'D5', beats: 0.33 },
      { note: 'G5', beats: 0.34 },
      { note: 'G5', beats: 1.0, chord: CHORD.C, jingle: true },
      { note: 'G5', beats: 1.0 },
      { note: 'G5', beats: 0.75, chord: CHORD.C, jingle: true },
      { note: 'D5', beats: 0.25 },
      { note: 'D5', beats: 0.75 },
      { note: 'F#5', beats: 0.25 },
      { note: 'F#5', beats: 1.0, chord: CHORD.D, jingle: true },
      { note: 'D5', beats: 1.0 },
      { note: 'F#5', beats: 0.33, chord: CHORD.G },
      { note: 'F#5', beats: 0.33 },
      { note: 'F#5', beats: 0.34 },
      { note: 'F#5', beats: 0.33 },
      { note: 'E5', beats: 0.33 },
      { note: 'E5', beats: 0.34 },
      { note: 'E5', beats: 0.5, chord: CHORD.G, jingle: true },
      { note: 'D5', beats: 0.5 },
      { note: null, beats: 0.25 },
      { note: 'F#5', beats: 0.25, chord: CHORD.D_Fsharp, jingle: true },
      { note: 'F#5', beats: 0.25 },
      { note: 'F#5', beats: 0.25 },
      { note: 'F#5', beats: 0.25 },
      { note: 'E5', beats: 0.25 },
      { note: 'E5', beats: 0.25 },
      { note: 'E5', beats: 0.25 },
      { note: 'D5', beats: 0.5, chord: CHORD.Em, jingle: true },
    ],
  },

  // 9. SEPTEMBER — Libu-Libong Buwan (Uuwian) (Kyle Raphael) — G Major: Am7 -> D7 -> Bm7 -> E7 (5.21s)
  {
    monthIndex: 8,
    month: 'SEPTEMBER',
    title: 'Libu-Libong Buwan (Uuwian)',
    artist: 'Kyle Raphael',
    bpm: 118,
    notes: [
      { note: 'D5', beats: 0.5, chord: CHORD.Am7, jingle: true },
      { note: 'E5', beats: 0.5 },
      { note: 'F#5', beats: 0.5 },
      { note: 'G5', beats: 0.75, chord: CHORD.Am7, jingle: true },
      { note: 'F#5', beats: 0.5 },
      { note: 'E5', beats: 0.5, chord: CHORD.D7 },
      { note: 'D5', beats: 0.5 },
      { note: 'C#5', beats: 0.5 },
      { note: 'D5', beats: 1.0, chord: CHORD.D7, jingle: true },
      { note: null, beats: 0.25 },
      { note: 'B4', beats: 0.5, chord: CHORD.Bm7, jingle: true },
      { note: 'C#5', beats: 0.5 },
      { note: 'D5', beats: 0.5 },
      { note: 'E5', beats: 0.75, chord: CHORD.E7, jingle: true },
      { note: 'D5', beats: 0.5 },
      { note: 'C#5', beats: 0.5 },
      { note: 'B4', beats: 1.5, chord: CHORD.E7, jingle: true },
    ],
  },

  // 10. OCTOBER — I Just Might (Bruno Mars) — F Major: F6 -> Gm7 -> F6 -> C7 -> F6 (5.89s)
  {
    monthIndex: 9,
    month: 'OCTOBER',
    title: 'I Just Might',
    artist: 'Bruno Mars',
    bpm: 112,
    notes: [
      { note: null, beats: 0.5, chord: CHORD.F6 },
      { note: 'C6', beats: 0.5, jingle: true },
      { note: 'A5', beats: 0.5 },
      { note: 'G5', beats: 0.5 },
      { note: 'A5', beats: 0.5, chord: CHORD.F6, jingle: true },
      { note: 'G5', beats: 0.5 },
      { note: 'E5', beats: 0.5 },
      { note: 'C5', beats: 0.25 },
      { note: 'D5', beats: 0.75, chord: CHORD.Gm7, jingle: true },
      { note: 'E5', beats: 1.5 },
      { note: null, beats: 0.5 },
      { note: 'C6', beats: 0.25, chord: CHORD.Gm7, jingle: true },
      { note: 'C6', beats: 0.25 },
      { note: 'C6', beats: 1.0, jingle: true },
      { note: 'A5', beats: 0.5, chord: CHORD.F6, jingle: true },
      { note: 'G5', beats: 0.5 },
      { note: 'A5', beats: 0.5, jingle: true },
      { note: 'G5', beats: 0.5 },
      { note: 'E5', beats: 0.5, chord: CHORD.C7 },
      { note: 'F5', beats: 0.5, chord: CHORD.F6, jingle: true },
    ],
  },

  // 11. NOVEMBER — All I Want For Christmas Is You (Mariah Carey) — G Major: G -> G/B -> B7 -> C -> Cm -> D (5.60s)
  {
    monthIndex: 10,
    month: 'NOVEMBER',
    title: 'All I Want For Christmas Is You',
    artist: 'Mariah Carey',
    bpm: 150,
    notes: [
      { note: 'G5', beats: 1.0, chord: CHORD.G, jingle: true },
      { note: 'A5', beats: 1.0 },
      { note: 'F#5', beats: 1.0, chord: CHORD.G, jingle: true },
      { note: 'G5', beats: 0.5 },
      { note: 'E5', beats: 1.0, chord: CHORD.G_B, jingle: true },
      { note: 'F#5', beats: 1.0 },
      { note: 'D#5', beats: 1.5, chord: CHORD.B7, jingle: true },
      { note: 'F#5', beats: 1.0, chord: CHORD.B7 },
      { note: 'G5', beats: 1.0, chord: CHORD.C, jingle: true },
      { note: 'A5', beats: 1.0 },
      { note: 'F#5', beats: 1.0, chord: CHORD.C, jingle: true },
      { note: 'G5', beats: 0.5 },
      { note: 'E5', beats: 1.0, chord: CHORD.Cm, jingle: true },
      { note: 'F#5', beats: 1.5, chord: CHORD.D, jingle: true },
    ],
  },

  // 12. DECEMBER — Santa Baby (Eartha Kitt) — C Major: Dm7 -> G7 -> C -> G7 -> C -> G7 -> C (5.85s)
  {
    monthIndex: 11,
    month: 'DECEMBER',
    title: 'Santa Baby',
    artist: 'Eartha Kitt',
    bpm: 118,
    notes: [
      { note: null, beats: 0.5, chord: CHORD.Dm7 },
      { note: 'A4', beats: 0.5, jingle: true },
      { note: 'D5', beats: 0.5 },
      { note: 'B4', beats: 0.5, chord: CHORD.G7 },
      { note: 'D5', beats: 0.5 },
      { note: 'A4', beats: 0.5, chord: CHORD.G7, jingle: true },
      { note: 'F5', beats: 0.5 },
      { note: 'E5', beats: 0.5, chord: CHORD.C, jingle: true },
      { note: 'F5', beats: 0.5 },
      { note: 'E5', beats: 0.5 },
      { note: 'F5', beats: 0.5, jingle: true },
      { note: 'Eb5', beats: 0.5, chord: CHORD.G7 },
      { note: 'D5', beats: 0.5 },
      { note: 'B4', beats: 0.5 },
      { note: 'A4', beats: 1.5, chord: CHORD.C, jingle: true },
      { note: 'D5', beats: 0.5, chord: CHORD.G7, jingle: true },
      { note: 'A4', beats: 1.5 },
      { note: 'G4', beats: 1.0, chord: CHORD.C, jingle: true },
    ],
  },
];

/**
 * Looped Inside-House music:
 * "Mine" — Taylor Swift (G Major, 4/4, 120 BPM: C -> C -> G -> D -> Em/D -> C -> G -> D -> Em/D)
 */
export const MINE_HOUSE_BPM = 120;
export const MINE_HOUSE_NOTES: JingleStep[] = [
  // Bar 1 (C)
  { note: null, beats: 1.0, chord: CHORD.C },
  { note: 'G5', beats: 0.5, jingle: true },
  { note: 'G5', beats: 0.5 },
  { note: 'A5', beats: 0.5, chord: CHORD.C },
  { note: 'B5', beats: 0.5 },
  { note: 'G5', beats: 1.0, jingle: true },

  // Bar 2 (C)
  { note: null, beats: 1.0, chord: CHORD.C },
  { note: 'B5', beats: 0.5, jingle: true },
  { note: 'A5', beats: 0.5 },
  { note: 'A5', beats: 0.5, chord: CHORD.C },
  { note: 'G5', beats: 0.5 },
  { note: 'G5', beats: 0.5, jingle: true },
  { note: 'G5', beats: 0.5 },

  // Bar 3 (G)
  { note: 'A5', beats: 0.5, chord: CHORD.G, jingle: true },
  { note: 'G5', beats: 0.5 },
  { note: 'A5', beats: 1.0 },
  { note: 'A5', beats: 0.5, chord: CHORD.G, jingle: true },
  { note: 'B5', beats: 0.5 },
  { note: 'A5', beats: 0.5 },
  { note: 'G5', beats: 0.5 },

  // Bar 4 (D)
  { note: null, beats: 0.5, chord: CHORD.D },
  { note: 'G5', beats: 0.5 },
  { note: 'B5', beats: 0.5, jingle: true },
  { note: 'A5', beats: 0.5 },
  { note: 'A5', beats: 0.5, chord: CHORD.D },
  { note: 'A5', beats: 0.5 },
  { note: 'G5', beats: 0.5, jingle: true },
  { note: 'A5', beats: 0.5 },

  // Bar 5 (Em -> D)
  { note: null, beats: 1.0, chord: CHORD.Em },
  { note: 'G5', beats: 0.5, jingle: true },
  { note: 'G5', beats: 0.5 },
  { note: 'A5', beats: 1.0, chord: CHORD.D, jingle: true },
  { note: 'G5', beats: 1.0 },

  // Bar 6 (C)
  { note: null, beats: 0.5, chord: CHORD.C },
  { note: 'G5', beats: 0.5 },
  { note: 'B5', beats: 0.5, jingle: true },
  { note: 'A5', beats: 0.5 },
  { note: 'A5', beats: 0.5, chord: CHORD.C },
  { note: 'G5', beats: 0.5 },
  { note: 'G5', beats: 0.5, jingle: true },
  { note: 'G5', beats: 0.5 },

  // Bar 7 (G)
  { note: 'A5', beats: 0.5, chord: CHORD.G, jingle: true },
  { note: 'G5', beats: 0.5 },
  { note: 'A5', beats: 1.0 },
  { note: 'A5', beats: 0.5, chord: CHORD.G, jingle: true },
  { note: 'B5', beats: 0.5 },
  { note: 'A5', beats: 0.5 },
  { note: 'G5', beats: 0.5 },

  // Bar 8 (D)
  { note: null, beats: 0.5, chord: CHORD.D },
  { note: 'B5', beats: 0.5, jingle: true },
  { note: 'B5', beats: 0.5 },
  { note: 'A5', beats: 0.5 },
  { note: 'A5', beats: 1.0, chord: CHORD.D, jingle: true },
  { note: 'G5', beats: 1.0 },

  // Bar 9 (Em -> D)
  { note: null, beats: 0.5, chord: CHORD.Em },
  { note: 'G5', beats: 0.5 },
  { note: 'B5', beats: 0.5, jingle: true },
  { note: 'G5', beats: 0.5 },
  { note: 'D5', beats: 1.0, chord: CHORD.D, jingle: true },
  { note: 'G5', beats: 1.0 },
];
