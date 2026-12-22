import gsap from 'gsap';

export const TOTAL_DURATION = 24;

export interface ActInfo {
  id: string;
  label: string;
  start: number;
  end: number;
}

export const ANIMATION_ACTS: ActInfo[] = [
  { id: 'approach', label: '1. Approach & Board', start: 0, end: 5.5 },
  { id: 'liftoff', label: '2. Liftoff & Pitch', start: 5.5, end: 9.5 },
  { id: 'space', label: '3. Deep Space Flight', start: 9.5, end: 19.5 },
  { id: 'loop', label: '4. Warp & Loop', start: 19.5, end: 24.0 },
];

export function getActForTime(time: number): ActInfo {
  const t = ((time % TOTAL_DURATION) + TOTAL_DURATION) % TOTAL_DURATION;
  return (
    ANIMATION_ACTS.find((act) => t >= act.start && t < act.end) ??
    ANIMATION_ACTS[0]
  );
}

/**
 * Creates a deterministic 24.0-second master GSAP timeline that loops infinitely.
 * Every sub-animation is embedded inside the master timeline so scrubbing,
 * pausing, and speed controls stay 100% synchronized.
 */
export function createRocketTimeline(
  svgRoot: SVGSVGElement,
  onUpdate?: (time: number, progress: number) => void
): { timeline: gsap.core.Timeline; revert: () => void } {
  let master!: gsap.core.Timeline;

  const ctx = gsap.context(() => {
    master = gsap.timeline({
      repeat: -1,
      defaults: { ease: 'power1.inOut' },
      onUpdate: () => {
        if (onUpdate) {
          onUpdate(master.time(), master.progress());
        }
      },
    });

    // Helper: add a deterministic bouncy walk cycle over a time window
    const addWalkCycle = (startTime: number, steps: number, stepDur = 0.28, settle = true) => {
      for (let i = 0; i < steps; i++) {
        const t = startTime + i * stepDur;
        const dir = i % 2 === 0 ? 1 : -1;

        master.to(
          '#char-leg-l',
          { rotation: 28 * dir, transformOrigin: '50% 0%', duration: stepDur * 0.5, ease: 'sine.inOut' },
          t
        );
        master.to(
          '#char-leg-r',
          { rotation: -28 * dir, transformOrigin: '50% 0%', duration: stepDur * 0.5, ease: 'sine.inOut' },
          t
        );
        master.to(
          '#char-arm-l',
          { rotation: -18 * dir, transformOrigin: '100% 50%', duration: stepDur * 0.5, ease: 'sine.inOut' },
          t
        );
        master.to(
          '#char-arm-r',
          { rotation: 18 * dir, transformOrigin: '0% 50%', duration: stepDur * 0.5, ease: 'sine.inOut' },
          t
        );
        // Playful bean hop & squash
        master.to(
          '#char-rig',
          { y: -12, scaleY: 1.05, scaleX: 0.96, transformOrigin: '50% 100%', duration: stepDur * 0.5, ease: 'sine.out' },
          t
        );
        master.to(
          '#char-rig',
          { y: 0, scaleY: 0.96, scaleX: 1.04, transformOrigin: '50% 100%', duration: stepDur * 0.5, ease: 'sine.in' },
          t + stepDur * 0.5
        );
        master.to(
          '#char-shadow',
          { scaleX: 0.82, transformOrigin: '50% 50%', duration: stepDur * 0.5, ease: 'sine.out' },
          t
        );
        master.to(
          '#char-shadow',
          { scaleX: 1, transformOrigin: '50% 50%', duration: stepDur * 0.5, ease: 'sine.in' },
          t + stepDur * 0.5
        );
      }

      // Settle limbs cleanly at end of walk
      if (settle) {
        const endT = startTime + steps * stepDur;
        master.to(
          ['#char-leg-l', '#char-leg-r', '#char-arm-l', '#char-arm-r'],
          { rotation: 0, duration: 0.16, ease: 'power1.out' },
          endT
        );
        master.to('#char-rig', { y: 0, scaleX: 1, scaleY: 1, duration: 0.16 }, endT);
      }
    };

    // =========================================================================
    // INITIAL STATE (t = 0.0s) — exact baseline for seamless 24.0s loop
    // =========================================================================
    master.set('#sky-day', { opacity: 1 }, 0);
    master.set('#sky-twilight', { opacity: 0 }, 0);
    master.set('#sky-space', { opacity: 0 }, 0);
    master.set('#loop-sky-wipe', { x: 0, opacity: 0 }, 0);
    master.set('#space-world', { opacity: 0 }, 0);
    master.set('#stars-far', { x: 0 }, 0);
    master.set('#planets-mid', { x: 0 }, 0);
    master.set('#streaks-near', { x: 0 }, 0);
    master.set('#launchpad-group', { x: 0, y: 0 }, 0);

    master.set('#rocket-group', { x: 560, y: 410, rotation: 0, transformOrigin: '50% 50%' }, 0);
    master.set('#rocket-body-rig', { x: 0, y: 0, scaleX: 1, scaleY: 1, transformOrigin: '50% 60%' }, 0);
    master.set('#rocket-hatch', { x: 0, opacity: 1 }, 0);
    master.set('#porthole-bean', { y: 22, opacity: 0 }, 0);
    master.set('#rocket-flame', { opacity: 0, scaleY: 0.3, scaleX: 0.8, transformOrigin: '50% 0%' }, 0);
    master.set('#smoke-puffs', { x: 560, y: 565, opacity: 0, scale: 0.4, transformOrigin: '50% 50%' }, 0);

    master.set('#bean-character', { x: 120, y: 528, scale: 1, opacity: 1, transformOrigin: '50% 50%' }, 0);
    master.set('#char-rig', { y: 0, scaleX: 1, scaleY: 1, transformOrigin: '50% 100%' }, 0);
    master.set('#char-shadow', { opacity: 0.7, scaleX: 1, transformOrigin: '50% 50%' }, 0);
    master.set('#char-eyes', { scaleY: 1, transformOrigin: '50% 50%' }, 0);

    // =========================================================================
    // ACT 1: APPROACH & BOARDING (0.0s – 5.5s)
    // =========================================================================
    master.addLabel('act1-approach', 0);

    // Blink gantry beacon while on pad
    for (let i = 0; i < 6; i++) {
      master.to('#gantry-beacon', { opacity: 0.25, duration: 0.4 }, i * 0.9);
      master.to('#gantry-beacon', { opacity: 1, duration: 0.4 }, i * 0.9 + 0.45);
    }

    // Character walks cheerfully from left (x=120) to rocket hatch (x=470)
    master.to('#bean-character', { x: 470, duration: 3.36, ease: 'none' }, 0);
    addWalkCycle(0, 12, 0.28);

    // Cute quick eye blink mid-walk
    master.to('#char-eyes', { scaleY: 0.1, duration: 0.08 }, 1.6);
    master.to('#char-eyes', { scaleY: 1, duration: 0.08 }, 1.72);

    // Excited little wave & hatch opens (3.4s – 4.0s)
    master.to('#char-arm-r', { rotation: -26, duration: 0.18, transformOrigin: '0% 50%' }, 3.45);
    master.to('#char-arm-r', { rotation: 16, duration: 0.18, transformOrigin: '0% 50%' }, 3.63);
    master.to('#char-arm-r', { rotation: -20, duration: 0.18, transformOrigin: '0% 50%' }, 3.81);
    master.to('#rocket-hatch', { x: 26, opacity: 0.2, duration: 0.45, ease: 'power2.out' }, 3.55);

    // Hop inside the rocket hatch (4.0s – 4.75s)
    master.to('#char-rig', { scaleY: 0.84, scaleX: 1.14, duration: 0.14, ease: 'power1.in' }, 3.96);
    master.to('#char-shadow', { opacity: 0, duration: 0.25 }, 4.1);
    master.to(
      '#bean-character',
      { x: 546, duration: 0.62, ease: 'power1.inOut' },
      4.1
    );
    master.to(
      '#bean-character',
      { y: 446, duration: 0.32, ease: 'power2.out' },
      4.1
    );
    master.to(
      '#bean-character',
      { y: 468, scale: 0.38, opacity: 0, duration: 0.3, ease: 'power2.in' },
      4.42
    );

    // Hatch closes & bean's smiling face pops into the porthole (4.75s – 5.4s)
    master.to('#rocket-hatch', { x: 0, opacity: 1, duration: 0.38, ease: 'power2.inOut' }, 4.75);
    master.to('#porthole-bean', { y: 4, opacity: 1, duration: 0.42, ease: 'back.out(1.8)' }, 4.95);

    // =========================================================================
    // ACT 2: IGNITION, LIFTOFF & HORIZONTAL PITCH-OVER (5.5s – 9.5s)
    // =========================================================================
    master.addLabel('act2-liftoff', 5.5);

    // Engine rumble anticipation (5.5s – 6.2s)
    for (let i = 0; i < 8; i++) {
      master.to('#rocket-body-rig', { x: i % 2 === 0 ? -4 : 4, duration: 0.08, ease: 'none' }, 5.5 + i * 0.08);
    }
    master.to('#rocket-body-rig', { x: 0, duration: 0.06 }, 6.14);

    // Smoke puffs bloom & rocket flame ignites
    master.to('#rocket-flame', { opacity: 1, scaleY: 1, scaleX: 1, duration: 0.45, ease: 'power2.out' }, 5.65);
    master.to('#smoke-puffs', { opacity: 0.95, scale: 1.15, duration: 0.55, ease: 'power2.out' }, 5.7);
    master.to('#smoke-puffs', { x: 180, y: 690, scale: 2.2, opacity: 0, duration: 1.6, ease: 'power1.in' }, 6.35);

    // Liftoff upward & graceful pitch-over to 90deg (horizontal left-to-right flight!)
    master.to(
      '#rocket-group',
      { y: 310, duration: 1.1, ease: 'power2.in' },
      6.15
    );
    master.to(
      '#rocket-group',
      { x: 340, y: 350, rotation: 90, duration: 2.15, ease: 'power2.inOut' },
      7.25
    );

    // Launchpad & ground sweep away to the bottom-left
    master.to(
      '#launchpad-group',
      { x: -1380, y: 340, duration: 2.6, ease: 'power2.in' },
      6.35
    );

    // Sky transitions: pastel day -> twilight -> deep space
    master.to('#sky-twilight', { opacity: 1, duration: 1.6, ease: 'sine.inOut' }, 6.5);
    master.to('#sky-space', { opacity: 1, duration: 1.9, ease: 'sine.inOut' }, 7.6);
    master.to('#space-world', { opacity: 1, duration: 1.5, ease: 'sine.inOut' }, 8.1);

    // =========================================================================
    // ACT 3: DEEP SPACE HORIZONTAL FLIGHT (9.5s – 19.5s)
    // =========================================================================
    master.addLabel('act3-space', 9.5);

    // Continuous pulsing flat-vector exhaust flame (6.2s – 21.4s)
    for (let t = 6.2; t < 21.2; t += 0.24) {
      master.to('#flame-outer', { scaleY: 1.18, scaleX: 0.92, transformOrigin: '50% 0%', duration: 0.12, ease: 'sine.inOut' }, t);
      master.to('#flame-outer', { scaleY: 0.88, scaleX: 1.06, transformOrigin: '50% 0%', duration: 0.12, ease: 'sine.inOut' }, t + 0.12);
      master.to('#flame-mid', { scaleY: 1.24, transformOrigin: '50% 0%', duration: 0.12, ease: 'sine.inOut' }, t);
      master.to('#flame-mid', { scaleY: 0.84, transformOrigin: '50% 0%', duration: 0.12, ease: 'sine.inOut' }, t + 0.12);
    }

    // Rocket cruises progressively left -> right across deep space with a mid-flight turbo surge
    master.to('#rocket-group', { x: 520, duration: 4.5, ease: 'sine.inOut' }, 9.5);
    master.to('#rocket-group', { x: 640, duration: 2.2, ease: 'power2.out' }, 14.0);
    master.to('#rocket-group', { x: 740, duration: 3.3, ease: 'sine.inOut' }, 16.2);

    // Gentle floating vertical sine bob during space cruise
    const bobPoints = [322, 372, 330, 368, 336, 354];
    bobPoints.forEach((yVal, idx) => {
      master.to('#rocket-group', { y: yVal, duration: 1.65, ease: 'sine.inOut' }, 9.5 + idx * 1.65);
    });

    // Multi-layer parallax space scrolling RIGHT -> LEFT (amplifies left-to-right travel!)
    master.to('#stars-far', { x: -920, duration: 12.6, ease: 'none' }, 8.4);
    master.to('#planets-mid', { x: -3550, duration: 12.6, ease: 'none' }, 8.4);
    master.to('#streaks-near', { x: -4200, duration: 12.6, ease: 'none' }, 8.4);

    // Gentle star twinkle pulses
    master.to(
      '.twinkle-star',
      { opacity: 0.35, duration: 0.65, stagger: { each: 0.08, repeat: 15, yoyo: true } },
      8.5
    );

    // =========================================================================
    // ACT 4: WARP EXIT & SEAMLESS LOOP RESET (19.5s – 24.0s)
    // =========================================================================
    master.addLabel('act4-loop', 19.5);

    // Comic anticipation pull-back, then warp blast horizontally off the right edge!
    master.to('#rocket-group', { x: 680, duration: 0.45, ease: 'power2.inOut' }, 19.5);
    master.to('#rocket-flame', { scaleY: 1.65, scaleX: 1.12, duration: 0.35, ease: 'power2.out' }, 19.9);
    master.to('#rocket-group', { x: 1540, duration: 1.25, ease: 'power3.in' }, 19.95);

    // Clean horizontal pastel sky wipe sweeping right -> left to transition back to daytime sky
    master.set('#loop-sky-wipe', { x: 0, opacity: 1 }, 20.85);
    master.to('#loop-sky-wipe', { x: -1320, duration: 1.15, ease: 'power2.inOut' }, 20.85);

    // Underneath the wipe, restore opening daytime sky & hide space world
    master.set('#sky-twilight', { opacity: 0 }, 21.85);
    master.set('#sky-space', { opacity: 0 }, 21.85);
    master.set('#space-world', { opacity: 0 }, 21.85);
    master.set('#stars-far', { x: 0 }, 21.9);
    master.set('#planets-mid', { x: 0 }, 21.9);
    master.set('#streaks-near', { x: 0 }, 21.9);
    master.to('#loop-sky-wipe', { opacity: 0, duration: 0.35 }, 22.0);

    // Reset rocket upright off-screen right, synchronized with fresh launchpad gliding in from right
    master.set('#rocket-flame', { opacity: 0, scaleY: 0.3, scaleX: 0.8 }, 21.5);
    master.set('#porthole-bean', { y: 22, opacity: 0 }, 21.5);
    master.set('#rocket-group', { x: 1910, y: 410, rotation: 0 }, 21.75);
    master.set('#launchpad-group', { x: 1350, y: 0 }, 21.75);

    // Fresh launchpad & rocket glide smoothly into exact t=0.0s coordinates
    master.to('#launchpad-group', { x: 0, duration: 1.75, ease: 'power3.out' }, 21.8);
    master.to('#rocket-group', { x: 560, duration: 1.75, ease: 'power3.out' }, 21.8);

    // Bean character walks in from the left edge to exact t=0.0s position (x=120, y=528)
    master.set('#bean-character', { x: -60, y: 528, scale: 1, opacity: 1 }, 22.3);
    master.set('#char-shadow', { opacity: 0.7, scaleX: 1 }, 22.3);
    master.to('#bean-character', { x: 120, duration: 1.68, ease: 'none' }, 22.32);
    addWalkCycle(22.32, 6, 0.28, false);

    // Lock master timeline to exact 24.000s
    master.to({}, { duration: 0.001 }, TOTAL_DURATION - 0.001);
  }, svgRoot);

  return {
    timeline: master,
    revert: () => ctx.revert(),
  };
}
