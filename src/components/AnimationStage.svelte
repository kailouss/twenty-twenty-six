<script lang="ts">
  import { onMount } from 'svelte';
  import type gsap from 'gsap';
  import SpaceEnvironment from './svg/SpaceEnvironment.svelte';
  import RocketShip from './svg/RocketShip.svelte';
  import BeanCharacter from './svg/BeanCharacter.svelte';
  import { createRocketTimeline } from '../lib/createRocketTimeline';

  interface Props {
    onTimelineReady?: (tl: gsap.core.Timeline) => void;
    onTimeUpdate?: (time: number, progress: number) => void;
  }

  let { onTimelineReady, onTimeUpdate }: Props = $props();
  let svgEl: SVGSVGElement | undefined = $state();

  onMount(() => {
    if (!svgEl) return;
    const { timeline, revert } = createRocketTimeline(svgEl, (time, progress) => {
      onTimeUpdate?.(time, progress);
    });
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
    aria-label="24-second infinite horizontal animation of a flat-vector character boarding a rocket ship and flying through space"
  >
    <SpaceEnvironment />
    <RocketShip />
    <BeanCharacter />
  </svg>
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
    background: #e6eef2;
  }

  .stage-svg {
    display: block;
    width: 100%;
    height: 100%;
  }
</style>
