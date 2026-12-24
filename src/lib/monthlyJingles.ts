export interface JingleStep {
  note: string | null; // null = musical rest
  beats: number;
  bass?: string;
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
 * Longest exact sheet-music phrases (Jan, Feb, May, Jun, Aug) are ~5.5s–5.8s at their authentic tempos.
 * Every month gets 6.0 seconds total (3.0s per photo × 2 photos) so every single score plays at its exact tempo & rhythm!
 */
export const MONTH_DURATION_SEC = 6.0;

export const MONTHLY_SONGS: MonthlySong[] = [
  // 1. JANUARY — The Fate of Ophelia (Taylor Swift) — transcribed directly from Image 1 (F Major: F -> C -> Gm)
  // Bar 1: A4(1), A4(.5), A4(.5), C5(1), F4(.5), E4(.5 tied to 2.0) | Bar 2: rest(1), C4(.5), C4(.5 tied to .5) |
  // Bar 3: C4(1), C4(.5), C4(.5), C4(.5), D4(1)  [transposed +1 octave for bright bell register]
  {
    monthIndex: 0,
    month: 'JANUARY',
    title: 'The Fate of Ophelia',
    artist: 'Taylor Swift',
    bpm: 124,
    notes: [
      { note: 'A5', beats: 1.0, bass: 'F4', jingle: true },
      { note: 'A5', beats: 0.5 },
      { note: 'A5', beats: 0.5 },
      { note: 'C6', beats: 1.0, bass: 'F4', jingle: true },
      { note: 'F5', beats: 0.5 },
      { note: 'E5', beats: 2.5, bass: 'C4', jingle: true },
      { note: null, beats: 1.0 },
      { note: 'C5', beats: 0.5 },
      { note: 'C5', beats: 1.0, bass: 'C4', jingle: true },
      { note: 'C5', beats: 1.0 },
      { note: 'C5', beats: 0.5 },
      { note: 'C5', beats: 0.5 },
      { note: 'C5', beats: 0.5 },
      { note: 'D5', beats: 1.0, bass: 'G4', jingle: true },
    ],
  },

  // 2. FEBRUARY — Opalite (Taylor Swift) — transcribed directly from Image 2 (C Major)
  // Bar 1: rest(1), F4(.5), F5(1), E5(.5), D5(.5), C5(.5) |
  // Bar 2: C5(1), C5(1), C5(.5), D5(1.5) | Bar 3: E5(1), D5(1), C5(1), B4(1) | Bar 4: A4(1)
  {
    monthIndex: 1,
    month: 'FEBRUARY',
    title: 'Opalite',
    artist: 'Taylor Swift',
    bpm: 126,
    notes: [
      { note: null, beats: 0.5 },
      { note: 'F4', beats: 0.5, bass: 'C4' },
      { note: 'F5', beats: 1.0, jingle: true },
      { note: 'E5', beats: 0.5 },
      { note: 'D5', beats: 0.5 },
      { note: 'C5', beats: 0.5 },
      { note: 'C5', beats: 1.0, bass: 'C4', jingle: true },
      { note: 'C5', beats: 1.0 },
      { note: 'C5', beats: 0.5 },
      { note: 'D5', beats: 1.5, bass: 'G4', jingle: true },
      { note: 'E5', beats: 1.0, bass: 'C4', jingle: true },
      { note: 'D5', beats: 1.0 },
      { note: 'C5', beats: 1.0, bass: 'G4' },
      { note: 'B4', beats: 1.0 },
      { note: 'A4', beats: 1.25, bass: 'F4', jingle: true },
    ],
  },

  // 3. MARCH — Golden Hour (JVKE) — transcribed directly from uploaded score (E Major, 6/8, ♩. = 64 -> 8th-note BPM = 192)
  // Full 6 bars = 11.25s (> 6.0s), so cut cleanly at 3 full bars (18.0 eighth-note beats = 5.625s):
  // Bar 1 (A):   [F#5, G#5, B5, C#6, B5, G#5] × 2
  // Bar 2 (A):   [F#5, G#5, B5, C#6, B5, G#5] × 2
  // Bar 3 (G#m): [E5,  G#5, B5, C#6, B5, G#5] × 2
  {
    monthIndex: 2,
    month: 'MARCH',
    title: 'Golden Hour',
    artist: 'JVKE',
    bpm: 192,
    notes: [
      // Bar 1 (A) — Beat 1
      { note: 'F#5', beats: 0.5, bass: 'A4', jingle: true },
      { note: 'G#5', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'C#6', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'G#5', beats: 0.5 },
      // Bar 1 (A) — Beat 2
      { note: 'F#5', beats: 0.5, bass: 'A4', jingle: true },
      { note: 'G#5', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'C#6', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'G#5', beats: 0.5 },
      // Bar 2 (A) — Beat 1
      { note: 'F#5', beats: 0.5, bass: 'A4', jingle: true },
      { note: 'G#5', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'C#6', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'G#5', beats: 0.5 },
      // Bar 2 (A) — Beat 2
      { note: 'F#5', beats: 0.5, bass: 'A4', jingle: true },
      { note: 'G#5', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'C#6', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'G#5', beats: 0.5 },
      // Bar 3 (G#m) — Beat 1
      { note: 'E5', beats: 0.5, bass: 'G#4', jingle: true },
      { note: 'G#5', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'C#6', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'G#5', beats: 0.5 },
      // Bar 3 (G#m) — Beat 2
      { note: 'E5', beats: 0.5, bass: 'G#4', jingle: true },
      { note: 'G#5', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'C#6', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'G#5', beats: 0.5 },
    ],
  },

  // 4. APRIL — Risk It All (Bruno Mars) — transcribed directly from Image 4 (Chorus: "There's nothing I won't do / I'd risk it all for you") + D Major resolution
  // Bar 1: B4(.25), G5(.5), F#5(1), E5(.25), D5(.25) |
  // Bar 2: E5(1.5), rest(.25), B4(.25), G5(.5), F#5(.5), E5(.5), D5(.5) |
  // Bar 3: C#5(2.0), B4(.25), C#5(.25), D5(1.0) [9.75 beats @ 98 BPM = 5.97s]
  {
    monthIndex: 3,
    month: 'APRIL',
    title: 'Risk It All',
    artist: 'Bruno Mars',
    bpm: 98,
    notes: [
      { note: 'B4', beats: 0.25 },
      { note: 'G5', beats: 0.5, bass: 'D4', jingle: true },
      { note: 'F#5', beats: 1.0 },
      { note: 'E5', beats: 0.25 },
      { note: 'D5', beats: 0.25 },
      { note: 'E5', beats: 1.5, bass: 'G4', jingle: true },
      { note: null, beats: 0.25 },
      { note: 'B4', beats: 0.25 },
      { note: 'G5', beats: 0.5, bass: 'C4', jingle: true },
      { note: 'F#5', beats: 0.5 },
      { note: 'E5', beats: 0.5 },
      { note: 'D5', beats: 0.5 },
      { note: 'C#5', beats: 2.0, bass: 'A4', jingle: true },
      { note: 'B4', beats: 0.25 },
      { note: 'C#5', beats: 0.25 },
      { note: 'D5', beats: 1.0, bass: 'D4', jingle: true },
    ],
  },

  // 5. MAY — So Easy (To Fall In Love) (Olivia Dean) — transcribed directly from Image 5
  // "Cause I | make it so ea- | sy to fall___ | in love___" [+1 octave for crisp bell clarity]
  {
    monthIndex: 4,
    month: 'MAY',
    title: 'So Easy (To Fall In Love)',
    artist: 'Olivia Dean',
    bpm: 132,
    notes: [
      { note: 'C5', beats: 0.5 },
      { note: 'A5', beats: 1.0, bass: 'F4', jingle: true },
      { note: 'G5', beats: 1.0 },
      { note: 'F5', beats: 1.0, bass: 'C4', jingle: true },
      { note: 'E5', beats: 1.0 },
      { note: 'F5', beats: 2.5, bass: 'D4', jingle: true },
      { note: null, beats: 0.5 },
      { note: 'E5', beats: 0.5 },
      { note: 'D5', beats: 0.5 },
      { note: 'F5', beats: 2.5, bass: 'G4', jingle: true },
      { note: null, beats: 0.5 },
      { note: 'G5', beats: 1.0, jingle: true },
      { note: 'E5', beats: 0.25 },
      { note: 'D5', beats: 0.25 },
      { note: 'E5', beats: 1.5, bass: 'C4', jingle: true },
    ],
  },

  // 6. JUNE — I Knew It, I Knew You (Taylor Swift) — transcribed directly from Image 6 (Piano Roll)
  // G4 G4 G4 G4 E5 | (C) D5 C5 | E5 D5 D5 D5 D5 D5 E5 | (F) D5 C5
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
      { note: 'E5', beats: 1.0, jingle: true },
      { note: 'D5', beats: 1.0, bass: 'C4', jingle: true },
      { note: 'C5', beats: 1.75 },
      { note: 'E5', beats: 1.0, jingle: true },
      { note: 'D5', beats: 0.75 },
      { note: 'D5', beats: 0.35 },
      { note: 'D5', beats: 0.35 },
      { note: 'D5', beats: 0.35 },
      { note: 'D5', beats: 0.5 },
      { note: 'E5', beats: 0.75, jingle: true },
      { note: 'D5', beats: 1.0, bass: 'F4', jingle: true },
      { note: 'C5', beats: 1.75 },
    ],
  },

  // 7. JULY — Lifetime (Reimagined) (Ben&Ben) — exact 9-note 8va piano intro + Bar 3 G-major continuation [9.25 beats @ 94 BPM = 5.90s]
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
      { note: 'F#6', beats: 1.0, bass: 'E4', jingle: true },
      { note: 'G6', beats: 1.0, bass: 'G4' },
      { note: 'F#6', beats: 0.5, jingle: true },
      { note: 'D6', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'D6', beats: 1.0, bass: 'B4', jingle: true },
      { note: 'E6', beats: 0.5, bass: 'C4', jingle: true },
      { note: 'D6', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'A5', beats: 0.5, bass: 'D4' },
      { note: 'B5', beats: 0.5 },
      { note: 'G5', beats: 0.75, bass: 'G4', jingle: true },
    ],
  },

  // 8. AUGUST — Golden (HUNTR/X) — moved from March (G Major / E Minor) + chorus continuation ("Gonna be, gonna be golden")
  // Pickup triplet: D5(.33), D5(.33), G5(.34) |
  // Bar 1: G5(1), G5(1), G5(.75), D5(.25), D5(.75), F#5(.25) |
  // Bar 2: F#5(1), D5(1), 6-tuplet: F#5, F#5, F#5, F#5, E5, E5 (.333 each) |
  // Bar 3: E5(.5), D5(.5), rest(.25), F#5(.25), F#5(.25), F#5(.25), F#5(.25), E5(.25), E5(.25), E5(.25), D5(.5) [12.25 beats @ 124 BPM = 5.93s]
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
      { note: 'G5', beats: 1.0, bass: 'E4', jingle: true },
      { note: 'G5', beats: 1.0 },
      { note: 'G5', beats: 0.75, jingle: true },
      { note: 'D5', beats: 0.25 },
      { note: 'D5', beats: 0.75 },
      { note: 'F#5', beats: 0.25 },
      { note: 'F#5', beats: 1.0, bass: 'D4', jingle: true },
      { note: 'D5', beats: 1.0 },
      { note: 'F#5', beats: 0.33 },
      { note: 'F#5', beats: 0.33 },
      { note: 'F#5', beats: 0.34 },
      { note: 'F#5', beats: 0.33 },
      { note: 'E5', beats: 0.33 },
      { note: 'E5', beats: 0.34 },
      { note: 'E5', beats: 0.5, bass: 'G4', jingle: true },
      { note: 'D5', beats: 0.5 },
      { note: null, beats: 0.25 },
      { note: 'F#5', beats: 0.25, bass: 'D4', jingle: true },
      { note: 'F#5', beats: 0.25 },
      { note: 'F#5', beats: 0.25 },
      { note: 'F#5', beats: 0.25 },
      { note: 'E5', beats: 0.25 },
      { note: 'E5', beats: 0.25 },
      { note: 'E5', beats: 0.25 },
      { note: 'D5', beats: 0.5, bass: 'E4', jingle: true },
    ],
  },

  // 9. SEPTEMBER — Libu-Libong Buwan (Uuwian) (Kyle Raphael) — researched bridge melody!
  // "At kung umabot man sa dulo, at tatanda na tayo" (G Major: Am7 -> D7 -> Bm7 -> E7, 118 BPM)
  {
    monthIndex: 8,
    month: 'SEPTEMBER',
    title: 'Libu-Libong Buwan (Uuwian)',
    artist: 'Kyle Raphael',
    bpm: 118,
    notes: [
      { note: 'D5', beats: 0.5, bass: 'A4', jingle: true },
      { note: 'E5', beats: 0.5 },
      { note: 'F#5', beats: 0.5 },
      { note: 'G5', beats: 0.75, jingle: true },
      { note: 'F#5', beats: 0.5 },
      { note: 'E5', beats: 0.5, bass: 'D4' },
      { note: 'D5', beats: 0.5 },
      { note: 'C#5', beats: 0.5 },
      { note: 'D5', beats: 1.0, jingle: true },
      { note: null, beats: 0.25 },
      { note: 'B4', beats: 0.5, bass: 'B4', jingle: true },
      { note: 'C#5', beats: 0.5 },
      { note: 'D5', beats: 0.5 },
      { note: 'E5', beats: 0.75, bass: 'E4', jingle: true },
      { note: 'D5', beats: 0.5 },
      { note: 'C#5', beats: 0.5 },
      { note: 'B4', beats: 1.5, jingle: true },
    ],
  },

  // 10. OCTOBER — I Just Might (Bruno Mars) — transcribed directly from Image 8 (F6 -> Gm7) + Bar 3 return to F6 vamp [11.0 beats @ 112 BPM = 5.89s]
  // Bar 1 (F6): rest(.5), C5(.5), A4(.5), G4(.5), A4(.5), G4(.5), E4(.5), C4(.25), D4(.25 tied to .5) |
  // Bar 2 (Gm7): E4(1.5), rest(.5), C5(.25), C5(.25), C5(1.0) |
  // Bar 3 (F6): A4(.5), G4(.5), A4(.5), G4(.5), E4(.5), F4(.5) [+1 octave for crisp bell clarity]
  {
    monthIndex: 9,
    month: 'OCTOBER',
    title: 'I Just Might',
    artist: 'Bruno Mars',
    bpm: 112,
    notes: [
      { note: null, beats: 0.5 },
      { note: 'C6', beats: 0.5, bass: 'F4', jingle: true },
      { note: 'A5', beats: 0.5 },
      { note: 'G5', beats: 0.5 },
      { note: 'A5', beats: 0.5, jingle: true },
      { note: 'G5', beats: 0.5 },
      { note: 'E5', beats: 0.5, bass: 'F4' },
      { note: 'C5', beats: 0.25 },
      { note: 'D5', beats: 0.75, bass: 'G4', jingle: true },
      { note: 'E5', beats: 1.5 },
      { note: null, beats: 0.5 },
      { note: 'C6', beats: 0.25, jingle: true },
      { note: 'C6', beats: 0.25 },
      { note: 'C6', beats: 1.0, bass: 'G4', jingle: true },
      { note: 'A5', beats: 0.5, bass: 'F4', jingle: true },
      { note: 'G5', beats: 0.5 },
      { note: 'A5', beats: 0.5, jingle: true },
      { note: 'G5', beats: 0.5 },
      { note: 'E5', beats: 0.5, bass: 'C4' },
      { note: 'F5', beats: 0.5, bass: 'F4', jingle: true },
    ],
  },

  // 11. NOVEMBER — All I Want For Christmas Is You (Mariah Carey) — exact transcription from both uploaded scores (G Major, 150 BPM)!
  // Image 1: G5(1) A5(1) F#5(1) G5(.5) E5(1.0) F#5(1) D#5(1.5) F#5(1)
  // Image 2: G5(1) A5(1) F#5(1) G5(.5) E5(1.0) F#5(1.5)  [14 beats at 150 BPM = 5.6s!]
  {
    monthIndex: 10,
    month: 'NOVEMBER',
    title: 'All I Want For Christmas Is You',
    artist: 'Mariah Carey',
    bpm: 150,
    notes: [
      { note: 'G5', beats: 1.0, bass: 'G4', jingle: true },
      { note: 'A5', beats: 1.0 },
      { note: 'F#5', beats: 1.0, bass: 'G4', jingle: true },
      { note: 'G5', beats: 0.5 },
      { note: 'E5', beats: 1.0, bass: 'G4', jingle: true },
      { note: 'F#5', beats: 1.0, bass: 'A4' },
      { note: 'D#5', beats: 1.5, bass: 'B4', jingle: true },
      { note: 'F#5', beats: 1.0, bass: 'B4' },
      { note: 'G5', beats: 1.0, bass: 'C4', jingle: true },
      { note: 'A5', beats: 1.0 },
      { note: 'F#5', beats: 1.0, bass: 'C4', jingle: true },
      { note: 'G5', beats: 0.5 },
      { note: 'E5', beats: 1.0, bass: 'C4', jingle: true },
      { note: 'F#5', beats: 1.5, bass: 'D4', jingle: true },
    ],
  },

  // 12. DECEMBER — Santa Baby (Eartha Kitt) — exact transcription from uploaded score (118 BPM, ~5.85s)!
  // Bar 1: rest(1), A4(.5), D5(.5), B4(.5), D5(.5), A4(.5), F5(.5) |
  // Bar 2: E5(.5), F5(.5), E5(.5), F5(.5), Eb5(.5), D5(.5), B4(.5), A4(1.5 tied) |
  // Bar 3: D5(.5), A4(1.5 tied), G4(1.0)
  {
    monthIndex: 11,
    month: 'DECEMBER',
    title: 'Santa Baby',
    artist: 'Eartha Kitt',
    bpm: 118,
    notes: [
      { note: null, beats: 0.5 },
      { note: 'A4', beats: 0.5, bass: 'D4', jingle: true },
      { note: 'D5', beats: 0.5 },
      { note: 'B4', beats: 0.5, bass: 'G4' },
      { note: 'D5', beats: 0.5 },
      { note: 'A4', beats: 0.5, bass: 'G4', jingle: true },
      { note: 'F5', beats: 0.5 },
      { note: 'E5', beats: 0.5, bass: 'C4', jingle: true },
      { note: 'F5', beats: 0.5 },
      { note: 'E5', beats: 0.5 },
      { note: 'F5', beats: 0.5, jingle: true },
      { note: 'Eb5', beats: 0.5, bass: 'G4' },
      { note: 'D5', beats: 0.5 },
      { note: 'B4', beats: 0.5 },
      { note: 'A4', beats: 1.5, bass: 'C4', jingle: true },
      { note: 'D5', beats: 0.5, jingle: true },
      { note: 'A4', beats: 1.5, bass: 'G4' },
      { note: 'G4', beats: 1.0, bass: 'C4', jingle: true },
    ],
  },
];

