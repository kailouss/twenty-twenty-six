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
 * Longest melody is September ("Na Para Bang", 17 notes across 2 lyrical ballad phrases ≈ 5.0s).
 * Every month gets 5.0 seconds total (2.5s per photo × 2 photos) so every chorus breathes naturally!
 */
export const MONTH_DURATION_SEC = 5.0;

export const MONTHLY_SONGS: MonthlySong[] = [
  // 1C. The Fate of Ophelia — Taylor Swift ("Saved my heart from the fate of Ophelia")
  // Notes: A A A A C A A A C F E D C (~3.6s at 120 BPM)
  {
    monthIndex: 0,
    month: 'JANUARY',
    title: 'The Fate of Ophelia',
    artist: 'Taylor Swift',
    bpm: 120,
    notes: [
      { note: 'A4', beats: 0.5, bass: 'F4', jingle: true },
      { note: 'A4', beats: 0.5 },
      { note: 'A4', beats: 0.75 },
      { note: 'A4', beats: 0.25 },
      { note: 'C5', beats: 0.75, bass: 'C4', jingle: true },
      { note: 'A4', beats: 0.25 },
      { note: 'A4', beats: 0.5 },
      { note: 'A4', beats: 0.5 },
      { note: 'C5', beats: 0.5, bass: 'G4', jingle: true },
      { note: 'F5', beats: 0.75 },
      { note: 'E5', beats: 0.5 },
      { note: 'D5', beats: 0.5 },
      { note: 'C5', beats: 1.25, bass: 'F4', jingle: true },
    ],
  },

  // 2B. Opalite — Taylor Swift ("Sleepless in the onyx night / But now the sky is opalite")
  // Notes: B A G E G A B | B B A G E G A B (~4.4s at 122 BPM)
  {
    monthIndex: 1,
    month: 'FEBRUARY',
    title: 'Opalite',
    artist: 'Taylor Swift',
    bpm: 122,
    notes: [
      { note: 'B5', beats: 0.75, bass: 'G4', jingle: true },
      { note: 'A5', beats: 0.5 },
      { note: 'G5', beats: 0.5 },
      { note: 'E5', beats: 0.5 },
      { note: 'G5', beats: 0.5, bass: 'E4', jingle: true },
      { note: 'A5', beats: 0.5 },
      { note: 'B5', beats: 1.0 },
      { note: null, beats: 0.25 },
      { note: 'B5', beats: 0.5, bass: 'C4', jingle: true },
      { note: 'B5', beats: 0.5 },
      { note: 'A5', beats: 0.5 },
      { note: 'G5', beats: 0.5 },
      { note: 'E5', beats: 0.5, bass: 'D4', jingle: true },
      { note: 'G5', beats: 0.5 },
      { note: 'A5', beats: 0.5 },
      { note: 'B5', beats: 1.25, bass: 'G4', jingle: true },
    ],
  },

  // 3A. Golden — HUNTR/X ("We're goin' up, up, up, it's our moment")
  // Notes: B B E E E E | B B D D A (~3.4s at 124 BPM)
  {
    monthIndex: 2,
    month: 'MARCH',
    title: 'Golden',
    artist: 'HUNTR/X',
    bpm: 124,
    notes: [
      { note: 'B4', beats: 0.5, bass: 'E4', jingle: true },
      { note: 'B4', beats: 0.5 },
      { note: 'E5', beats: 0.75, jingle: true },
      { note: 'E5', beats: 0.75 },
      { note: 'E5', beats: 0.5 },
      { note: 'E5', beats: 0.75, bass: 'G4', jingle: true },
      { note: null, beats: 0.25 },
      { note: 'B4', beats: 0.5, bass: 'D4', jingle: true },
      { note: 'B4', beats: 0.5 },
      { note: 'D5', beats: 0.75 },
      { note: 'D5', beats: 0.5 },
      { note: 'A4', beats: 1.25, bass: 'A4', jingle: true },
    ],
  },

  // 4A. Risk It All — Bruno Mars ("It's crazy, but it's true / There's nothing I won't do")
  // Notes: D G F# E D E | D G F# E D C# (~4.3s at 98 BPM)
  {
    monthIndex: 3,
    month: 'APRIL',
    title: 'Risk It All',
    artist: 'Bruno Mars',
    bpm: 98,
    notes: [
      { note: 'D5', beats: 0.5, bass: 'D4', jingle: true },
      { note: 'G5', beats: 0.75 },
      { note: 'F#5', beats: 0.5 },
      { note: 'E5', beats: 0.5 },
      { note: 'D5', beats: 0.5 },
      { note: 'E5', beats: 0.75, bass: 'G4', jingle: true },
      { note: null, beats: 0.25 },
      { note: 'D5', beats: 0.5, bass: 'C4', jingle: true },
      { note: 'G5', beats: 0.75 },
      { note: 'F#5', beats: 0.5 },
      { note: 'E5', beats: 0.5 },
      { note: 'D5', beats: 0.5 },
      { note: 'C#5', beats: 1.0, bass: 'A4', jingle: true },
    ],
  },

  // 5A. So Easy (To Fall In Love) — Olivia Dean ("So easy to fall in love / So come give me a call")
  // Notes: G G A B A G E | G G A B A G E D (~4.2s at 112 BPM)
  {
    monthIndex: 4,
    month: 'MAY',
    title: 'So Easy (To Fall In Love)',
    artist: 'Olivia Dean',
    bpm: 112,
    notes: [
      { note: 'G5', beats: 0.5, bass: 'C4', jingle: true },
      { note: 'G5', beats: 0.5 },
      { note: 'A5', beats: 0.75 },
      { note: 'B5', beats: 0.5 },
      { note: 'A5', beats: 0.5, bass: 'G4' },
      { note: 'G5', beats: 0.5 },
      { note: 'E5', beats: 0.75, jingle: true },
      { note: null, beats: 0.25 },
      { note: 'G5', beats: 0.5, bass: 'F4', jingle: true },
      { note: 'G5', beats: 0.5 },
      { note: 'A5', beats: 0.5 },
      { note: 'B5', beats: 0.5 },
      { note: 'A5', beats: 0.5, bass: 'G4' },
      { note: 'G5', beats: 0.5 },
      { note: 'E5', beats: 0.5 },
      { note: 'D5', beats: 0.75, jingle: true },
    ],
  },

  // 6C. I Knew It, I Knew You — Taylor Swift ("Man, it's been a while / But I knew it, I knew you")
  // Notes: A B C D C | E F E D E F E D (~4.2s at 108 BPM)
  {
    monthIndex: 5,
    month: 'JUNE',
    title: 'I Knew It, I Knew You',
    artist: 'Taylor Swift',
    bpm: 108,
    notes: [
      { note: 'A4', beats: 0.5, bass: 'F4', jingle: true },
      { note: 'B4', beats: 0.5 },
      { note: 'C5', beats: 0.75 },
      { note: 'D5', beats: 0.5 },
      { note: 'C5', beats: 0.75, bass: 'C4' },
      { note: null, beats: 0.25 },
      { note: 'E5', beats: 0.5, bass: 'G4', jingle: true },
      { note: 'F5', beats: 0.5 },
      { note: 'E5', beats: 0.5 },
      { note: 'D5', beats: 0.75 },
      { note: 'E5', beats: 0.5, bass: 'C4', jingle: true },
      { note: 'F5', beats: 0.5 },
      { note: 'E5', beats: 0.5 },
      { note: 'D5', beats: 1.0 },
    ],
  },

  // 7A. Lifetime (Reimagined) — Ben&Ben (Exact 9-note sheet music with 8va & exact eighth/quarter rhythm!)
  // Written: G4–B4–D5 | F#5–G5–F#5–D5–B4–D5  ->  8va: G5–B5–D6 | F#6–G6–F#6–D6–B5–D6 (~3.8s at 94 BPM)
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
      { note: 'D6', beats: 1.25, bass: 'B4', jingle: true },
    ],
  },

  // 8B. Ain't in LA — Adéla ("It's all a lie, the baddest... ain't in L.A.")
  // Notes: C G G E C D E D C (~3.2s at 118 BPM)
  {
    monthIndex: 7,
    month: 'AUGUST',
    title: "Ain't in LA",
    artist: 'Adéla',
    bpm: 118,
    notes: [
      { note: 'C5', beats: 0.5, bass: 'C4', jingle: true },
      { note: 'G5', beats: 0.75 },
      { note: 'G5', beats: 0.5 },
      { note: 'E5', beats: 0.75, bass: 'A4', jingle: true },
      { note: null, beats: 0.25 },
      { note: 'C5', beats: 0.5, bass: 'F4', jingle: true },
      { note: 'D5', beats: 0.5 },
      { note: 'E5', beats: 0.75 },
      { note: 'D5', beats: 0.5, bass: 'G4' },
      { note: 'C5', beats: 1.25, bass: 'C4', jingle: true },
    ],
  },

  // 9A. Na Para Bang — Mariah Deborah (LONGEST MELODY: 17 notes across 2 full OPM ballad phrases ≈ 5.0s!)
  // Notes: G E G G G G F E D | D E F F E D C D (8.0 beats at 96 BPM = exact 5.0s)
  {
    monthIndex: 8,
    month: 'SEPTEMBER',
    title: 'Na Para Bang',
    artist: 'Mariah Deborah',
    bpm: 96,
    notes: [
      { note: 'G5', beats: 0.5, bass: 'C4', jingle: true },
      { note: 'E5', beats: 0.5 },
      { note: 'G5', beats: 0.5 },
      { note: 'G5', beats: 0.25 },
      { note: 'G5', beats: 0.5 },
      { note: 'G5', beats: 0.25, bass: 'G4' },
      { note: 'F5', beats: 0.5 },
      { note: 'E5', beats: 0.5 },
      { note: 'D5', beats: 0.75, jingle: true },
      { note: null, beats: 0.25 },
      { note: 'D5', beats: 0.5, bass: 'F4', jingle: true },
      { note: 'E5', beats: 0.5 },
      { note: 'F5', beats: 0.5 },
      { note: 'F5', beats: 0.25 },
      { note: 'E5', beats: 0.5 },
      { note: 'D5', beats: 0.25, bass: 'G4' },
      { note: 'C5', beats: 0.5 },
      { note: 'D5', beats: 0.5, bass: 'C4', jingle: true },
    ],
  },

  // 10C. I Just Might — Bruno Mars ("I just might, I just might make her my baby")
  // Notes: F A C | F A C | A# A G F (~3.6s at 112 BPM)
  {
    monthIndex: 9,
    month: 'OCTOBER',
    title: 'I Just Might',
    artist: 'Bruno Mars',
    bpm: 112,
    notes: [
      { note: 'F5', beats: 0.5, bass: 'F4', jingle: true },
      { note: 'A5', beats: 0.5 },
      { note: 'C6', beats: 0.75 },
      { note: null, beats: 0.25 },
      { note: 'F5', beats: 0.5, bass: 'C4', jingle: true },
      { note: 'A5', beats: 0.5 },
      { note: 'C6', beats: 0.75 },
      { note: null, beats: 0.25 },
      { note: 'A#5', beats: 0.75, bass: 'G4', jingle: true },
      { note: 'A5', beats: 0.5 },
      { note: 'G5', beats: 0.5 },
      { note: 'F5', beats: 1.0, bass: 'F4', jingle: true },
    ],
  },

  // 11C. All I Want For Christmas Is You — Mariah Carey ("All I want for Christmas... is you")
  // Notes: B B A G G E D A | B A G (~3.4s at 136 BPM)
  {
    monthIndex: 10,
    month: 'NOVEMBER',
    title: 'All I Want For Christmas Is You',
    artist: 'Mariah Carey',
    bpm: 136,
    notes: [
      { note: 'B5', beats: 0.5, bass: 'G4', jingle: true },
      { note: 'B5', beats: 0.5 },
      { note: 'A5', beats: 0.75 },
      { note: 'G5', beats: 0.5 },
      { note: 'G5', beats: 0.5, bass: 'E4', jingle: true },
      { note: 'E5', beats: 0.75 },
      { note: 'D5', beats: 0.5 },
      { note: 'A5', beats: 1.0, bass: 'C4', jingle: true },
      { note: null, beats: 0.5 },
      { note: 'B5', beats: 0.5, bass: 'D4', jingle: true },
      { note: 'A5', beats: 0.5 },
      { note: 'G5', beats: 1.25, bass: 'G4', jingle: true },
    ],
  },

  // 12A. Santa Baby — Eartha Kitt ("Santa baby, slip a sable under the tree...")
  // Notes: G E C D E G A G (swing feel ~3.6s at 96 BPM)
  {
    monthIndex: 11,
    month: 'DECEMBER',
    title: 'Santa Baby',
    artist: 'Eartha Kitt',
    bpm: 96,
    notes: [
      { note: 'G5', beats: 0.75, bass: 'C4', jingle: true },
      { note: 'E5', beats: 0.5 },
      { note: 'C5', beats: 0.75, bass: 'A4' },
      { note: 'D5', beats: 0.75 },
      { note: 'E5', beats: 0.75, bass: 'D4', jingle: true },
      { note: 'G5', beats: 0.5 },
      { note: 'A5', beats: 0.75, bass: 'G4' },
      { note: 'G5', beats: 1.25, bass: 'C4', jingle: true },
    ],
  },
];

