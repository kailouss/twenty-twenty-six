<script lang="ts">
  import type gsap from 'gsap';
  import AnimationStage from './components/AnimationStage.svelte';
  import HouseInterior from './components/HouseInterior.svelte';

  let timeline: gsap.core.Timeline | undefined = $state();
  let hasStarted = $state(false);
  let hasFinished = $state(false);
  let isInsideHouse = $state(false);

  function handleTimelineReady(tl: gsap.core.Timeline) {
    timeline = tl;
    (window as unknown as { __rocketTimeline?: gsap.core.Timeline }).__rocketTimeline = tl;

    const params = new URLSearchParams(window.location.search);
    if (params.get('preview') === 'landed') {
      hasStarted = true;
      hasFinished = true;
      tl.progress(1).pause();
    }
  }

  function handleStart() {
    if (!timeline) return;
    hasStarted = true;
    hasFinished = false;
    timeline.play(0);
  }

  function handleReplay() {
    if (!timeline) return;
    isInsideHouse = false;
    hasStarted = true;
    hasFinished = false;
    timeline.restart();
  }

  function handleComplete() {
    hasFinished = true;
  }

  function handleEnterHouse() {
    isInsideHouse = true;
  }

  function handleBackOutside() {
    isInsideHouse = false;
  }
</script>

<main class="viewport">
  <!-- Keep AnimationStage mounted so returning outside restores the landed North Pole scene cleanly -->
  <div class={['scene-layer', { hidden: isInsideHouse }]}>
    <AnimationStage
      {hasStarted}
      {hasFinished}
      onStart={handleStart}
      onReplay={handleReplay}
      onEnterHouse={handleEnterHouse}
      onTimelineReady={handleTimelineReady}
      onComplete={handleComplete}
    />
  </div>

  {#if isInsideHouse}
    <div class="scene-layer interior-enter">
      <HouseInterior onBackOutside={handleBackOutside} />
    </div>
  {/if}
</main>

<style>
  .viewport {
    position: relative;
    width: 100vw;
    height: 100vh;
    margin: 0;
    padding: 0;
    overflow: hidden;
  }

  .scene-layer {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .scene-layer.hidden {
    visibility: hidden;
    pointer-events: none;
  }

  .interior-enter {
    animation: enterDoor 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @keyframes enterDoor {
    from {
      opacity: 0;
      transform: scale(1.06);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
</style>