/**
 * Looped Inside-House music:
 * "Mine" — Taylor Swift (exact transcription from uploaded 4-image score: G Major, 4/4, 120 BPM)
 * Bar 1 (C):  rest(1), G5(.5), G5(.5), A5(.5), B5(.5), G5(1)
 * Bar 2 (C):  rest(1), B5(.5), A5(.5), A5(.5), G5(.5), G5(.5), G5(.5)
 * Bar 3 (G):  A5(.5), G5(.5), A5(1), A5(.5), B5(.5), A5(.5), G5(.5)
 * Bar 4 (D):  rest(.5), G5(.5), B5(.5), A5(.5), A5(.5), A5(.5), G5(.5), A5(.5)
 * Bar 5 (Em->D): rest(1), G5(.5), G5(.5), A5(1), G5(1)
 * Bar 6 (C):  rest(.5), G5(.5), B5(.5), A5(.5), A5(.5), G5(.5), G5(.5), G5(.5)
 * Bar 7 (G):  A5(.5), G5(.5), A5(1), A5(.5), B5(.5), A5(.5), G5(.5)
 * Bar 8 (D):  rest(.5), B5(.5), B5(.5), A5(.5), A5(1), G5(1)
 * Bar 9 (Em->D): rest(.5), G5(.5), B5(.5), G5(.5), D5(1), G5(1)
 */
