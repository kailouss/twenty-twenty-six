/**
 * Upbeat 184 BPM Instrumental Christmas Jingle Medley (no voice / no lyrics!):
 *   1. Jingle Bells
 *   2. Deck the Halls
 *   3. We Wish You a Merry Christmas
 * Played on layered glockenspiel/celesta bells, warm chime bass, and crisp rhythmic sleigh bells.
 */

const NOTE: Record<string, number> = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

interface MelodyNote {
  note: string | null;
  beats: number;
  bass?: string;
  jingle?: boolean;
}

const CHRISTMAS_MEDLEY: MelodyNote[] = [
  // ===== 1. JINGLE BELLS (energetic chorus) =====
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
  private isPlaying = false;
  private isMuted = false;
  private timerId: number | null = null;
  private stepIndex = 0;
  private nextNoteTime = 0;
  private readonly beatSeconds = 60 / 184; // lively, upbeat 184 BPM!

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

    // Bright glockenspiel + celesta chime (fundamental + sparkling 2nd & 3rd harmonics)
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
    if (!this.isPlaying || !this.ctx) return;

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

  start() {
    this.ensureContext();
    if (this.isPlaying || !this.ctx) return;
    this.isPlaying = true;
    this.stepIndex = 0;
    this.nextNoteTime = this.ctx.currentTime + 0.05;
    this.schedule();
  }

  toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (!this.isPlaying && !this.isMuted) {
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
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }
}

export const christmasMusic = new ChristmasMusicPlayer();