/**
 * Looped North Pole Landing & Inside House jingle:
 * "Mine" — Taylor Swift (G Major, natural 121 BPM with expressive chorus phrasing)
 *  "You made a rebel / Of a careless man's careful daughter /
 *   You are the best thing / That's ever been mine"
 */
export const MINE_LANDING_BPM = 121;
export const MINE_LANDING_NOTES: JingleStep[] = [
  // "You made a rebel" -> B B B A G G E D (C -> G)
  { note: 'B5', beats: 0.5, bass: 'C4', jingle: true },
  { note: 'B5', beats: 0.5 },
  { note: 'B5', beats: 0.75 },
  { note: 'A5', beats: 0.5 },
  { note: 'G5', beats: 0.5, bass: 'G4', jingle: true },
  { note: 'G5', beats: 0.5 },
  { note: 'E5', beats: 0.5 },
  { note: 'D5', beats: 0.75 },
  { note: null, beats: 0.25 },

  // "Of a careless man's careful daughter" -> D G G A B A G E D (D -> Em)
  { note: 'D5', beats: 0.5, bass: 'D4', jingle: true },
  { note: 'G5', beats: 0.5 },
  { note: 'G5', beats: 0.5 },
  { note: 'A5', beats: 0.5 },
  { note: 'B5', beats: 0.75, bass: 'E4', jingle: true },
  { note: 'A5', beats: 0.5 },
  { note: 'G5', beats: 0.5 },
  { note: 'E5', beats: 0.5 },
  { note: 'D5', beats: 1.0 },
  { note: null, beats: 0.25 },

  // "You are the best thing" -> B B B A G G E D (C -> G)
  { note: 'B5', beats: 0.5, bass: 'C4', jingle: true },
  { note: 'B5', beats: 0.5 },
  { note: 'B5', beats: 0.75 },
  { note: 'A5', beats: 0.5 },
  { note: 'G5', beats: 0.5, bass: 'G4', jingle: true },
  { note: 'G5', beats: 0.5 },
  { note: 'E5', beats: 0.5 },
  { note: 'D5', beats: 0.75 },
  { note: null, beats: 0.25 },

  // "That's ever been mine" -> D G G A B A G (D -> G)
  { note: 'D5', beats: 0.5, bass: 'D4', jingle: true },
  { note: 'G5', beats: 0.5 },
  { note: 'G5', beats: 0.5 },
  { note: 'A5', beats: 0.5 },
  { note: 'B5', beats: 0.75, bass: 'G4', jingle: true },
  { note: 'A5', beats: 0.5 },
  { note: 'G5', beats: 2.0, bass: 'G4', jingle: true },
  { note: null, beats: 0.5 },
];
