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
  private reverbInput: GainNode | null = null;
  private isPlayingBg = false;
  private bgMode: BgMode = 'jingle-bells';
  private isMuted = false;
  private timerId: number | null = null;
  private stepIndex = 0;
  private nextNoteTime = 0;

  /** Builds a lush 1.8s warm concert-hall impulse response for emotional reverb */
  private createWarmReverb(ctx: AudioContext): ConvolverNode {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * 1.8);
    const impulse = ctx.createBuffer(2, length, sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < length; i++) {
        const decay = Math.pow(1 - i / length, 2.4);
        // Low-passed warm stereo noise tail
        const white = Math.random() * 2 - 1;
        prev = prev * 0.72 + white * 0.28;
        data[i] = prev * decay;
      }
    }
    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.3;
      this.masterGain.connect(this.ctx.destination);

      // Warm reverb send bus (~34% lush tail blended into master)
      const convolver = this.createWarmReverb(this.ctx);
      const wetGain = this.ctx.createGain();
      wetGain.gain.value = 0.34;
      this.reverbInput = this.ctx.createGain();
      this.reverbInput.gain.value = 1.0;
      this.reverbInput.connect(convolver);
      convolver.connect(wetGain);
      wetGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  /**
   * Expressive Emotional Felt-Piano + Warm Singing Bell Melody Voice:
   *  - Detuned warm triangle + sine unison with dynamic low-pass hammer filter
   *  - Gentle vibrato on sustained notes so phrases sing with genuine emotion
   */
  private playBellTone(freq: number, time: number, duration: number, volume = 0.26) {
    if (!this.ctx || !this.masterGain) return;

    const hold = Math.max(0.42, duration * 1.65);

    const oscMain = this.ctx.createOscillator();
    const oscWarm = this.ctx.createOscillator();
    const oscHarm = this.ctx.createOscillator();

    oscMain.type = 'triangle';
    oscWarm.type = 'sine';
    oscHarm.type = 'sine';

    oscMain.frequency.setValueAtTime(freq, time);
    // Subtle +4.5 cents warm chorus detune
    oscWarm.frequency.setValueAtTime(freq * 1.0026, time);
    oscHarm.frequency.setValueAtTime(freq * 2, time);

    // Gentle singing vibrato on longer notes (>= 0.4s)
    if (duration >= 0.4) {
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(4.8, time);
      lfoGain.gain.setValueAtTime(0.001, time);
      lfoGain.gain.linearRampToValueAtTime(freq * 0.0038, time + 0.22);
      lfo.connect(lfoGain);
      lfoGain.connect(oscMain.frequency);
      lfoGain.connect(oscWarm.frequency);
      lfo.start(time);
      lfo.stop(time + hold + 0.08);
    }

    // Dynamic felt-piano low-pass filter (bright attack mellowing into warm sustain)
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(3400, freq * 3.8), time);
    filter.frequency.exponentialRampToValueAtTime(Math.max(900, freq * 1.6), time + hold * 0.75);
    filter.Q.setValueAtTime(0.9, time);

    const gWarm = this.ctx.createGain();
    gWarm.gain.setValueAtTime(0.65, time);
    const gHarm = this.ctx.createGain();
    gHarm.gain.setValueAtTime(0.14, time);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(volume, time + 0.024);
    env.gain.exponentialRampToValueAtTime(volume * 0.55, time + Math.min(0.22, hold * 0.35));
    env.gain.exponentialRampToValueAtTime(0.0001, time + hold);

    oscMain.connect(filter);
    oscWarm.connect(gWarm);
    gWarm.connect(filter);
    oscHarm.connect(gHarm);
    gHarm.connect(filter);
    filter.connect(env);

    env.connect(this.masterGain);
    if (this.reverbInput) {
      env.connect(this.reverbInput);
    }

    oscMain.start(time);
    oscWarm.start(time);
    oscHarm.start(time);
    oscMain.stop(time + hold + 0.08);
    oscWarm.stop(time + hold + 0.08);
    oscHarm.stop(time + hold + 0.08);
  }

  /**
   * Rich, clearly audible Warm Felt-Piano + Lush Strings Pad Chords:
   *  - Deep warm root sub-bass + softly arpeggiated chord voices + slow-blooming strings pad
   */
  private playChord(notes: string[], time: number, duration: number) {
    if (!this.ctx || !this.masterGain || notes.length === 0) return;

    const perNoteVol = Math.min(0.18, 0.52 / Math.max(1, notes.length));
    const hold = Math.max(0.95, duration * 1.85);

    // 1. Warm sub-octave root bass note so the harmony anchors clearly
    const rootFreq = NOTE[notes[0]];
    if (rootFreq) {
      const sub = this.ctx.createOscillator();
      const subEnv = this.ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(rootFreq * 0.5, time);
      subEnv.gain.setValueAtTime(0.0001, time);
      subEnv.gain.linearRampToValueAtTime(0.16, time + 0.05);
      subEnv.gain.exponentialRampToValueAtTime(0.0001, time + hold);
      sub.connect(subEnv);
      subEnv.connect(this.masterGain);
      if (this.reverbInput) subEnv.connect(this.reverbInput);
      sub.start(time);
      sub.stop(time + hold + 0.08);
    }

    // 2. Full rolled felt-piano + warm strings pad for each chord tone
    notes.forEach((n, idx) => {
      const freq = NOTE[n];
      if (!freq || !this.ctx || !this.masterGain) return;
      const startT = time + idx * 0.022; // emotional rolled piano feel

      const oscPiano = this.ctx.createOscillator();
      const oscPad = this.ctx.createOscillator();
      oscPiano.type = 'triangle';
      oscPad.type = 'sawtooth';
      oscPiano.frequency.setValueAtTime(freq, startT);
      oscPad.frequency.setValueAtTime(freq * 0.9985, startT); // subtle warm strings chorus

      const padFilter = this.ctx.createBiquadFilter();
      padFilter.type = 'lowpass';
      padFilter.frequency.setValueAtTime(1150, startT);
      padFilter.Q.setValueAtTime(0.7, startT);

      const padGain = this.ctx.createGain();
      padGain.gain.setValueAtTime(0.28, startT);

      const chordFilter = this.ctx.createBiquadFilter();
      chordFilter.type = 'lowpass';
      chordFilter.frequency.setValueAtTime(1750, startT);
      chordFilter.frequency.exponentialRampToValueAtTime(920, startT + hold * 0.8);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, startT);
      env.gain.linearRampToValueAtTime(perNoteVol, startT + 0.045);
      env.gain.exponentialRampToValueAtTime(perNoteVol * 0.62, startT + hold * 0.45);
      env.gain.exponentialRampToValueAtTime(0.0001, startT + hold);

      oscPiano.connect(chordFilter);
      oscPad.connect(padFilter);
      padFilter.connect(padGain);
      padGain.connect(chordFilter);
      chordFilter.connect(env);

      env.connect(this.masterGain);
      if (this.reverbInput) {
        env.connect(this.reverbInput);
      }

      oscPiano.start(startT);
      oscPad.start(startT);
      oscPiano.stop(startT + hold + 0.08);
      oscPad.stop(startT + hold + 0.08);
    });
  }

  private playSleighJingle(time: number, accent = false) {
    if (!this.ctx || !this.masterGain) return;
    const dur = accent ? 0.065 : 0.04;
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
    filter.frequency.setValueAtTime(accent ? 6800 : 8000, time);
    filter.Q.setValueAtTime(3.6, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(accent ? 0.032 : 0.018, time);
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
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : 0.3, this.ctx.currentTime, 0.04);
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
