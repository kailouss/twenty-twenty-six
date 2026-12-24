import { MONTHLY_SONGS } from './monthlyJingles';

/**
 * Upbeat 184 BPM Instrumental Christmas Jingle Medley + 12 Monthly 2-Second Jingle Hooks
 * (pure instrumental glockenspiel/celesta + sleigh bells, zero voice).
 */

const NOTE: Record<string, number> = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  'F#4': 369.99,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  'F#5': 739.99,
  G5: 783.99,
  A5: 880.0,
  B5: 987.77,
  C6: 1046.5,
  D6: 1174.66,
};

interface MelodyNote {
  note: string | null;
  beats: number;
  bass?: string;
  jingle?: boolean;
}

const CHRISTMAS_MEDLEY: MelodyNote[] = [
  // ===== 1. JINGLE BELLS =====
  { note: 'E5', beats: 1, bass: 'C4', jingle: true },
  { note: 'E5', beats: 1, jingle: true },
  { note: 'E5', beats: 2, bass: 'G4', jingle: true },
  { note: 'E5', beats: 1, bass: 'C4', jingle: true },
  { note: 'E5', beats: 1, jingle: true },
  { note: 'E5', beats: 2, bass: 'G4', jingle: true },
  { note: 'E5', beats: 1, bass: 'C4', jingle: true },
  { note: 'G5', beats: 1, jingle: true },
  { note: 'C5', beats: 1.5, bass: 'G4', jingle: true },
  { note: 'D5', beats: 0.5 },
  { note: 'E5', beats: 4, bass: 'C4', jingle: true },

  { note: 'F5', beats: 1, bass: 'F4', jingle: true },
  { note: 'F5', beats: 1, jingle: true },
  { note: 'F5', beats: 1.5, bass: 'C4', jingle: true },
  { note: 'F5', beats: 0.5 },
  { note: 'F5', beats: 1, bass: 'C4', jingle: true },
  { note: 'E5', beats: 1, jingle: true },
  { note: 'E5', beats: 1, bass: 'G4', jingle: true },
  { note: 'E5', beats: 0.5 },
  { note: 'E5', beats: 0.5 },
  { note: 'G5', beats: 1, bass: 'G4', jingle: true },
  { note: 'G5', beats: 1, jingle: true },
  { note: 'F5', beats: 1, bass: 'G4', jingle: true },
  { note: 'D5', beats: 1, jingle: true },
  { note: 'C5', beats: 4, bass: 'C4', jingle: true },

  // ===== 2. DECK THE HALLS =====
  { note: 'G5', beats: 1.5, bass: 'C4', jingle: true },
  { note: 'F5', beats: 0.5 },
  { note: 'E5', beats: 1, bass: 'G4', jingle: true },
  { note: 'D5', beats: 1, jingle: true },
  { note: 'C5', beats: 1, bass: 'C4', jingle: true },
  { note: 'D5', beats: 1, jingle: true },
  { note: 'E5', beats: 1, bass: 'G4', jingle: true },
  { note: 'C5', beats: 1, jingle: true },
  { note: 'D5', beats: 0.5, bass: 'G4', jingle: true },
  { note: 'E5', beats: 0.5 },
  { note: 'F5', beats: 0.5, jingle: true },
  { note: 'D5', beats: 0.5 },
  { note: 'E5', beats: 1.5, bass: 'C4', jingle: true },
  { note: 'D5', beats: 0.5 },
  { note: 'C5', beats: 1, bass: 'G4', jingle: true },
  { note: 'B4', beats: 1, jingle: true },
  { note: 'C5', beats: 2, bass: 'C4', jingle: true },

  // ===== 3. WE WISH YOU A MERRY CHRISTMAS =====
  { note: 'G4', beats: 1, jingle: true },
  { note: 'C5', beats: 1, bass: 'C4', jingle: true },
  { note: 'C5', beats: 0.5 },
  { note: 'D5', beats: 0.5 },
  { note: 'C5', beats: 0.5, jingle: true },
  { note: 'B4', beats: 0.5 },
  { note: 'A4', beats: 1, bass: 'F4', jingle: true },
  { note: 'A4', beats: 1, jingle: true },
  { note: 'A4', beats: 1, bass: 'D4', jingle: true },
  { note: 'D5', beats: 1, bass: 'G4', jingle: true },
  { note: 'D5', beats: 0.5 },
  { note: 'E5', beats: 0.5 },
  { note: 'D5', beats: 0.5, jingle: true },
  { note: 'C5', beats: 0.5 },
  { note: 'B4', beats: 1, bass: 'G4', jingle: true },
  { note: 'G4', beats: 1, jingle: true },
  { note: 'G4', beats: 1, bass: 'G4', jingle: true },
  { note: 'E5', beats: 1, bass: 'C4', jingle: true },
  { note: 'E5', beats: 0.5 },
  { note: 'F5', beats: 0.5 },
  { note: 'E5', beats: 0.5, jingle: true },
  { note: 'D5', beats: 0.5 },
  { note: 'C5', beats: 1, bass: 'F4', jingle: true },
  { note: 'A4', beats: 1, jingle: true },
  { note: 'G4', beats: 0.5, bass: 'G4', jingle: true },
  { note: 'G4', beats: 0.5 },
  { note: 'A4', beats: 1, bass: 'F4', jingle: true },
  { note: 'D5', beats: 1, bass: 'G4', jingle: true },
  { note: 'B4', beats: 1, bass: 'G4', jingle: true },
  { note: 'C5', beats: 3, bass: 'C4', jingle: true },
];

class ChristmasMusicPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlayingBg = false;
  private isMuted = false;
  private timerId: number | null = null;
  private stepIndex = 0;
  private nextNoteTime = 0;
  private readonly beatSeconds = 60 / 184;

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
    g2.gain.setValueAtTime(0.2, time);
    const g3 = this.ctx.createGain();
    g3.gain.setValueAtTime(0.06, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(volume, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + Math.max(0.2, duration * 1.15));

    osc1.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    osc3.connect(g3);
    g3.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(time);
    osc2.start(time);
    osc3.start(time);
    osc1.stop(time + duration * 1.25);
    osc2.stop(time + duration * 1.25);
    osc3.stop(time + duration * 1.25);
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
    filter.frequency.setValueAtTime(accent ? 7200 : 8400, time);
    filter.Q.setValueAtTime(3.6, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(accent ? 0.08 : 0.045, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(time);
  }

  private schedule = () => {
    if (!this.isPlayingBg || !this.ctx) return;

    while (this.nextNoteTime < this.ctx.currentTime + 0.25) {
      const entry = CHRISTMAS_MEDLEY[this.stepIndex];
      const dur = entry.beats * this.beatSeconds;

      if (entry.note && NOTE[entry.note]) {
        this.playBellTone(NOTE[entry.note], this.nextNoteTime, dur, 0.34);
      }
      if (entry.bass && NOTE[entry.bass]) {
        this.playBellTone(NOTE[entry.bass], this.nextNoteTime, dur * 1.5, 0.16);
      }
      if (entry.jingle) {
        this.playSleighJingle(this.nextNoteTime, Boolean(entry.bass));
      }

      this.nextNoteTime += dur;
      this.stepIndex = (this.stepIndex + 1) % CHRISTMAS_MEDLEY.length;
    }

    this.timerId = window.setTimeout(this.schedule, 65);
  };

  /** Plays the continuous upbeat Christmas medley (departure, landing, inside house) */
  start() {
    this.ensureContext();
    if (this.isPlayingBg || !this.ctx) return;
    this.isPlayingBg = true;
    this.stepIndex = 0;
    this.nextNoteTime = this.ctx.currentTime + 0.05;
    this.schedule();
  }

  /** Pauses background medley cleanly while a 2-second monthly Wrapped jingle plays */
  pauseBg() {
    this.isPlayingBg = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  /** Resumes background Christmas medley after December finishes */
  resumeBg() {
    if (this.isMuted) return;
    this.start();
  }

  /** Plays the 2-second jingle-bell instrumental motif for the given month (0..11) */
  playMonthlyJingle(monthIndex: number) {
    if (this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const song = MONTHLY_SONGS[monthIndex];
    if (!song) return;

    this.pauseBg();

    const beatSec = 60 / song.bpm;
    let t = this.ctx.currentTime + 0.03;

    for (const step of song.notes) {
      const dur = step.beats * beatSec;
      if (step.note && NOTE[step.note]) {
        this.playBellTone(NOTE[step.note], t, dur, 0.36);
      }
      if (step.bass && NOTE[step.bass]) {
        this.playBellTone(NOTE[step.bass], t, dur * 1.4, 0.16);
        this.playSleighJingle(t, true);
      } else {
        this.playSleighJingle(t, false);
      }
      t += dur;
    }
  }

  toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (!this.isPlayingBg && !this.isMuted) {
      this.start();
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