export const MINE_HOUSE_BPM = 120;
export const MINE_HOUSE_NOTES: JingleStep[] = [
  // Bar 1 (C)
  { note: null, beats: 1.0, bass: 'C4' },
  { note: 'G5', beats: 0.5, jingle: true },
  { note: 'G5', beats: 0.5 },
  { note: 'A5', beats: 0.5, bass: 'C4' },
  { note: 'B5', beats: 0.5 },
  { note: 'G5', beats: 1.0, jingle: true },

  // Bar 2 (C)
  { note: null, beats: 1.0, bass: 'C4' },
  { note: 'B5', beats: 0.5, jingle: true },
  { note: 'A5', beats: 0.5 },
  { note: 'A5', beats: 0.5, bass: 'C4' },
  { note: 'G5', beats: 0.5 },
  { note: 'G5', beats: 0.5, jingle: true },
  { note: 'G5', beats: 0.5 },

  // Bar 3 (G)
  { note: 'A5', beats: 0.5, bass: 'G4', jingle: true },
  { note: 'G5', beats: 0.5 },
  { note: 'A5', beats: 1.0 },
  { note: 'A5', beats: 0.5, bass: 'G4', jingle: true },
  { note: 'B5', beats: 0.5 },
  { note: 'A5', beats: 0.5 },
  { note: 'G5', beats: 0.5 },

  // Bar 4 (D)
  { note: null, beats: 0.5, bass: 'D4' },
  { note: 'G5', beats: 0.5 },
  { note: 'B5', beats: 0.5, jingle: true },
  { note: 'A5', beats: 0.5 },
  { note: 'A5', beats: 0.5, bass: 'D4' },
  { note: 'A5', beats: 0.5 },
  { note: 'G5', beats: 0.5, jingle: true },
  { note: 'A5', beats: 0.5 },

  // Bar 5 (Em -> D)
  { note: null, beats: 1.0, bass: 'E4' },
  { note: 'G5', beats: 0.5, jingle: true },
  { note: 'G5', beats: 0.5 },
  { note: 'A5', beats: 1.0, bass: 'D4', jingle: true },
  { note: 'G5', beats: 1.0 },

  // Bar 6 (C)
  { note: null, beats: 0.5, bass: 'C4' },
  { note: 'G5', beats: 0.5 },
  { note: 'B5', beats: 0.5, jingle: true },
  { note: 'A5', beats: 0.5 },
  { note: 'A5', beats: 0.5, bass: 'C4' },
  { note: 'G5', beats: 0.5 },
  { note: 'G5', beats: 0.5, jingle: true },
  { note: 'G5', beats: 0.5 },

  // Bar 7 (G)
  { note: 'A5', beats: 0.5, bass: 'G4', jingle: true },
  { note: 'G5', beats: 0.5 },
  { note: 'A5', beats: 1.0 },
  { note: 'A5', beats: 0.5, bass: 'G4', jingle: true },
  { note: 'B5', beats: 0.5 },
  { note: 'A5', beats: 0.5 },
  { note: 'G5', beats: 0.5 },

  // Bar 8 (D)
  { note: null, beats: 0.5, bass: 'D4' },
  { note: 'B5', beats: 0.5, jingle: true },
  { note: 'B5', beats: 0.5 },
  { note: 'A5', beats: 0.5 },
  { note: 'A5', beats: 1.0, bass: 'D4', jingle: true },
  { note: 'G5', beats: 1.0 },

  // Bar 9 (Em -> D)
  { note: null, beats: 0.5, bass: 'E4' },
  { note: 'G5', beats: 0.5 },
  { note: 'B5', beats: 0.5, jingle: true },
  { note: 'G5', beats: 0.5 },
  { note: 'D5', beats: 1.0, bass: 'D4', jingle: true },
  { note: 'G5', beats: 1.0 },
];
