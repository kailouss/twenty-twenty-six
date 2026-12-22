import gsap from 'gsap';

export const TOTAL_DURATION = 24;

export interface ActInfo {
  id: string;
  label: string;
  start: number;
  end: number;
}

export const ANIMATION_ACTS: ActInfo[] = [
  { id: 'approach', label: '1. Sunny Departure', start: 0, end: 5.0 },
  { id: 'liftoff', label: '2. Liftoff & Pitch', start: 5.0, end: 8.5 },
  { id: 'space', label: '3. Deep Space Flight', start: 8.5, end: 17.5 },
  { id: 'landing', label: '4. North Pole Landing', start: 17.5, end: 24.0 },
];

export function getActForTime(time: number): ActInfo {
  const t = Math.max(0, Math.min(TOTAL_DURATION, time));
  return (
    ANIMATION_ACTS.find((act) => t >= act.start && t < act.end) ??
    ANIMATION_ACTS[ANIMATION_ACTS.length - 1]
  );
}

/**
 * Creates a deterministic 24.0-second single-run Christmas Edition GSAP timeline
 * (starts paused until the user clicks Start, no infinite loop on the rocket journey).
 * Ambient effects (rotating sunbeams, flickering Christmas lights, falling snow)
 * run continuously in the background so the start and North Pole landing stay alive.
 */
