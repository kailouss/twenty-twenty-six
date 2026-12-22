<script lang="ts">
  import type gsap from 'gsap';
  import AnimationStage from './components/AnimationStage.svelte';
  import PlaybackControls from './components/PlaybackControls.svelte';

  let timeline: gsap.core.Timeline | undefined = $state();
  let currentTime = $state(0);
  let isPlaying = $state(true);
  let speed = $state(1);
  let cleanMode = $state(false);

  function handleTimelineReady(tl: gsap.core.Timeline) {
    timeline = tl;
    // Expose debug hook for automated verification & inspection
    (window as unknown as { __rocketTimeline?: gsap.core.Timeline }).__rocketTimeline = tl;
  }

  function handleTimeUpdate(time: number) {
    currentTime = time;
  }

  function handleTogglePlay() {
    if (!timeline) return;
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
    timeline.restart();
    isPlaying = true;
  }

  function handleSeek(time: number) {
    if (!timeline) return;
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
      <h1>Space Bean — 24s Infinite Rocket Loop</h1>
      <p>Flat-vector SVG animation powered by Svelte 5 &amp; GSAP</p>
    </header>
  {/if}

  <AnimationStage
    onTimelineReady={handleTimelineReady}
    onTimeUpdate={handleTimeUpdate}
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
    padding: 24px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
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
