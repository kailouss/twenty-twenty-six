<script lang="ts">
  import type gsap from 'gsap';
  import AnimationStage from './components/AnimationStage.svelte';

  let timeline: gsap.core.Timeline | undefined = $state();
  let hasStarted = $state(false);
  let hasFinished = $state(false);

  function handleTimelineReady(tl: gsap.core.Timeline) {
    timeline = tl;
    (window as unknown as { __rocketTimeline?: gsap.core.Timeline }).__rocketTimeline = tl;
  }

  function handleStart() {
    if (!timeline) return;
    hasStarted = true;
    hasFinished = false;
    timeline.play(0);
  }

  function handleReplay() {
    if (!timeline) return;
    hasStarted = true;
    hasFinished = false;
    timeline.restart();
  }

  function handleComplete() {
    hasFinished = true;
  }
</script>

<main class="viewport">
  <AnimationStage
    {hasStarted}
    {hasFinished}
    onStart={handleStart}
    onReplay={handleReplay}
    onTimelineReady={handleTimelineReady}
    onComplete={handleComplete}
  />
</main>

<style>
  .viewport {
    width: 100vw;
    height: 100vh;
    margin: 0;
    padding: 0;
    overflow: hidden;
  }
</style>
