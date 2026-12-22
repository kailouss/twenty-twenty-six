/**
 * Instrumental "Jingle Bells" Christmas music box + sleigh bell synthesizer
 * built with the Web Audio API (no lyrics, zero external assets, instant playback).
 */

// Frequencies (Hz) for C major / G major bright music-box range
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
}

// Classic instrumental "Jingle Bells" chorus + bridge (32 beats, ~12.8s loop at 150 BPM)
const JINGLE_BELLS: MelodyNote[] = [
  // "Jingle bells, jingle bells, jingle all the way"
  { note: 'E5', beats: 1, bass: 'C4' },
  { note: 'E5', beats: 1 },
  { note: 'E5', beats: 2, bass: 'G4' },
  { note: 'E5', beats: 1, bass: 'C4' },
  { note: 'E5', beats: 1 },
  { note: 'E5', beats: 2, bass: 'G4' },
  { note: 'E5', beats: 1, bass: 'C4' },
  { note: 'G5', beats: 1 },
  { note: 'C5', beats: 1.5, bass: 'G4' },
  { note: 'D5', beats: 0.5 },
  { note: 'E5', beats: 4, bass: 'C4' },

  // "Oh what fun it is to ride in a one-horse open sleigh"
  { note: 'F5', beats: 1, bass: 'F4' },
  { note: 'F5', beats: 1 },
  { note: 'F5', beats: 1.5, bass: 'C4' },
  { note: 'F5', beats: 0.5 },
  { note: 'F5', beats: 1, bass: 'C4' },
  { note: 'E5', beats: 1 },
  { note: 'E5', beats: 1, bass: 'G4' },
  { note: 'E5', beats: 0.5 },
  { note: 'E5', beats: 0.5 },
  { note: 'E5', beats: 1, bass: 'D4' },
  { note: 'D5', beats: 1 },
  { note: 'D5', beats: 1, bass: 'G4' },
  { note: 'E5', beats: 1 },
  { note: 'D5', beats: 2, bass: 'G4' },
  { note: 'G5', beats: 2, bass: 'G4' },

  // Repeat chorus with triumphant resolving ending!
  { note: 'E5', beats: 1, bass: 'C4' },
  { note: 'E5', beats: 1 },
  { note: 'E5', beats: 2, bass: 'G4' },
  { note: 'E5', beats: 1, bass: 'C4' },
  { note: 'E5', beats: 1 },
  { note: 'E5', beats: 2, bass: 'G4' },
  { note: 'E5', beats: 1, bass: 'C4' },
  { note: 'G5', beats: 1 },
  { note: 'C5', beats: 1.5, bass: 'G4' },
  { note: 'D5', beats: 0.5 },
  { note: 'E5', beats: 4, bass: 'C4' },

  { note: 'F5', beats: 1, bass: 'F4' },
  { note: 'F5', beats: 1 },
  { note: 'F5', beats: 1.5, bass: 'C4' },
  { note: 'F5', beats: 0.5 },
  { note: 'F5', beats: 1, bass: 'C4' },
  { note: 'E5', beats: 1 },
  { note: 'E5', beats: 1, bass: 'G4' },
  { note: 'E5', beats: 0.5 },
  { note: 'E5', beats: 0.5 },
  { note: 'G5', beats: 1, bass: 'G4' },
  { note: 'G5', beats: 1 },
  { note: 'F5', beats: 1, bass: 'G4' },
  { note: 'D5', beats: 1 },
  { note: 'C5', beats: 4, bass: 'C4' },
];

class ChristmasMusicPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private isMuted = false;
  private timerId: number | null = null;
  private stepIndex = 0;
  private nextNoteTime = 0;
  private readonly beatSeconds = 60 / 152; // cheerful 152 BPM

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.22;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  private playBellTone(freq: number, time: number, duration: number, volume = 0.28) {
    if (!this.ctx || !this.masterGain) return;

    // Warm celesta / music-box tone (fundamental + soft harmonic shimmer)
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 2, time);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.16, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(volume, time + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + Math.max(0.25, duration * 1.15));

    osc1.connect(gain);
    osc2.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + duration * 1.25);
    osc2.stop(time + duration * 1.25);
  }

  private playSleighJingle(time: number) {
    if (!this.ctx || !this.masterGain) return;
    // Crisp soft high-passed noise burst resembling gentle sleigh bells
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.06);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(6800, time);
    filter.Q.setValueAtTime(3.2, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.06, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.06);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(time);
  }

  private schedule = () => {
    if (!this.isPlaying || !this.ctx) return;

    while (this.nextNoteTime < this.ctx.currentTime + 0.25) {
      const entry = JINGLE_BELLS[this.stepIndex];
      const dur = entry.beats * this.beatSeconds;

      if (entry.note && NOTE[entry.note]) {
        this.playBellTone(NOTE[entry.note], this.nextNoteTime, dur, 0.34);
      }
      if (entry.bass && NOTE[entry.bass]) {
        this.playBellTone(NOTE[entry.bass], this.nextNoteTime, dur * 1.6, 0.16);
        this.playSleighJingle(this.nextNoteTime);
      }

      this.nextNoteTime += dur;
      this.stepIndex = (this.stepIndex + 1) % JINGLE_BELLS.length;
    }

    this.timerId = window.setTimeout(this.schedule, 80);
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
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : 0.22, this.ctx.currentTime, 0.04);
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
