<script lang="ts">
  import { onMount } from 'svelte';

  let isPortraitMobile = $state(false);
  let dismissed = $state(false);

  onMount(() => {
    const mq = window.matchMedia('(orientation: portrait) and (max-width: 900px)');
    const update = () => {
      isPortraitMobile = mq.matches;
      if (!mq.matches) {
        dismissed = false;
      }
    };
    update();
    mq.addEventListener('change', update);
    window.addEventListener('resize', update);
    return () => {
      mq.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  });

  const flakes = Array.from({ length: 24 }, (_, i) => ({
    left: (i * 41 + 7) % 100,
    delay: (i * 0.45) % 4,
    dur: 4.5 + (i % 4) * 1.1,
    size: 4 + (i % 3) * 2.5,
  }));
</script>

{#if isPortraitMobile && !dismissed}
  <div class="rotate-overlay" role="dialog" aria-modal="true" aria-label="Rotate your phone for the best experience">
    <!-- Festive falling snow -->
    <div class="snow-bg" aria-hidden="true">
      {#each flakes as f}
        <span
          class="flake"
          style={`left:${f.left}%; width:${f.size}px; height:${f.size}px; animation-duration:${f.dur}s; animation-delay:${f.delay}s;`}
        ></span>
      {/each}
    </div>

    <div class="rotate-card">
      <!-- Animated Christmas-themed Phone Rotating Portrait -> Landscape -->
      <div class="phone-stage">
        <svg viewBox="0 0 220 180" class="rotate-svg" aria-hidden="true">
          <!-- Twinkling festive stars -->
          <path d="M 32 34 L 35 42 L 43 44 L 35 46 L 32 54 L 29 46 L 21 44 L 29 42 Z" fill="#FFD166" />
          <path d="M 188 46 L 190 52 L 196 54 L 190 56 L 188 62 L 186 56 L 180 54 L 186 52 Z" fill="#FFD166" />
          <circle cx="176" cy="138" r="3.5" fill="#8CD6F7" opacity="0.8" />
          <circle cx="44" cy="136" r="3" fill="#FF4D6D" opacity="0.8" />

          <!-- Curved golden rotation arrow -->
          <path
            class="arrow-pulse"
            d="M 142 36 A 64 64 0 0 1 176 92"
            fill="none"
            stroke="#FFD166"
            stroke-width="4.5"
            stroke-linecap="round"
            stroke-dasharray="8 6"
          />
          <path
            class="arrow-pulse"
            d="M 166 84 L 176 96 L 186 83"
            fill="none"
            stroke="#FFD166"
            stroke-width="4.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />

          <!-- Rotating smartphone wearing a cute Santa hat! -->
          <g class="phone-rig" transform="translate(110, 96)">
            <rect x="-34" y="-56" width="68" height="112" rx="14" fill="#1E2B52" stroke="#FFFFFF" stroke-width="4" />
            <rect x="-26" y="-44" width="52" height="84" rx="6" fill="#0F1B3D" />
            <!-- Mini glowing Christmas tree inside phone screen -->
            <polygon points="0,-24 -16,12 16,12" fill="#1F9D5D" />
            <polygon points="0,-6 -20,24 20,24" fill="#147A47" />
            <rect x="-4" y="24" width="8" height="8" fill="#B56835" />
            <circle cx="0" cy="-26" r="4" fill="#FFD166" />
            <!-- Home pill -->
            <rect x="-10" y="45" width="20" height="4" rx="2" fill="#8CD6F7" opacity="0.7" />
            <!-- Festive Santa hat perched on top-left corner of the phone -->
            <g transform="translate(-22, -56) rotate(-18)">
              <path d="M -16 4 C -10 -18, 8 -20, 22 -6 C 12 -8, 6 -4, 12 4 Z" fill="#D9383A" />
              <rect x="-18" y="0" width="34" height="8" rx="4" fill="#FFFFFF" />
              <circle cx="23" cy="-5" r="5" fill="#FFFFFF" />
            </g>
          </g>
        </svg>
      </div>

      <h2>Rotate Your Phone</h2>
      <p>Turn your device sideways for the best Christmas adventure experience!</p>

      <button class="dismiss-btn" onclick={() => (dismissed = true)}>
        Continue in Portrait
      </button>
    </div>
  </div>
{/if}

<style>
  .rotate-overlay {
    position: fixed;
    inset: 0;
    z-index: 2000;
    background: linear-gradient(180deg, #09112b 0%, #142552 60%, #1f3c6e 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    overflow: hidden;
  }

  .snow-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .flake {
    position: absolute;
    top: -12px;
    border-radius: 999px;
    background: #ffffff;
    opacity: 0.72;
    animation: fall linear infinite;
  }

  @keyframes fall {
    from {
      transform: translateY(-10px);
    }
    to {
      transform: translateY(105vh);
    }
  }

  .rotate-card {
    position: relative;
    z-index: 2;
    max-width: 340px;
    text-align: center;
    color: #ffffff;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  .phone-stage {
    width: 220px;
    height: 180px;
  }

  .rotate-svg {
    width: 100%;
    height: 100%;
  }

  .phone-rig {
    transform-box: fill-box;
    transform-origin: center;
    animation: rotatePhone 2.8s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
  }

  @keyframes rotatePhone {
    0%,
    18% {
      transform: translate(110px, 96px) rotate(0deg);
    }
    45%,
    72% {
      transform: translate(110px, 96px) rotate(90deg);
    }
    92%,
    100% {
      transform: translate(110px, 96px) rotate(0deg);
    }
  }

  .arrow-pulse {
    animation: pulseArrow 1.4s ease-in-out infinite alternate;
  }

  @keyframes pulseArrow {
    from {
      opacity: 0.45;
    }
    to {
      opacity: 1;
    }
  }

  .rotate-card h2 {
    margin: 0;
    font-size: 1.45rem;
    font-weight: 900;
    color: #fff6cc;
    letter-spacing: 0.01em;
  }

  .rotate-card p {
    margin: 0;
    font-size: 0.95rem;
    line-height: 1.45;
    color: #dbeafe;
  }

  .dismiss-btn {
    margin-top: 12px;
    border: 1.5px solid rgba(255, 255, 255, 0.4);
    background: rgba(255, 255, 255, 0.12);
    color: #ffffff;
    font-size: 0.82rem;
    font-weight: 700;
    padding: 8px 18px;
    border-radius: 999px;
    cursor: pointer;
  }

  .dismiss-btn:hover {
    background: rgba(255, 255, 255, 0.24);
  }
</style>
