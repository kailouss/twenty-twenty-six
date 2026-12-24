<script lang="ts">
  import { onMount } from 'svelte';
  import type gsap from 'gsap';
  import SpaceEnvironment from './svg/SpaceEnvironment.svelte';
  import ChristmasSleigh from './svg/ChristmasSleigh.svelte';
  import BeanCharacter from './svg/BeanCharacter.svelte';
  import WrappedShowcase from './svg/WrappedShowcase.svelte';
  import SnowOverlay from './svg/SnowOverlay.svelte';
  import { createRocketTimeline } from '../lib/createRocketTimeline';
  import { DEFAULT_CHARACTER, type CharacterConfig } from '../lib/characterConfig';

  interface Props {
    character?: CharacterConfig;
    hasCreatedCharacter: boolean;
    hasStarted: boolean;
    hasFinished: boolean;
    onStart: () => void;
    onEditCharacter: () => void;
    onReplay: () => void;
    onEnterHouse: () => void;
    onTimelineReady?: (tl: gsap.core.Timeline) => void;
    onComplete?: () => void;
  }

  let {
    character = DEFAULT_CHARACTER,
    hasCreatedCharacter,
    hasStarted,
    hasFinished,
    onStart,
    onEditCharacter,
    onReplay,
    onEnterHouse,
    onTimelineReady,
    onComplete,
  }: Props = $props();

  let svgEl: SVGSVGElement | undefined = $state();

  onMount(() => {
    if (!svgEl) return;
    const { timeline, revert } = createRocketTimeline(
      svgEl,
      undefined,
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

<div class="stage-fullscreen">
  <svg
    bind:this={svgEl}
    class="stage-svg"
    viewBox="0 0 1280 720"
    preserveAspectRatio="xMidYMid meet"
    role="img"
    aria-label="Christmas animation of a bean astronaut boarding a reindeer sleigh on a sunny day, flying through space, and landing at a snowy 2-storey gingerbread house where Santa waves hello"
  >
    <SpaceEnvironment canEnterHouse={hasFinished} playerName={character.name} {onEnterHouse} />
    <ChristmasSleigh {character} />
    <BeanCharacter {character} />
    <WrappedShowcase {character} />
    <SnowOverlay />
  </svg>

  {#if hasCreatedCharacter && !hasStarted}
    <div class="stage-overlay">
      <div class="start-stack">
        <button class="start-cta" onclick={onStart} aria-label="Start animation">
          <span class="start-icon" aria-hidden="true">▶</span>
          <span>Start</span>
        </button>
        <button class="edit-char-link" onclick={onEditCharacter}>
          ✎ Edit Character
        </button>
      </div>
    </div>
  {:else if hasFinished}
    <div class="stage-overlay bottom-right">
      <button class="replay-cta" onclick={onReplay} aria-label="Replay animation">
        ↺ Replay
      </button>
    </div>
  {/if}
</div>

<style>
  .stage-fullscreen {
    position: relative;
    width: 100vw;
    height: 100vh;
    height: 100dvh;
    overflow: hidden;
    background: #0b1026;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .stage-svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  @media (min-aspect-ratio: 16/9) {
    .stage-svg {
      object-fit: cover;
    }
  }

  .stage-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(15, 27, 61, 0.14);
    backdrop-filter: blur(2px);
    z-index: 10;
  }

  .stage-overlay.bottom-right {
    inset: auto 24px 24px auto;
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
    font-size: 1.3rem;
    font-weight: 800;
    letter-spacing: 0.02em;
    padding: 16px 40px;
    border-radius: 999px;
    cursor: pointer;
    box-shadow:
      0 14px 32px rgba(217, 56, 58, 0.42),
      0 4px 12px rgba(15, 27, 61, 0.2);
    transition: transform 0.16s ease, background 0.16s ease, box-shadow 0.16s ease;
  }

  .start-cta:hover {
    background: #bf2b2d;
    transform: translateY(-2px) scale(1.04);
    box-shadow:
      0 18px 38px rgba(217, 56, 58, 0.5),
      0 6px 16px rgba(15, 27, 61, 0.24);
  }

  .start-cta:active {
    transform: scale(0.98);
  }

  .start-icon {
    font-size: 1.1rem;
    line-height: 1;
  }

  .start-stack {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .edit-char-link {
    border: 1.5px solid rgba(255, 255, 255, 0.72);
    background: rgba(20, 24, 52, 0.72);
    color: #ffffff;
    font-size: 0.85rem;
    font-weight: 700;
    padding: 7px 16px;
    border-radius: 999px;
    cursor: pointer;
    backdrop-filter: blur(6px);
  }

  .edit-char-link:hover {
    background: rgba(20, 24, 52, 0.92);
  }

  .replay-cta {
    border: 2px solid rgba(255, 255, 255, 0.8);
    background: rgba(15, 27, 61, 0.8);
    color: #ffffff;
    font-size: 0.95rem;
    font-weight: 700;
    padding: 10px 22px;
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
