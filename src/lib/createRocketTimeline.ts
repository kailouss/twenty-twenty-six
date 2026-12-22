import gsap from 'gsap';
import { WRAPPED_MONTHS } from './wrappedMonths';

export const TOTAL_DURATION = 38.5;

/**
 * Creates a deterministic single-run 2026 Christmas Wrapped Sleigh journey:
 *  - Act 1 (0.0s – 4.8s): Sunny day with Sun; bean astronaut walks to empty Christmas sleigh & hops in
 *  - Act 2 (4.8s – 7.0s): Reindeers gallop & lift the sleigh into deep starry space
 *  - Buffer (7.0s – 8.0s): 1 second after takeoff before January zooms in
 *  - Act 3 (8.0s – 32.0s): 12-month Wrapped photo showcase (2.0s per month × 12 = 24.0s)
 *    with directional speed-blur + speed-lines transitions & zoomed-in astronaut bean always visible
 *  - Act 4 (32.0s – 38.5s): Snowy night landing under Full Moon beside 2-storey Gingerbread House &
 *    Christmas trees; bean hops out, removes astronaut suit, and waves as Santa greets from the porch!
 */
export function createRocketTimeline(
  svgRoot: SVGSVGElement,
  onUpdate?: (time: number, progress: number) => void,
  onComplete?: () => void
): { timeline: gsap.core.Timeline; revert: () => void } {
  let master!: gsap.core.Timeline;

  const ctx = gsap.context(() => {
    // -------------------------------------------------------------------------
    // AMBIENT CONTINUOUS EFFECTS (Sunbeams, Rudolph glow, Flickering Lights, Snow, Santa Wave)
    // -------------------------------------------------------------------------
    gsap.to('#sun-rays', {
      rotation: 360,
      transformOrigin: '50% 50%',
      duration: 28,
      repeat: -1,
      ease: 'none',
    });

    gsap.to('#rudolph-glow', {
      scale: 1.35,
      opacity: 0.65,
      transformOrigin: '50% 50%',
      duration: 0.55,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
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

    // Friendly continuous wave for Santa Claus on the gingerbread house porch
    gsap.to('#santa-arm-r', {
      rotation: -22,
      transformOrigin: '0% 100%',
      duration: 0.38,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // Continuous foreground falling snow animation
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

    // Continuous ambient horizontal speed lines during Wrapped showcase
    gsap.fromTo(
      '.ambient-speed-line',
      { x: 260 },
      {
        x: -1460,
        duration: 1.4,
        repeat: -1,
        ease: 'none',
        stagger: { each: 0.16, repeat: -1 },
      }
    );

    // -------------------------------------------------------------------------
    // MASTER SINGLE-RUN STORY TIMELINE (starts paused for Start button)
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

    // Helper: bouncy flat-vector walk cycle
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
    // INITIAL STATE (t = 0.0s) — Sunny Departure Day with Sun & Waiting Sleigh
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
    master.set('#santa-claus', { opacity: 0, y: -32, scale: 0.85, transformOrigin: '50% 100%' }, 0);
    master.set('#merry-christmas-banner', { opacity: 0, scale: 0.8, y: 124, transformOrigin: '50% 50%' }, 0);
    master.set('#house-door', { scaleX: 1, transformOrigin: '100% 50%' }, 0);

    master.set('#sleigh-group', { x: 560, y: 515, rotation: 0, scale: 1, transformOrigin: '50% 50%' }, 0);
    master.set('#sleigh-rider', { opacity: 0, y: -6 }, 0);
    master.set('#sleigh-magic-trail', { opacity: 0 }, 0);
    master.set('.sleigh-shadow', { opacity: 0.45 }, 0);

    master.set('#bean-character', { x: 115, y: 528, scale: 1, opacity: 1, transformOrigin: '50% 50%' }, 0);
    master.set('#char-rig', { y: 0, scaleX: 1, scaleY: 1, transformOrigin: '50% 100%' }, 0);
    master.set('#char-shadow', { opacity: 0.65, scaleX: 1, transformOrigin: '50% 50%' }, 0);
    master.set('#char-eyes', { scaleY: 1, transformOrigin: '50% 50%' }, 0);
    master.set('#char-astronaut-suit', { opacity: 1, y: 0, scale: 1, transformOrigin: '50% 50%' }, 0);

    // Wrapped showcase initial hidden state (ready for literal zoom-in from sleigh!)
    master.set('#wrapped-showcase', { opacity: 0 }, 0);
    master.set('#wrapped-stage', { x: 410, y: 282, attr: { filter: 'none' } }, 0);
    master.set('#wrapped-bean-cam', { x: 520, y: 450, opacity: 0, scale: 0.22, attr: { filter: 'none' }, transformOrigin: '50% 50%' }, 0);
    master.set('#wrapped-bean-head', { rotation: 0, y: 0, transformOrigin: '50% 60%' }, 0);
    master.set('#wrapped-faces', { x: -34, y: -92, rotation: -6, transformOrigin: '50% 50%' }, 0);
    master.set('#fx-head-explode', { opacity: 0, scale: 0.2, transformOrigin: '50% 100%' }, 0);
    master.set('.face-reaction', { opacity: 0, scale: 0.75, transformOrigin: '50% 50%' }, 0);
    master.set('#face-big-smile', { opacity: 1, scale: 1 }, 0);
    master.set('#wrapped-speed-burst', { opacity: 0, x: 0 }, 0);
    master.set('#wrapped-blur-node', { attr: { stdDeviation: '0 0' } }, 0);
    master.set('#bean-blur-node', { attr: { stdDeviation: '0 0' } }, 0);
    master.set('.wrapped-card', { opacity: 0, x: 0, scale: 0.25, scaleX: 1, transformOrigin: '50% 50%' }, 0);

    // =========================================================================
    // ACT 1: SUNNY DEPARTURE & BOARDING THE SLEIGH (0.0s – 4.8s)
    // =========================================================================
    master.to('#bean-character', { x: 432, duration: 2.97, ease: 'none' }, 0);
    addWalkCycle(0, 11, 0.27);

    master.to('#char-eyes', { scaleY: 0.1, duration: 0.08 }, 1.45);
    master.to('#char-eyes', { scaleY: 1, duration: 0.08 }, 1.57);

    master.to('#char-arm-r', { rotation: -26, duration: 0.16, transformOrigin: '0% 50%' }, 3.05);
    master.to('#char-arm-r', { rotation: 16, duration: 0.16, transformOrigin: '0% 50%' }, 3.21);
    master.to('#char-arm-r', { rotation: -20, duration: 0.16, transformOrigin: '0% 50%' }, 3.37);

    // Hop into empty sleigh seat
    master.to('#char-rig', { scaleY: 0.84, scaleX: 1.14, duration: 0.14, ease: 'power1.in' }, 3.55);
    master.to('#char-shadow', { opacity: 0, duration: 0.22 }, 3.7);
    master.to('#bean-character', { x: 538, duration: 0.58, ease: 'power1.inOut' }, 3.7);
    master.to('#bean-character', { y: 425, duration: 0.3, ease: 'power2.out' }, 3.7);
    master.to('#bean-character', { y: 486, scale: 0.65, opacity: 0, duration: 0.28, ease: 'power2.in' }, 4.0);

    master.to('#sleigh-rider', { opacity: 1, y: -22, duration: 0.36, ease: 'back.out(1.8)' }, 4.25);

    // =========================================================================
    // ACT 2: MAGICAL REINDEER TAKEOFF INTO SPACE (4.8s – 7.0s)
    // =========================================================================
    // Reindeer galloping leg animation throughout flight (4.8s – 34.8s)
    for (let t = 4.8; t < 34.7; t += 0.36) {
      master.to('.reindeer-leg-f', { rotation: -34, transformOrigin: '50% 0%', duration: 0.18, ease: 'sine.inOut' }, t);
      master.to('.reindeer-leg-f', { rotation: 22, transformOrigin: '50% 0%', duration: 0.18, ease: 'sine.inOut' }, t + 0.18);
      master.to('.reindeer-leg-b', { rotation: 34, transformOrigin: '50% 0%', duration: 0.18, ease: 'sine.inOut' }, t);
      master.to('.reindeer-leg-b', { rotation: -22, transformOrigin: '50% 0%', duration: 0.18, ease: 'sine.inOut' }, t + 0.18);
      master.to('#reindeer-lead', { y: -6, duration: 0.18, ease: 'sine.out' }, t);
      master.to('#reindeer-lead', { y: 4, duration: 0.18, ease: 'sine.in' }, t + 0.18);
      master.to('#reindeer-back', { y: 0, duration: 0.18, ease: 'sine.out' }, t + 0.09);
      master.to('#reindeer-back', { y: 8, duration: 0.18, ease: 'sine.in' }, t + 0.27);
    }
    master.to(['.reindeer-leg-f', '.reindeer-leg-b'], { rotation: 0, duration: 0.25 }, 34.8);
    master.to('#reindeer-lead', { y: 4, duration: 0.25 }, 34.8);
    master.to('#reindeer-back', { y: 6, duration: 0.25 }, 34.8);

    // Sparkling stardust trail
    master.to('.sleigh-shadow', { opacity: 0, duration: 0.35 }, 4.85);
    master.to('#sleigh-magic-trail', { opacity: 1, duration: 0.5, ease: 'power2.out' }, 4.9);
    for (let t = 5.0; t < 34.5; t += 0.34) {
      master.to('.magic-spark', { opacity: 0.25, scale: 0.6, transformOrigin: '50% 50%', duration: 0.17, stagger: 0.03 }, t);
      master.to('.magic-spark', { opacity: 1, scale: 1.2, transformOrigin: '50% 50%', duration: 0.17, stagger: 0.03 }, t + 0.17);
    }

    // Climb into space (4.8s -> 7.0s)
    master.to('#sleigh-group', { x: 420, y: 335, rotation: -14, duration: 1.3, ease: 'power2.inOut' }, 4.8);
    master.to('#sleigh-group', { x: 460, y: 350, rotation: 0, duration: 0.9, ease: 'power2.inOut' }, 6.1);
    master.to('#launchpad-group', { x: -1450, y: 340, duration: 2.1, ease: 'power2.in' }, 5.0);

    master.to('#sky-twilight', { opacity: 1, duration: 1.1, ease: 'sine.inOut' }, 5.3);
    master.to('#sky-space', { opacity: 1, duration: 1.3, ease: 'sine.inOut' }, 6.0);
    master.to('#space-world', { opacity: 1, duration: 1.0, ease: 'sine.inOut' }, 6.3);

    // Continuous deep-space parallax scroll across the entire space travel + Wrapped showcase
    master.to('#stars-far', { x: -1100, duration: 25.8, ease: 'none' }, 6.5);
    master.to('#planets-mid', { x: -3550, duration: 25.8, ease: 'none' }, 6.5);
    master.to('#streaks-near', { x: -4200, duration: 25.8, ease: 'none' }, 6.5);

    master.to(
      '.twinkle-star',
      { opacity: 0.35, duration: 0.6, stagger: { each: 0.07, repeat: 34, yoyo: true } },
      6.6
    );

    // =========================================================================
    // ACT 3: 12-MONTH WRAPPED PHOTO SHOWCASE (8.0s – 32.0s = 12 × 2.0s)
    // Storyboard:
    //  - Literal camera ZOOM-IN with blur motion from sleigh -> zoomed-in bean head + January
    //  - Bean body stays facing forward while its face/gaze looks UP directly at the photo
    //    (looking back up-left when photo is behind it, straight up overhead, up-right when ahead!)
    // =========================================================================
    const SHOWCASE_START = 8.0;
    const MONTH_DURATION = 2.0;

    // LITERAL ZOOM-IN WITH BLUR MOTION from sleigh (Frame A) -> zoomed-in bean head (Frame B)!
    master.set('#wrapped-speed-burst', { x: 260, opacity: 0.9 }, SHOWCASE_START - 0.25);
    master.to('#wrapped-speed-burst', { x: -1280, opacity: 0, duration: 0.55, ease: 'power2.in' }, SHOWCASE_START - 0.25);

    // Sleigh zooms hugely toward camera with blur and dissolves seamlessly into zoomed-in bean head
    master.set('#sleigh-group', { attr: { filter: 'url(#bean-zoom-blur)' } }, SHOWCASE_START - 0.25);
    master.set('#wrapped-bean-cam', { attr: { filter: 'url(#bean-zoom-blur)' } }, SHOWCASE_START - 0.1);
    master.to('#bean-blur-node', { attr: { stdDeviation: '18 10' }, duration: 0.22, ease: 'power2.in' }, SHOWCASE_START - 0.25);
    master.to('#bean-blur-node', { attr: { stdDeviation: '0 0' }, duration: 0.28, ease: 'power2.out' }, SHOWCASE_START + 0.26);
    master.set('#sleigh-group', { attr: { filter: 'none' } }, SHOWCASE_START + 0.55);
    master.set('#wrapped-bean-cam', { attr: { filter: 'none' } }, SHOWCASE_START + 0.55);

    master.to(
      '#sleigh-group',
      { x: 960, y: 590, scale: 3.4, opacity: 0, duration: 0.48, ease: 'power3.in' },
      SHOWCASE_START - 0.22
    );

    master.to('#wrapped-showcase', { opacity: 1, duration: 0.22, ease: 'power1.out' }, SHOWCASE_START - 0.08);
    // Bean head literally zooms in from the sleigh rider's scale & position into Frame B (bottom-right)
    master.to(
      '#wrapped-bean-cam',
      { x: 1040, y: 645, scale: 1, opacity: 1, duration: 0.56, ease: 'power3.out' },
      SHOWCASE_START - 0.08
    );

    // Gentle living bob on the zoomed-in astronaut bean head throughout all 12 months
    for (let t = SHOWCASE_START + 0.6; t < SHOWCASE_START + 23.6; t += 1.0) {
      master.to('#wrapped-bean-head', { y: -10, duration: 0.5, ease: 'sine.inOut' }, t);
      master.to('#wrapped-bean-head', { y: 4, duration: 0.5, ease: 'sine.inOut' }, t + 0.5);
    }

    // Iterate all 12 months (January .. December), 2.0s each
    const lastIdx = WRAPPED_MONTHS.length - 1; // 11
    WRAPPED_MONTHS.forEach((m, i) => {
      const startT = SHOWCASE_START + i * MONTH_DURATION;
      const cardSel = `#wrapped-card-${i}`;
      const dotSel = `#wrapped-dot-${i}`;
      const faceSel = `#face-${m.reaction}`;
      const progressFrac = i / lastIdx;

      // Head travels progressively RIGHT (1040) -> LEFT (220)
      const headX = Math.round(1040 - progressFrac * 820);
      // Photo stage shifts opposite: UPPER-LEFT (410) -> UPPER-RIGHT (860)
      const stageX = Math.round(410 + progressFrac * 450);

      // Compute directional gaze so the face ALWAYS looks UP and directly AT the photo!
      // When photo is behind (stageX < headX), face turns back (negative X) while body stays facing forward.
      // When photo is ahead (stageX > headX), face looks forward & up (positive X).
      const deltaX = stageX - headX; // -630 in Jan -> +640 in Dec
      const normX = Math.max(-1, Math.min(1, deltaX / 520));
      const gazeX = Math.round(normX * 36); // -36px (looking back left) -> +36px (looking forward right)
      const gazeY = -96 + Math.round(Math.abs(normX) * 6); // lifted upward glancing at photo above!
      const gazeTilt = Math.round(normX * 8); // subtle natural head-turn angle toward photo

      // Highlight current month in the 12-segment Wrapped progress bar
      master.to(dotSel, { fill: m.accent, opacity: 1, duration: 0.25 }, startT);

      if (i === 0) {
        // JANUARY (Frame B): Zoom smoothly into the first photo 1s after takeoff, bean looking UP & BACK at it!
        master.set('#wrapped-faces', { x: gazeX, y: gazeY, rotation: gazeTilt }, startT);
        master.set(cardSel, { x: 0, scale: 0.22, scaleX: 1, opacity: 0 }, startT);
        master.to(cardSel, { scale: 1, opacity: 1, duration: 0.65, ease: 'power3.out' }, startT);
        master.to(cardSel, { scale: 1.03, duration: 1.2, ease: 'sine.inOut' }, startT + 0.65);
      } else {
        const prevCardSel = `#wrapped-card-${i - 1}`;
        const prevFaceSel = `#face-${WRAPPED_MONTHS[i - 1].reaction}`;

        // Move head progressively RIGHT -> LEFT & photo stage LEFT -> RIGHT!
        master.to('#wrapped-bean-cam', { x: headX, duration: 0.55, ease: 'power2.inOut' }, startT);
        master.to('#wrapped-stage', { x: stageX, duration: 0.55, ease: 'power2.inOut' }, startT);
        // Smoothly steer the bean's upward gaze directly toward the new photo position (looking back when photo is behind!)
        master.to('#wrapped-faces', { x: gazeX, y: gazeY, rotation: gazeTilt, duration: 0.45, ease: 'power2.out' }, startT);

        // SPEED BLUR MOTION + SPEED LINES WARP TRANSITION between months!
        master.set('#wrapped-speed-burst', { x: 260, opacity: 0.95 }, startT - 0.08);
        master.to('#wrapped-speed-burst', { x: -1280, opacity: 0, duration: 0.42, ease: 'power2.in' }, startT - 0.06);

        // Directional horizontal SVG motion blur spikes & clears on snap-in (filter active only during transition for 60 FPS!)
        master.set('#wrapped-stage', { attr: { filter: 'url(#wrapped-motion-blur)' } }, startT - 0.08);
        master.to('#wrapped-blur-node', { attr: { stdDeviation: '28 0' }, duration: 0.14, ease: 'power2.in' }, startT - 0.08);
        master.to('#wrapped-blur-node', { attr: { stdDeviation: '0 0' }, duration: 0.2, ease: 'power2.out' }, startT + 0.18);
        master.set('#wrapped-stage', { attr: { filter: 'none' } }, startT + 0.39);

        // Previous month whooshes out to the left with horizontal stretch
        master.to(
          prevCardSel,
          { x: -960, scaleX: 1.28, opacity: 0, duration: 0.28, ease: 'power2.in' },
          startT - 0.06
        );

        // Next month streaks in from the right and snaps crisp!
        master.set(cardSel, { x: 960, scale: 1, scaleX: 1.28, opacity: 0 }, startT - 0.02);
        master.to(
          cardSel,
          { x: 0, scaleX: 1, opacity: 1, duration: 0.34, ease: 'power3.out' },
          startT + 0.04
        );
        master.to(cardSel, { scale: 1.03, duration: 1.45, ease: 'sine.inOut' }, startT + 0.42);

        // Swap expressive face reaction with a lively pop!
        master.to(prevFaceSel, { opacity: 0, scale: 0.7, duration: 0.14, ease: 'power1.in' }, startT);
        master.to(faceSel, { opacity: 1, scale: 1, duration: 0.28, ease: 'back.out(2.2)' }, startT + 0.12);

        // Special comic burst for 'head-explode' reaction (September)!
        if (m.reaction === 'head-explode') {
          master.to('#fx-head-explode', { opacity: 1, scale: 1.08, duration: 0.32, ease: 'back.out(2.2)' }, startT + 0.14);
          master.to('#wrapped-bean-head', { rotation: -8, duration: 0.08 }, startT + 0.14);
          master.to('#wrapped-bean-head', { rotation: 8, duration: 0.08 }, startT + 0.22);
          master.to('#wrapped-bean-head', { rotation: -5, duration: 0.08 }, startT + 0.3);
          master.to('#wrapped-bean-head', { rotation: 0, duration: 0.12 }, startT + 0.38);
          master.to('#fx-head-explode', { opacity: 0, scale: 0.3, duration: 0.25 }, startT + 1.85);
        } else {
          // Cute reactive speed-tilt on normal month transitions
          master.to('#wrapped-bean-head', { rotation: -9, duration: 0.14, ease: 'power2.out' }, startT);
          master.to('#wrapped-bean-head', { rotation: 0, duration: 0.28, ease: 'back.out(2)' }, startT + 0.14);
        }
      }
    });

    // Exit Wrapped Showcase right after December's 2 seconds (t = 32.0s) with matching zoom-out blur!
    const SHOWCASE_END = SHOWCASE_START + WRAPPED_MONTHS.length * MONTH_DURATION; // 32.0s
    master.set('#wrapped-stage', { attr: { filter: 'url(#wrapped-motion-blur)' } }, SHOWCASE_END - 0.06);
    master.set('#wrapped-bean-cam', { attr: { filter: 'url(#bean-zoom-blur)' } }, SHOWCASE_END - 0.04);
    master.to('#wrapped-blur-node', { attr: { stdDeviation: '26 0' }, duration: 0.14 }, SHOWCASE_END - 0.06);
    master.to('#bean-blur-node', { attr: { stdDeviation: '14 8' }, duration: 0.16 }, SHOWCASE_END - 0.04);
    master.to('#wrapped-blur-node', { attr: { stdDeviation: '0 0' }, duration: 0.18 }, SHOWCASE_END + 0.2);
    master.to('#bean-blur-node', { attr: { stdDeviation: '0 0' }, duration: 0.2 }, SHOWCASE_END + 0.25);
    master.set('#wrapped-stage', { attr: { filter: 'none' } }, SHOWCASE_END + 0.39);
    master.set('#wrapped-bean-cam', { attr: { filter: 'none' } }, SHOWCASE_END + 0.46);
    master.to(`#wrapped-card-${lastIdx}`, { x: -980, scaleX: 1.25, opacity: 0, duration: 0.32, ease: 'power2.in' }, SHOWCASE_END - 0.04);
    master.to('#wrapped-bean-cam', { x: 520, y: 320, scale: 0.24, opacity: 0, duration: 0.42, ease: 'power2.in' }, SHOWCASE_END);
    master.to('#wrapped-showcase', { opacity: 0, duration: 0.4 }, SHOWCASE_END + 0.15);

    // Return full sleigh cleanly for North Pole descent
    master.set('#sleigh-group', { x: 260, y: 290, scale: 1, opacity: 0 }, SHOWCASE_END - 0.05);
    master.to('#sleigh-group', { x: 560, y: 310, opacity: 1, duration: 0.85, ease: 'power2.out' }, SHOWCASE_END);

    // =========================================================================
    // ACT 4: SNOWY NORTH POLE LANDING, SUIT REMOVAL & SANTA'S GREETING (32.0s – 38.5s)
    // =========================================================================
    const LANDING_START = SHOWCASE_END; // 32.0s

    master.to('#space-world', { opacity: 0, duration: 1.2, ease: 'sine.inOut' }, LANDING_START);
    master.to('#sky-winter-night', { opacity: 1, duration: 1.5, ease: 'sine.inOut' }, LANDING_START);
    master.to('#snow-layer', { opacity: 1, duration: 1.4, ease: 'sine.inOut' }, LANDING_START + 0.4);

    // North Pole snowy village (2-storey Gingerbread House + Christmas trees) glides in from right
    master.set('#north-pole-group', { x: 1420, opacity: 1 }, LANDING_START + 0.3);
    master.to('#north-pole-group', { x: 0, duration: 2.3, ease: 'power3.out' }, LANDING_START + 0.35);

    // Sleigh & reindeers glide gently downward onto the snow clearing on the right (x=860, y=515)
    master.to('#sleigh-group', { x: 830, y: 410, rotation: 8, duration: 1.4, ease: 'power1.inOut' }, LANDING_START + 0.5);
    master.to('#sleigh-group', { x: 860, y: 515, rotation: 0, duration: 1.35, ease: 'power2.out' }, LANDING_START + 1.9);
    master.to('#sleigh-magic-trail', { opacity: 0, duration: 0.55, ease: 'power2.out' }, LANDING_START + 2.8);
    master.to('.sleigh-shadow', { opacity: 0.35, duration: 0.4 }, LANDING_START + 3.0);

    // Bean astronaut hops out of the landed sleigh onto the snow
    master.to('#sleigh-rider', { opacity: 0, y: -6, duration: 0.2 }, LANDING_START + 3.35);
    master.set('#bean-character', { x: 836, y: 486, scale: 0.72, opacity: 0 }, LANDING_START + 3.35);
    master.set('#char-rig', { y: 0, scaleX: 1, scaleY: 1 }, LANDING_START + 3.35);
    master.to('#bean-character', { x: 745, scale: 1, opacity: 1, duration: 0.55, ease: 'power1.out' }, LANDING_START + 3.4);
    master.to('#bean-character', { y: 446, duration: 0.25, ease: 'power2.out' }, LANDING_START + 3.4);
    master.to('#bean-character', { y: 528, duration: 0.3, ease: 'bounce.out' }, LANDING_START + 3.65);
    master.to('#char-shadow', { opacity: 0.55, scaleX: 1, duration: 0.25 }, LANDING_START + 3.7);

    // Bean walks happily over toward the 2-storey Gingerbread House
    master.to('#bean-character', { x: 482, duration: 1.08, ease: 'none' }, LANDING_START + 4.05);
    addWalkCycle(LANDING_START + 4.05, 4, 0.27);

    // Once landed at North Pole: REMOVE the astronaut suit smoothly!
    master.to(
      '#char-astronaut-suit',
      { y: -24, scale: 1.15, opacity: 0, duration: 0.42, ease: 'power2.out' },
      LANDING_START + 4.45
    );

    // Gingerbread house door swings open, Santa waves, & "MERRY CHRISTMAS" blooms in the North Pole sky!
    master.to('#house-door', { scaleX: 0.15, duration: 0.42, ease: 'power2.inOut' }, LANDING_START + 4.15);
    master.to('#santa-claus', { opacity: 1, y: -28, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }, LANDING_START + 4.45);
    master.to(
      '#merry-christmas-banner',
      { opacity: 1, scale: 1, y: 108, duration: 0.85, ease: 'back.out(1.5)' },
      LANDING_START + 4.35
    );

    // Suit-free bean waves joyfully back at Santa Claus!
    master.to('#char-arm-l', { rotation: 24, duration: 0.2, transformOrigin: '100% 50%' }, LANDING_START + 5.3);
    master.to('#char-arm-r', { rotation: -24, duration: 0.2, transformOrigin: '0% 50%' }, LANDING_START + 5.3);
    master.to('#char-rig', { y: -14, duration: 0.22, ease: 'power2.out' }, LANDING_START + 5.35);
    master.to('#char-rig', { y: 0, duration: 0.24, ease: 'bounce.out' }, LANDING_START + 5.57);
    master.to('#char-arm-l', { rotation: -12, duration: 0.2, transformOrigin: '100% 50%' }, LANDING_START + 5.65);
    master.to('#char-arm-r', { rotation: 14, duration: 0.2, transformOrigin: '0% 50%' }, LANDING_START + 5.65);
    master.to('#char-arm-l', { rotation: 22, duration: 0.2, transformOrigin: '100% 50%' }, LANDING_START + 5.95);
    master.to('#char-arm-r', { rotation: -22, duration: 0.2, transformOrigin: '0% 50%' }, LANDING_START + 5.95);

    // Lock master timeline to exact TOTAL_DURATION (38.5s)
    master.to({}, { duration: 0.001 }, TOTAL_DURATION - 0.001);
  }, svgRoot);

  return {
    timeline: master,
    revert: () => ctx.revert(),
  };
}
