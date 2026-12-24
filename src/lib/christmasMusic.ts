import {
  MINE_HOUSE_BPM,
  MINE_HOUSE_NOTES,
  MONTHLY_SONGS,
  type JingleStep,
} from './monthlyJingles';

/**
 * Instrumental Glockenspiel / Celesta + Sleigh-Bell Synthesizer (no voice):
 *  - Departure, Takeoff & North Pole Landing: Christmas Jingle Bells loop (148 BPM)
 *  - Wrapped Showcase: 12 Monthly Chorus Jingles with authentic rhythmic phrasing
 *  - Inside Gingerbread House: Looped "Mine" by Taylor Swift (G Major, 120 BPM)
 */

const NOTE: Record<string, number> = {
  C3: 130.81,
  'C#3': 138.59,
  Db3: 138.59,
  D3: 146.83,
  'D#3': 155.56,
  Eb3: 155.56,
  E3: 164.81,
  F3: 174.61,
  'F#3': 185.0,
  Gb3: 185.0,
  G3: 196.0,
  'G#3': 207.65,
  Ab3: 207.65,
  A3: 220.0,
  'A#3': 233.08,
  Bb3: 233.08,
  B3: 246.94,
  C4: 261.63,
  'C#4': 277.18,
  Db4: 277.18,
  D4: 293.66,
  'D#4': 311.13,
  Eb4: 311.13,
  E4: 329.63,
  F4: 349.23,
  'F#4': 369.99,
  Gb4: 369.99,
  G4: 392.0,
  'G#4': 415.3,
  Ab4: 415.3,
  A4: 440.0,
  'A#4': 466.16,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  'C#5': 554.37,
  D5: 587.33,
  'D#5': 622.25,
  Eb5: 622.25,
  E5: 659.25,
  F5: 698.46,
  'F#5': 739.99,
  G5: 783.99,
  'G#5': 830.61,
  A5: 880.0,
  'A#5': 932.33,
  Bb5: 932.33,
  B5: 987.77,
  C6: 1046.5,
  'C#6': 1108.73,
  D6: 1174.66,
  'D#6': 1244.51,
  E6: 1318.51,
  F6: 1396.91,
  'F#6': 1479.98,
  G6: 1567.98,
};

const DEPARTURE_CHRISTMAS_NOTES: JingleStep[] = [
  { note: 'E5', beats: 1, chord: ['C3', 'E3', 'G3'], jingle: true },
  { note: 'E5', beats: 1 },
  { note: 'E5', beats: 2, chord: ['C3', 'E3', 'G3'], jingle: true },
  { note: 'E5', beats: 1, chord: ['C3', 'E3', 'G3'], jingle: true },
  { note: 'E5', beats: 1 },
  { note: 'E5', beats: 2, chord: ['C3', 'E3', 'G3'], jingle: true },
  { note: 'E5', beats: 1, chord: ['C3', 'E3', 'G3'], jingle: true },
  { note: 'G5', beats: 1 },
  { note: 'C5', beats: 1.5, chord: ['G3', 'B3', 'D4'], jingle: true },
  { note: 'D5', beats: 0.5 },
  { note: 'E5', beats: 4, chord: ['C3', 'E3', 'G3'], jingle: true },
  { note: 'F5', beats: 1, chord: ['F3', 'A3', 'C4'], jingle: true },
  { note: 'F5', beats: 1 },
  { note: 'F5', beats: 1.5, chord: ['F3', 'A3', 'C4'], jingle: true },
  { note: 'F5', beats: 0.5 },
  { note: 'F5', beats: 1, chord: ['C3', 'E3', 'G3'], jingle: true },
  { note: 'E5', beats: 1 },
  { note: 'E5', beats: 1, chord: ['C3', 'E3', 'G3'], jingle: true },
  { note: 'E5', beats: 0.5 },
  { note: 'E5', beats: 0.5 },
  { note: 'G5', beats: 1, chord: ['G3', 'B3', 'D4', 'F4'], jingle: true },
  { note: 'G5', beats: 1 },
  { note: 'F5', beats: 1, chord: ['G3', 'B3', 'D4', 'F4'], jingle: true },
  { note: 'D5', beats: 1 },
  { note: 'C5', beats: 4, chord: ['C3', 'E3', 'G3', 'C4'], jingle: true },
];

type BgMode = 'jingle-bells' | 'house-mine';

class ChristmasMusicPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlayingBg = false;
  private bgMode: BgMode = 'jingle-bells';
  private isMuted = false;
  private timerId: number | null = null;
  private stepIndex = 0;
  private nextNoteTime = 0;

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.24;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  private playBellTone(freq: number, time: number, duration: number, volume = 0.3) {
    if (!this.ctx || !this.masterGain) return;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const osc3 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc3.type = 'sine';
    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 2, time);
    osc3.frequency.setValueAtTime(freq * 3, time);

    const g2 = this.ctx.createGain();
    g2.gain.setValueAtTime(0.18, time);
    const g3 = this.ctx.createGain();
    g3.gain.setValueAtTime(0.05, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(volume, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + Math.max(0.24, duration * 1.25));

    osc1.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    osc3.connect(g3);
    g3.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(time);
    osc2.start(time);
    osc3.start(time);
    osc1.stop(time + duration * 1.35);
    osc2.stop(time + duration * 1.35);
    osc3.stop(time + duration * 1.35);
  }

  /** Plays a warm, gently rolled piano/celesta chord underneath the bell melody */
  private playChord(notes: string[], time: number, duration: number) {
    if (!this.ctx || !this.masterGain) return;
    const perNoteVol = Math.min(0.11, 0.3 / Math.max(1, notes.length));
    const hold = Math.max(0.55, duration * 1.45);

    notes.forEach((n, idx) => {
      const freq = NOTE[n];
      if (!freq || !this.ctx || !this.masterGain) return;
      const startT = time + idx * 0.012; // subtle harp/piano roll

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(freq, startT);
      osc2.frequency.setValueAtTime(freq * 2, startT);

      const g2 = this.ctx.createGain();
      g2.gain.setValueAtTime(0.12, startT);

      gain.gain.setValueAtTime(0.0001, startT);
      gain.gain.exponentialRampToValueAtTime(perNoteVol, startT + 0.022);
      gain.gain.exponentialRampToValueAtTime(0.0001, startT + hold);

      osc1.connect(gain);
      osc2.connect(g2);
      g2.connect(gain);
      gain.connect(this.masterGain);

      osc1.start(startT);
      osc2.start(startT);
      osc1.stop(startT + hold + 0.05);
      osc2.stop(startT + hold + 0.05);
    });
  }

  private playSleighJingle(time: number, accent = false) {
    if (!this.ctx || !this.masterGain) return;
    const dur = accent ? 0.075 : 0.045;
    const bufferSize = Math.floor(this.ctx.sampleRate * dur);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(accent ? 7000 : 8200, time);
    filter.Q.setValueAtTime(3.6, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(accent ? 0.075 : 0.04, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(time);
  }

  private schedule = () => {
    if (!this.isPlayingBg || !this.ctx) return;

    const notes = this.bgMode === 'house-mine' ? MINE_HOUSE_NOTES : DEPARTURE_CHRISTMAS_NOTES;
    const beatSec = 60 / (this.bgMode === 'house-mine' ? MINE_HOUSE_BPM : 148);

    while (this.nextNoteTime < this.ctx.currentTime + 0.25) {
      const entry = notes[this.stepIndex];
      const dur = entry.beats * beatSec;

      if (entry.note && NOTE[entry.note]) {
        this.playBellTone(NOTE[entry.note], this.nextNoteTime, dur, 0.32);
      }
      if (entry.chord && entry.chord.length > 0) {
        this.playChord(entry.chord, this.nextNoteTime, Math.max(dur, beatSec * 1.5));
      } else if (entry.bass && NOTE[entry.bass]) {
        this.playBellTone(NOTE[entry.bass], this.nextNoteTime, dur * 1.5, 0.15);
      }
      if (entry.jingle) {
        this.playSleighJingle(this.nextNoteTime, Boolean(entry.chord || entry.bass));
      }

      this.nextNoteTime += dur;
      this.stepIndex = (this.stepIndex + 1) % notes.length;
    }

    this.timerId = window.setTimeout(this.schedule, 70);
  };

  /** Plays the Christmas Jingle Bells loop (departure, takeoff & North Pole landing) */
  start() {
    if (this.isMuted) {
      this.bgMode = 'jingle-bells';
      return;
    }
    this.pauseBg();
    this.ensureContext();
    if (!this.ctx) return;
    this.bgMode = 'jingle-bells';
    this.isPlayingBg = true;
    this.stepIndex = 0;
    this.nextNoteTime = this.ctx.currentTime + 0.05;
    this.schedule();
  }

  /** Loops "Mine" by Taylor Swift in jingle-bell style inside the Gingerbread House */
  startHouseLoop() {
    if (this.isMuted) {
      this.bgMode = 'house-mine';
      return;
    }
    this.pauseBg();
    this.ensureContext();
    if (!this.ctx) return;
    this.bgMode = 'house-mine';
    this.isPlayingBg = true;
    this.stepIndex = 0;
    this.nextNoteTime = this.ctx.currentTime + 0.06;
    this.schedule();
  }

  pauseBg() {
    this.isPlayingBg = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  /** Plays the selected monthly chorus melody with its authentic rhythmic phrasing */
  playMonthlyJingle(monthIndex: number) {
    if (this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const song = MONTHLY_SONGS[monthIndex];
    if (!song) return;

    this.pauseBg();

    const beatSec = 60 / song.bpm;
    let t = this.ctx.currentTime + 0.04;

    for (const step of song.notes) {
      const dur = step.beats * beatSec;
      if (step.note && NOTE[step.note]) {
        this.playBellTone(NOTE[step.note], t, dur, 0.35);
      }
      if (step.chord && step.chord.length > 0) {
        this.playChord(step.chord, t, Math.max(dur, beatSec * 1.6));
      } else if (step.bass && NOTE[step.bass]) {
        this.playBellTone(NOTE[step.bass], t, dur * 1.45, 0.15);
      }
      if (step.jingle) {
        this.playSleighJingle(t, Boolean(step.chord || step.bass));
      }
      t += dur;
    }
  }

  toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (!this.isPlayingBg && !this.isMuted) {
      if (this.bgMode === 'house-mine') {
        this.startHouseLoop();
      } else {
        this.start();
      }
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : 0.24, this.ctx.currentTime, 0.04);
    }
    return this.isMuted;
  }

  get muted(): boolean {
    return this.isMuted;
  }

  stop() {
    this.pauseBg();
  }
}

export const christmasMusic = new ChristmasMusicPlayer();