export function createRocketTimeline(
  svgRoot: SVGSVGElement,
  onUpdate?: (time: number, progress: number) => void,
  onComplete?: () => void
): { timeline: gsap.core.Timeline; revert: () => void } {
  let master!: gsap.core.Timeline;

  const ctx = gsap.context(() => {
    // -------------------------------------------------------------------------
    // AMBIENT CONTINUOUS EFFECTS (Sunbeams, Flickering Lights, Falling Snow)
    // -------------------------------------------------------------------------
    gsap.to('#sun-rays', {
      rotation: 360,
      transformOrigin: '50% 50%',
      duration: 28,
      repeat: -1,
      ease: 'none',
    });

    // Flickering multicolored Christmas lights across 3 asynchronous groups
    gsap.to('.xmas-light-g1', {
      opacity: 0.22,
      scale: 0.78,
      transformOrigin: '50% 50%',
      duration: 0.42,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: { each: 0.11, from: 'random' },
    });
    gsap.to('.xmas-light-g2', {
      opacity: 0.18,
      scale: 0.75,
      transformOrigin: '50% 50%',
      duration: 0.56,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 0.18,
      stagger: { each: 0.13, from: 'random' },
    });
    gsap.to('.xmas-light-g3', {
      opacity: 0.25,
      scale: 0.8,
      transformOrigin: '50% 50%',
      duration: 0.34,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 0.31,
      stagger: { each: 0.09, from: 'random' },
    });

    // Continuous falling snow animation (visible once #snow-layer fades in during Act 4)
    const flakeEls = svgRoot.querySelectorAll<SVGCircleElement>('#snow-layer .snowflake');
    flakeEls.forEach((el) => {
      const drift = Number(el.dataset.drift ?? 30);
      const dur = Number(el.dataset.duration ?? 5);
      const delay = Number(el.dataset.delay ?? 0);

      gsap.fromTo(
        el,
        { y: 0, x: 0 },
        {
          y: 780,
          x: drift,
          duration: dur,
          delay,
          repeat: -1,
          ease: 'none',
        }
      );
    });

    // -------------------------------------------------------------------------
    // MASTER 24.0-SECOND SINGLE-RUN STORY TIMELINE (starts paused for Start button)
    // -------------------------------------------------------------------------
    master = gsap.timeline({
      paused: true,
      repeat: 0,
      defaults: { ease: 'power1.inOut' },
      onUpdate: () => {
        onUpdate?.(master.time(), master.progress());
      },
      onComplete: () => {
        onComplete?.();
      },
    });

    // Helper: deterministic bouncy flat-vector walk cycle
    const addWalkCycle = (startTime: number, steps: number, stepDur = 0.27, settle = true) => {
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
    // INITIAL STATE (t = 0.0s) — Sunny Departure Day with Sun
    // =========================================================================
    master.set('#sky-day', { opacity: 1 }, 0);
    master.set('#sky-twilight', { opacity: 0 }, 0);
    master.set('#sky-space', { opacity: 0 }, 0);
    master.set('#sky-winter-night', { opacity: 0 }, 0);
    master.set('#space-world', { opacity: 0 }, 0);
    master.set('#stars-far', { x: 0 }, 0);
    master.set('#planets-mid', { x: 0 }, 0);
    master.set('#streaks-near', { x: 0 }, 0);
    master.set('#launchpad-group', { x: 0, y: 0 }, 0);
    master.set('#north-pole-group', { x: 1420, y: 0, opacity: 0 }, 0);
    master.set('#snow-layer', { opacity: 0 }, 0);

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
    // ACT 1: SUNNY DEPARTURE & BOARDING (0.0s – 5.0s)
    // =========================================================================
    master.addLabel('act1-approach', 0);

    for (let i = 0; i < 5; i++) {
      master.to('#gantry-beacon', { opacity: 0.25, duration: 0.4 }, i * 0.9);
      master.to('#gantry-beacon', { opacity: 1, duration: 0.4 }, i * 0.9 + 0.45);
    }

    // Character walks left -> right to the rocket hatch
    master.to('#bean-character', { x: 470, duration: 2.97, ease: 'none' }, 0);
    addWalkCycle(0, 11, 0.27);

    // Cute blink mid-walk
    master.to('#char-eyes', { scaleY: 0.1, duration: 0.08 }, 1.45);
    master.to('#char-eyes', { scaleY: 1, duration: 0.08 }, 1.57);

    // Excited wave & hatch opens (3.05s – 3.65s)
    master.to('#char-arm-r', { rotation: -26, duration: 0.16, transformOrigin: '0% 50%' }, 3.05);
    master.to('#char-arm-r', { rotation: 16, duration: 0.16, transformOrigin: '0% 50%' }, 3.21);
    master.to('#char-arm-r', { rotation: -20, duration: 0.16, transformOrigin: '0% 50%' }, 3.37);
    master.to('#rocket-hatch', { x: 26, opacity: 0.2, duration: 0.4, ease: 'power2.out' }, 3.2);

    // Hop inside the rocket hatch (3.65s – 4.35s)
    master.to('#char-rig', { scaleY: 0.84, scaleX: 1.14, duration: 0.14, ease: 'power1.in' }, 3.55);
    master.to('#char-shadow', { opacity: 0, duration: 0.22 }, 3.7);
    master.to('#bean-character', { x: 546, duration: 0.58, ease: 'power1.inOut' }, 3.7);
    master.to('#bean-character', { y: 446, duration: 0.3, ease: 'power2.out' }, 3.7);
    master.to('#bean-character', { y: 468, scale: 0.38, opacity: 0, duration: 0.28, ease: 'power2.in' }, 4.0);

    // Hatch closes & bean pops up in porthole (4.35s – 4.95s)
    master.to('#rocket-hatch', { x: 0, opacity: 1, duration: 0.35, ease: 'power2.inOut' }, 4.35);
    master.to('#porthole-bean', { y: 4, opacity: 1, duration: 0.4, ease: 'back.out(1.8)' }, 4.5);

    // =========================================================================
    // ACT 2: IGNITION, LIFTOFF & HORIZONTAL PITCH-OVER (5.0s – 8.5s)
    // =========================================================================
    master.addLabel('act2-liftoff', 5.0);

    for (let i = 0; i < 8; i++) {
      master.to('#rocket-body-rig', { x: i % 2 === 0 ? -4 : 4, duration: 0.075, ease: 'none' }, 5.0 + i * 0.075);
    }
    master.to('#rocket-body-rig', { x: 0, duration: 0.06 }, 5.6);

    // Smoke puffs & flame ignition
    master.to('#rocket-flame', { opacity: 1, scaleY: 1, scaleX: 1, duration: 0.42, ease: 'power2.out' }, 5.15);
    master.to('#smoke-puffs', { opacity: 0.95, scale: 1.15, duration: 0.5, ease: 'power2.out' }, 5.2);
    master.to('#smoke-puffs', { x: 180, y: 690, scale: 2.2, opacity: 0, duration: 1.5, ease: 'power1.in' }, 5.8);

    // Liftoff & pitch 90deg horizontal left-to-right
    master.to('#rocket-group', { y: 310, duration: 1.0, ease: 'power2.in' }, 5.6);
    master.to('#rocket-group', { x: 340, y: 340, rotation: 90, duration: 1.9, ease: 'power2.inOut' }, 6.6);

    // Sunny launchpad & Sun sweep off bottom-left
    master.to('#launchpad-group', { x: -1450, y: 340, duration: 2.4, ease: 'power2.in' }, 5.8);

    // Sky transitions: sunny day -> twilight -> deep space
    master.to('#sky-twilight', { opacity: 1, duration: 1.4, ease: 'sine.inOut' }, 6.0);
    master.to('#sky-space', { opacity: 1, duration: 1.7, ease: 'sine.inOut' }, 7.0);
    master.to('#space-world', { opacity: 1, duration: 1.3, ease: 'sine.inOut' }, 7.4);

    // =========================================================================
    // ACT 3: DEEP SPACE HORIZONTAL FLIGHT (8.5s – 17.5s)
    // =========================================================================
    master.addLabel('act3-space', 8.5);

    // Continuous pulsing exhaust flame throughout flight & landing burn (5.6s – 21.3s)
    for (let t = 5.6; t < 21.2; t += 0.24) {
      master.to('#flame-outer', { scaleY: 1.18, scaleX: 0.92, transformOrigin: '50% 0%', duration: 0.12, ease: 'sine.inOut' }, t);
      master.to('#flame-outer', { scaleY: 0.88, scaleX: 1.06, transformOrigin: '50% 0%', duration: 0.12, ease: 'sine.inOut' }, t + 0.12);
      master.to('#flame-mid', { scaleY: 1.24, transformOrigin: '50% 0%', duration: 0.12, ease: 'sine.inOut' }, t);
      master.to('#flame-mid', { scaleY: 0.84, transformOrigin: '50% 0%', duration: 0.12, ease: 'sine.inOut' }, t + 0.12);
    }

    // Horizontal left -> right cruise through deep space
    master.to('#rocket-group', { x: 520, duration: 4.0, ease: 'sine.inOut' }, 8.5);
    master.to('#rocket-group', { x: 650, duration: 2.2, ease: 'power2.out' }, 12.5);
    master.to('#rocket-group', { x: 740, duration: 2.8, ease: 'sine.inOut' }, 14.7);

    // Gentle floating vertical sine bob
    const bobPoints = [312, 366, 322, 360, 326];
    bobPoints.forEach((yVal, idx) => {
      master.to('#rocket-group', { y: yVal, duration: 1.75, ease: 'sine.inOut' }, 8.5 + idx * 1.75);
    });

    // Multi-layer parallax space scrolling right -> left
    master.to('#stars-far', { x: -900, duration: 10.6, ease: 'none' }, 7.6);
    master.to('#planets-mid', { x: -3350, duration: 10.6, ease: 'none' }, 7.6);
    master.to('#streaks-near', { x: -3900, duration: 10.6, ease: 'none' }, 7.6);

    master.to(
      '.twinkle-star',
      { opacity: 0.35, duration: 0.6, stagger: { each: 0.07, repeat: 12, yoyo: true } },
      7.8
    );

    // =========================================================================
    // ACT 4: SNOWY NIGHT DESCENT & NORTH POLE LANDING (17.5s – 24.0s)
    // =========================================================================
    master.addLabel('act4-landing', 17.5);

    // Transition from deep space into Snowy Winter Night with glowing Full Moon
    master.to('#space-world', { opacity: 0, duration: 1.2, ease: 'sine.inOut' }, 17.5);
    master.to('#sky-winter-night', { opacity: 1, duration: 1.5, ease: 'sine.inOut' }, 17.5);
    master.to('#snow-layer', { opacity: 1, duration: 1.4, ease: 'sine.inOut' }, 18.0);

    // North Pole snowy landscape, Christmas trees & landing pad glide in from the right!
    master.set('#north-pole-group', { x: 1420, opacity: 1 }, 17.8);
    master.to('#north-pole-group', { x: 0, duration: 2.3, ease: 'power3.out' }, 17.85);

    // Rocket glides toward North Pole pad (x=920), pitches back upright (90deg -> 0deg), retro-burns down!
    master.to(
      '#rocket-group',
      { x: 920, y: 215, rotation: 0, duration: 1.85, ease: 'power2.inOut' },
      18.1
    );
    master.to(
      '#rocket-group',
      { y: 410, duration: 1.4, ease: 'power2.out' },
      19.95
    );

    // Soft snow-dust puff cloud on touchdown at pad (x=920, y=565)
    master.set('#smoke-puffs', { x: 920, y: 565, scale: 0.35, opacity: 0 }, 20.6);
    master.to('#smoke-puffs', { opacity: 0.85, scale: 1.15, duration: 0.45, ease: 'power2.out' }, 20.85);
    master.to('#smoke-puffs', { scale: 1.85, opacity: 0, duration: 0.9, ease: 'power1.out' }, 21.3);

    // Gentle touchdown squash & engine cut-off
    master.to('#rocket-body-rig', { scaleY: 0.94, scaleX: 1.05, duration: 0.14, ease: 'power2.out' }, 21.32);
    master.to('#rocket-body-rig', { scaleY: 1, scaleX: 1, duration: 0.22, ease: 'back.out(2)' }, 21.46);
    master.to('#rocket-flame', { opacity: 0, scaleY: 0.25, duration: 0.35, ease: 'power2.in' }, 21.25);

    // Hatch slides open, bean exits porthole & hops out onto the North Pole snow!
    master.to('#porthole-bean', { y: 22, opacity: 0, duration: 0.28, ease: 'power2.in' }, 21.55);
    master.to('#rocket-hatch', { x: 26, opacity: 0.2, duration: 0.35, ease: 'power2.out' }, 21.65);

    master.set('#bean-character', { x: 902, y: 468, scale: 0.38, opacity: 0 }, 21.85);
    master.set('#char-rig', { y: 0, scaleX: 1, scaleY: 1 }, 21.85);
    master.to('#bean-character', { x: 808, scale: 1, opacity: 1, duration: 0.58, ease: 'power1.out' }, 21.9);
    master.to('#bean-character', { y: 438, duration: 0.26, ease: 'power2.out' }, 21.9);
    master.to('#bean-character', { y: 528, duration: 0.32, ease: 'bounce.out' }, 22.16);
    master.to('#char-shadow', { opacity: 0.55, scaleX: 1, duration: 0.25 }, 22.2);

    // Close hatch behind them
    master.to('#rocket-hatch', { x: 0, opacity: 1, duration: 0.35, ease: 'power2.inOut' }, 22.4);

    // Happy couple steps toward the Christmas tree & festive two-arm celebration wave!
    master.to('#bean-character', { x: 752, duration: 0.54, ease: 'none' }, 22.52);
    addWalkCycle(22.52, 2, 0.27);

    // Joyful holiday wave under the Full Moon & falling snow
    master.to('#char-arm-l', { rotation: 24, duration: 0.2, transformOrigin: '100% 50%' }, 23.15);
    master.to('#char-arm-r', { rotation: -24, duration: 0.2, transformOrigin: '0% 50%' }, 23.15);
    master.to('#char-rig', { y: -14, duration: 0.22, ease: 'power2.out' }, 23.2);
    master.to('#char-rig', { y: 0, duration: 0.24, ease: 'bounce.out' }, 23.42);
    master.to('#char-arm-l', { rotation: -12, duration: 0.2, transformOrigin: '100% 50%' }, 23.45);
    master.to('#char-arm-r', { rotation: 14, duration: 0.2, transformOrigin: '0% 50%' }, 23.45);
    master.to('#char-arm-l', { rotation: 20, duration: 0.2, transformOrigin: '100% 50%' }, 23.68);
    master.to('#char-arm-r', { rotation: -20, duration: 0.2, transformOrigin: '0% 50%' }, 23.68);

    // Lock master timeline to exact 24.000s
    master.to({}, { duration: 0.001 }, TOTAL_DURATION - 0.001);
  }, svgRoot);

  return {
    timeline: master,
    revert: () => ctx.revert(),
  };
}
