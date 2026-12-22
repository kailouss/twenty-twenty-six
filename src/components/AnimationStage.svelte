<script lang="ts">
  import { onMount } from 'svelte';
  import type gsap from 'gsap';
  import SpaceEnvironment from './svg/SpaceEnvironment.svelte';
  import RocketShip from './svg/RocketShip.svelte';
  import BeanCharacter from './svg/BeanCharacter.svelte';
  import SnowOverlay from './svg/SnowOverlay.svelte';
  import { createRocketTimeline } from '../lib/createRocketTimeline';

  interface Props {
    hasStarted: boolean;
    hasFinished: boolean;
    onStart: () => void;
    onReplay: () => void;
    onTimelineReady?: (tl: gsap.core.Timeline) => void;
    onTimeUpdate?: (time: number, progress: number) => void;
    onComplete?: () => void;
  }

  let {
    hasStarted,
    hasFinished,
    onStart,
    onReplay,
    onTimelineReady,
    onTimeUpdate,
    onComplete,
  }: Props = $props();

  let svgEl: SVGSVGElement | undefined = $state();

  onMount(() => {
    if (!svgEl) return;
    const { timeline, revert } = createRocketTimeline(
      svgEl,
      (time, progress) => {
        onTimeUpdate?.(time, progress);
      },
      () => {
        onComplete?.();
      }
    );
    onTimelineReady?.(timeline);

    return () => {
      revert();
    };
  });
</script>

<div class="stage-frame">
  <svg
    bind:this={svgEl}
    class="stage-svg"
    viewBox="0 0 1280 720"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    aria-label="Christmas Edition 24-second animation of a bean astronaut boarding a rocket on a sunny day, flying through space, and landing at the snowy North Pole under a full moon"
  >
    <SpaceEnvironment />
    <RocketShip />
    <BeanCharacter />
    <SnowOverlay />
  </svg>

  {#if !hasStarted}
    <div class="stage-overlay">
      <button class="start-cta" onclick={onStart} aria-label="Start rocket launch animation">
        <span class="start-icon" aria-hidden="true">▶</span>
        <span>Start Launch</span>
      </button>
    </div>
  {:else if hasFinished}
    <div class="stage-overlay bottom-right">
      <button class="replay-cta" onclick={onReplay} aria-label="Replay rocket animation">
        ↺ Replay Journey
      </button>
    </div>
  {/if}
</div>

<style>
  .stage-frame {
    position: relative;
    width: 100%;
    max-width: min(1280px, calc((100vh - 190px) * 16 / 9));
    aspect-ratio: 16 / 9;
    border-radius: 20px;
    overflow: hidden;
    box-shadow:
      0 24px 60px rgba(20, 24, 52, 0.22),
      0 4px 16px rgba(20, 24, 52, 0.1);
    background: #bfe7fa;
  }

  .stage-svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  .stage-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(15, 27, 61, 0.16);
    backdrop-filter: blur(2px);
    z-index: 10;
  }

  .stage-overlay.bottom-right {
    inset: auto 20px 20px auto;
    background: transparent;
    backdrop-filter: none;
  }

  .start-cta {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    border: 3px solid #ffffff;
    background: #d9383a;
    color: #ffffff;
    font-size: 1.25rem;
    font-weight: 800;
    letter-spacing: 0.01em;
    padding: 16px 34px;
    border-radius: 999px;
    cursor: pointer;
    box-shadow:
      0 14px 32px rgba(217, 56, 58, 0.42),
      0 4px 12px rgba(15, 27, 61, 0.2);
    transition: transform 0.16s ease, background 0.16s ease, box-shadow 0.16s ease;
  }

  .start-cta:hover {
    background: #bf2b2d;
    transform: translateY(-2px) scale(1.03);
    box-shadow:
      0 18px 38px rgba(217, 56, 58, 0.5),
      0 6px 16px rgba(15, 27, 61, 0.24);
  }

  .start-cta:active {
    transform: scale(0.98);
  }

  .start-icon {
    font-size: 1.05rem;
    line-height: 1;
  }

  .replay-cta {
    border: 2px solid rgba(255, 255, 255, 0.78);
    background: rgba(15, 27, 61, 0.82);
    color: #ffffff;
    font-size: 0.95rem;
    font-weight: 700;
    padding: 10px 20px;
    border-radius: 999px;
    cursor: pointer;
    backdrop-filter: blur(8px);
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.28);
    transition: transform 0.14s ease, background 0.16s ease;
  }

  .replay-cta:hover {
    background: #d9383a;
    border-color: #ffffff;
    transform: translateY(-1px);
  }
</style>
