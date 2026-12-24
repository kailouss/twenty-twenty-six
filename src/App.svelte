<script lang="ts">
  import { onDestroy } from 'svelte';
  import type gsap from 'gsap';
  import AnimationStage from './components/AnimationStage.svelte';
  import HouseInterior from './components/HouseInterior.svelte';
  import CharacterCreatorModal from './components/CharacterCreatorModal.svelte';
  import RotatePhoneOverlay from './components/RotatePhoneOverlay.svelte';
  import { christmasMusic } from './lib/christmasMusic';
  import { DEFAULT_CHARACTER, type CharacterConfig } from './lib/characterConfig';

  let timeline: gsap.core.Timeline | undefined = $state();
  let character = $state<CharacterConfig>({ ...DEFAULT_CHARACTER });
  let hasCreatedCharacter = $state(false);
  let hasStarted = $state(false);
  let hasFinished = $state(false);
  let isInsideHouse = $state(false);
  let isMuted = $state(false);

  function handleTimelineReady(tl: gsap.core.Timeline) {
    timeline = tl;
    (window as unknown as { __rocketTimeline?: gsap.core.Timeline }).__rocketTimeline = tl;

    const params = new URLSearchParams(window.location.search);
    const previewName = params.get('name');
    if (previewName) {
      character = { ...character, name: previewName };
    }
    if (params.get('preview') === 'landed') {
      hasCreatedCharacter = true;
      hasStarted = true;
      hasFinished = true;
      tl.progress(1).pause();
    }
  }

  function handleCharacterConfirmed(config: CharacterConfig) {
    character = config;
    hasCreatedCharacter = true;
  }

  function handleStart() {
    if (!timeline) return;
    hasStarted = true;
    hasFinished = false;
    timeline.play(0);
    if (!isMuted) {
      try {
        christmasMusic.start();
      } catch (err) {
        console.error('Music start error:', err);
      }
    }
  }

  function handleReplay() {
    if (!timeline) return;
    isInsideHouse = false;
    hasStarted = true;
    hasFinished = false;
    if (!isMuted) {
      christmasMusic.start();
    }
    timeline.restart();
  }

  function handleComplete() {
    hasFinished = true;
  }

  function handleEnterHouse() {
    isInsideHouse = true;
    if (!isMuted) {
      christmasMusic.startHouseLoop();
    }
  }

  function handleBackOutside() {
    isInsideHouse = false;
    if (!isMuted) {
      christmasMusic.start();
    }
  }

  function handleToggleMusic() {
    isMuted = christmasMusic.toggleMute();
  }

  onDestroy(() => {
    christmasMusic.stop();
  });
</script>

<main class="viewport">
  <!-- Christmas-themed Rotate Phone prompt when viewed on portrait mobile -->
  <RotatePhoneOverlay />

  <!-- Floating Instrumental Jingle Bells Music Toggle -->
  <button
    class="music-btn"
    onclick={handleToggleMusic}
    aria-label={isMuted ? 'Unmute Christmas music' : 'Mute Christmas music'}
    title={isMuted ? 'Unmute Jingle Bells music' : 'Mute Jingle Bells music'}
  >
    {isMuted ? '🔇' : '🔊'}
  </button>

  <!-- Create Your Character modal shown before "Start" -->
  {#if !hasCreatedCharacter && !hasStarted}
    <CharacterCreatorModal
      initialConfig={character}
      onConfirm={handleCharacterConfirmed}
    />
  {/if}

  <!-- Keep AnimationStage mounted so returning outside restores the landed North Pole scene cleanly -->
  <div class={['scene-layer', { hidden: isInsideHouse }]}>
    <AnimationStage
      {character}
      {hasCreatedCharacter}
      {hasStarted}
      {hasFinished}
      onStart={handleStart}
      onEditCharacter={() => (hasCreatedCharacter = false)}
      onReplay={handleReplay}
      onEnterHouse={handleEnterHouse}
      onTimelineReady={handleTimelineReady}
      onComplete={handleComplete}
    />
  </div>

  {#if isInsideHouse}
    <div class="scene-layer interior-enter">
      <HouseInterior {character} onBackOutside={handleBackOutside} />
    </div>
  {/if}
</main>

<style>
  .viewport {
    position: relative;
    width: 100vw;
    height: 100vh;
    height: 100dvh;
    margin: 0;
    padding: 0;
    overflow: hidden;
    background: #0b1026;
  }

  .music-btn {
    position: fixed;
    bottom: 16px;
    left: 16px;
    z-index: 60;
    width: 40px;
    height: 40px;
    border-radius: 999px;
    border: 2px solid rgba(255, 255, 255, 0.78);
    background: rgba(20, 24, 52, 0.82);
    color: #ffffff;
    font-size: 1.05rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    backdrop-filter: blur(8px);
    transition: transform 0.14s ease, background 0.16s ease;
  }

  .music-btn:hover {
    background: #d9383a;
    transform: scale(1.06);
  }

  @media (max-width: 860px) {
    .music-btn {
      top: 10px;
      bottom: auto;
      left: 50%;
      transform: translateX(-50%);
      width: 34px;
      height: 34px;
      font-size: 0.9rem;
    }

    .music-btn:hover {
      transform: translateX(-50%) scale(1.06);
    }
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
