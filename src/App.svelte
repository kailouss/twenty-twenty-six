<script lang="ts">
  import type gsap from 'gsap';
  import AnimationStage from './components/AnimationStage.svelte';
  import PlaybackControls from './components/PlaybackControls.svelte';

  let timeline: gsap.core.Timeline | undefined = $state();
  let currentTime = $state(0);
  let hasStarted = $state(false);
  let hasFinished = $state(false);
  let isPlaying = $state(false);
  let speed = $state(1);
  let cleanMode = $state(false);

  function handleTimelineReady(tl: gsap.core.Timeline) {
    timeline = tl;
    (window as unknown as { __rocketTimeline?: gsap.core.Timeline }).__rocketTimeline = tl;
  }

  function handleTimeUpdate(time: number) {
    currentTime = time;
  }

  function handleComplete() {
    isPlaying = false;
    hasFinished = true;
  }

  function handleStart() {
    if (!timeline) return;
    hasStarted = true;
    hasFinished = false;
    isPlaying = true;
    timeline.play(0);
  }

  function handleTogglePlay() {
    if (!timeline) return;
    if (!hasStarted || hasFinished) {
      handleStart();
      return;
    }
    if (isPlaying) {
      timeline.pause();
      isPlaying = false;
    } else {
      timeline.play();
      isPlaying = true;
    }
  }

  function handleRestart() {
    if (!timeline) return;
    hasStarted = true;
    hasFinished = false;
    isPlaying = true;
    timeline.restart();
  }

  function handleSeek(time: number) {
    if (!timeline) return;
    hasStarted = true;
    hasFinished = time >= 24;
    timeline.time(time);
    currentTime = time;
  }

  function handleSpeedChange(nextSpeed: number) {
    if (!timeline) return;
    speed = nextSpeed;
    timeline.timeScale(nextSpeed);
  }

  function handleToggleCleanMode() {
    cleanMode = !cleanMode;
  }
</script>

<main class={['page', { clean: cleanMode }]}>
  {#if !cleanMode}
    <header class="header">
      <h1>Space Bean — Christmas Edition</h1>
      <p>Sunny liftoff to snowy North Pole landing · 24s SVG animation (Svelte 5 &amp; GSAP)</p>
    </header>
  {/if}

  <AnimationStage
    {hasStarted}
    {hasFinished}
    onStart={handleStart}
    onReplay={handleRestart}
    onTimelineReady={handleTimelineReady}
    onTimeUpdate={handleTimeUpdate}
    onComplete={handleComplete}
  />

  <PlaybackControls
    {currentTime}
    {isPlaying}
    {speed}
    {cleanMode}
    onTogglePlay={handleTogglePlay}
    onRestart={handleRestart}
    onSeek={handleSeek}
    onSpeedChange={handleSpeedChange}
    onToggleCleanMode={handleToggleCleanMode}
  />
</main>

<style>
  .page {
    min-height: 100vh;
    width: 100%;
    padding: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
  }

  .page.clean {
    padding: 12px;
  }

  .header {
    width: 100%;
    max-width: 1280px;
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
  }

  .header h1 {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: #141834;
  }

  .header p {
    margin: 0;
    font-size: 0.88rem;
    color: #5b677d;
    font-weight: 500;
  }
</style>
