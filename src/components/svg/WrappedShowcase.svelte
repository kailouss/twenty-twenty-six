<script lang="ts">
  import { WRAPPED_MONTHS, WRAPPED_SLIDES } from '../../lib/wrappedMonths';
  import { MONTHLY_SONGS } from '../../lib/monthlyJingles';
  import { DEFAULT_CHARACTER, darkenHex, type CharacterConfig } from '../../lib/characterConfig';

  interface Props {
    character?: CharacterConfig;
  }

  let { character = DEFAULT_CHARACTER }: Props = $props();
  let darkColor = $derived(darkenHex(character.color, 0.22));

  // Ambient continuous speed lines visible behind the showcase
  const ambientSpeedLines = [
    { x: 100, y: 120, w: 220, opacity: 0.28 },
    { x: 860, y: 105, w: 290, opacity: 0.32 },
    { x: 960, y: 175, w: 230, opacity: 0.25 },
    { x: 820, y: 245, w: 260, opacity: 0.3 },
    { x: 990, y: 315, w: 240, opacity: 0.26 },
    { x: 140, y: 540, w: 320, opacity: 0.32 },
    { x: 380, y: 605, w: 280, opacity: 0.28 },
    { x: 640, y: 565, w: 240, opacity: 0.25 },
    { x: 220, y: 655, w: 340, opacity: 0.3 },
  ];

  // High-velocity speed-lines burst during transitions
  const burstLines = [
    { y: 78, w: 360, x: 960, color: '#FFFFFF', opacity: 0.72 },
    { y: 158, w: 500, x: 780, color: '#8CD6F7', opacity: 0.68 },
    { y: 235, w: 430, x: 900, color: '#FFD166', opacity: 0.62 },
    { y: 318, w: 580, x: 720, color: '#FFFFFF', opacity: 0.78 },
    { y: 405, w: 460, x: 860, color: '#FF4D6D', opacity: 0.58 },
    { y: 492, w: 520, x: 760, color: '#8CD6F7', opacity: 0.68 },
    { y: 575, w: 410, x: 920, color: '#FFD166', opacity: 0.62 },
    { y: 648, w: 480, x: 820, color: '#FFFFFF', opacity: 0.72 },
  ];
</script>

<!-- Directional horizontal & zoom motion blur filters (enabled ONLY during transitions for 60 FPS) -->
<defs>
  <filter id="wrapped-motion-blur" x="-35%" y="-15%" width="170%" height="130%">
    <feGaussianBlur id="wrapped-blur-node" in="SourceGraphic" stdDeviation="0 0" />
  </filter>

  <filter id="bean-zoom-blur" x="-35%" y="-35%" width="170%" height="170%">
    <feGaussianBlur id="bean-blur-node" in="SourceGraphic" stdDeviation="0 0" />
  </filter>

  <clipPath id="wrapped-photo-clip">
    <rect x="-276" y="-176" width="552" height="352" rx="16" />
  </clipPath>

  <radialGradient id="photo-mat-bg" cx="50%" cy="50%" r="65%">
    <stop offset="0%" stop-color="#1E2749" />
    <stop offset="100%" stop-color="#0E1329" />
  </radialGradient>
</defs>

<!-- Wrapped 24-Photo Space Showcase Overlay (12 months × 2 photos × 1s = 24s) -->
<g id="wrapped-showcase" opacity="0" pointer-events="none">
  <!-- Continuous ambient speed lines across space -->
  <g id="wrapped-ambient-speed">
    {#each ambientSpeedLines as line}
      <rect
        class="ambient-speed-line"
        x={line.x}
        y={line.y}
        width={line.w}
        height="4"
        rx="2"
        fill="#FFFFFF"
        opacity={line.opacity}
      />
    {/each}
  </g>

  <!-- High-velocity speed-lines burst during transitions -->
  <g id="wrapped-speed-burst" opacity="0">
    {#each burstLines as line}
      <rect
        class="burst-line"
        x={line.x}
        y={line.y}
        width={line.w}
        height="5"
        rx="2.5"
        fill={line.color}
        opacity={line.opacity}
      />
    {/each}
  </g>

  <!-- 12-month progress pill bar along top center -->
  <g id="wrapped-progress-bar" transform="translate(640, 34)">
    <rect x="-252" y="-11" width="504" height="22" rx="11" fill="#0B1026" opacity="0.65" />
    {#each WRAPPED_MONTHS as _m, i}
      <rect
        id={`wrapped-dot-${i}`}
        x={-236 + i * 40}
        y="-3.5"
        width="32"
        height="7"
        rx="3.5"
        fill="#FFFFFF"
        opacity="0.25"
      />
    {/each}
  </g>

  <!-- Photo Stage: accepts ANY image aspect ratio (portrait, square, landscape) cleanly without cropping! -->
  <g id="wrapped-stage" transform="translate(410, 282)">
    {#each WRAPPED_SLIDES as slide, i (slide.id)}
      <g id={`wrapped-card-${i}`} class="wrapped-card" opacity="0">
        <!-- Soft drop shadow -->
        <rect x="-294" y="-194" width="602" height="430" rx="26" fill="#080B1A" opacity="0.48" />
        <!-- Crisp Polaroid / Wrapped card frame -->
        <rect x="-300" y="-200" width="600" height="422" rx="24" fill="#FFFFFF" />
        <!-- Top accent bar -->
        <rect x="-300" y="-200" width="600" height="13" rx="6" fill={slide.accent} />

        <!-- Flexible aspect-ratio photo viewport (dark gallery mat + full uncropped photo!) -->
        <g clip-path="url(#wrapped-photo-clip)">
          <rect x="-276" y="-176" width="552" height="352" fill="url(#photo-mat-bg)" />
          <!-- Subtle ambient colored glow behind photo -->
          <circle cx="0" cy="0" r="220" fill={slide.accent} opacity="0.14" />
          <image
            href={slide.image}
            x="-270"
            y="-170"
            width="540"
            height="340"
            preserveAspectRatio="xMidYMid meet"
          />
        </g>

        <!-- Month + Photo # + Song Title + Year Wrapped footer caption -->
        <rect x="-276" y="184" width="166" height="26" rx="13" fill={slide.accent} />
        <text
          x="-193"
          y="202"
          text-anchor="middle"
          fill="#FFFFFF"
          font-size="13"
          font-weight="800"
          letter-spacing="1.1"
        >
          {slide.month} · {slide.photoNum}/2
        </text>
        <text
          x="-98"
          y="202"
          text-anchor="start"
          fill="#1E2538"
          font-size="12.5"
          font-weight="700"
          opacity="0.82"
        >
          ♪ {MONTHLY_SONGS[slide.monthIndex].title} — {MONTHLY_SONGS[slide.monthIndex].artist}
        </text>
        <text
          x="276"
          y="202"
          text-anchor="end"
          fill="#141834"
          font-size="13"
          font-weight="800"
          opacity="0.65"
        >
          {String(i + 1).padStart(2, '0')}/24
        </text>
      </g>
    {/each}
  </g>

  <!-- BIG ZOOMED-IN ASTRONAUT BEAN HEAD rising cleanly from bottom edge -->
  <g id="wrapped-bean-cam" transform="translate(1040, 645)" opacity="0">
    <g id="wrapped-bean-head">
      <g id="wrapped-bean-body">
        <path
          d="M 0 -180 C 86 -180, 118 -96, 118 40 L 118 140 L -118 140 L -118 40 C -118 -96, -86 -180, 0 -180 Z"
          fill={character.color}
        />
        <path
          d="M -98 -68 C -114 -10, -118 48, -118 140 L -64 140 C -74 52, -78 -14, -70 -76 C -76 -108, -68 -136, -54 -158 C -78 -138, -90 -106, -98 -68 Z"
          fill={darkColor}
          opacity="0.45"
        />
        <rect x="-114" y="18" width="228" height="22" rx="11" fill="#F7F5EE" />
        <rect x="-106" y="28" width="212" height="9" rx="4.5" fill="#D9383A" />
        <rect x="26" y="54" width="38" height="24" rx="6" fill="#F7F5EE" opacity="0.9" />
        <circle cx="45" cy="66" r="5" fill="#F7C143" />
      </g>

      <!-- ==================== ALL-POSITIVE EXPRESSIVE FACE REACTIONS ==================== -->
      <g id="wrapped-faces" transform="translate(-32, -88)">
        <!-- 1. BIG SMILE -->
        <g id="face-big-smile" class="face-reaction" opacity="1">
          <ellipse cx="-32" cy="-22" rx="11" ry="17" fill="#1A1A1A" />
          <ellipse cx="32" cy="-22" rx="11" ry="17" fill="#1A1A1A" />
          <circle cx="-28" cy="-28" r="3.5" fill="#FFFFFF" />
          <circle cx="36" cy="-28" r="3.5" fill="#FFFFFF" />
          <ellipse cx="-54" cy="2" rx="13" ry="7" fill="#FF8FAB" opacity="0.55" />
          <ellipse cx="54" cy="2" rx="13" ry="7" fill="#FF8FAB" opacity="0.55" />
          <path d="M -42 6 L 42 6 C 38 48, -38 48, -42 6 Z" fill="#1A1A1A" />
          <path d="M -16 30 Q 0 18 16 30 Q 0 42 -16 30 Z" fill="#E86B94" />
        </g>

        <!-- 2. HEART EYES -->
        <g id="face-heart-eyes" class="face-reaction" opacity="0">
          <path
            d="M -32 -6 C -54 -22, -56 -44, -42 -48 C -35 -50, -32 -42, -32 -38 C -32 -42, -29 -50, -22 -48 C -8 -44, -10 -22, -32 -6 Z"
            fill="#FF3366"
          />
          <path
            d="M 32 -6 C 10 -22, 8 -44, 22 -48 C 29 -50, 32 -42, 32 -38 C 32 -42, 35 -50, 42 -48 C 56 -44, 54 -22, 32 -6 Z"
            fill="#FF3366"
          />
          <ellipse cx="-56" cy="4" rx="14" ry="8" fill="#FF8FAB" opacity="0.65" />
          <ellipse cx="56" cy="4" rx="14" ry="8" fill="#FF8FAB" opacity="0.65" />
          <path d="M -36 10 L 36 10 C 32 42, -32 42, -36 10 Z" fill="#1A1A1A" />
          <path d="M -14 29 Q 0 20 14 29 Q 0 38 -14 29 Z" fill="#E86B94" />
        </g>

        <!-- 3. CHEEKY WINK -->
        <g id="face-wink" class="face-reaction" opacity="0">
          <ellipse cx="-32" cy="-22" rx="11" ry="17" fill="#1A1A1A" />
          <circle cx="-28" cy="-28" r="3.5" fill="#FFFFFF" />
          <path d="M 16 -20 Q 32 -38 48 -20" fill="none" stroke="#1A1A1A" stroke-width="8" stroke-linecap="round" />
          <path d="M -34 12 Q 4 42 42 4" fill="none" stroke="#1A1A1A" stroke-width="8" stroke-linecap="round" />
          <ellipse cx="50" cy="4" rx="12" ry="7" fill="#FF8FAB" opacity="0.55" />
        </g>

        <!-- 4. STAR EYES -->
        <g id="face-star-eyes" class="face-reaction" opacity="0">
          <path
            d="M -32 -48 L -25 -32 L -8 -30 L -21 -19 L -17 -2 L -32 -11 L -47 -2 L -43 -19 L -56 -30 L -39 -32 Z"
            fill="#FFD166"
          />
          <path
            d="M 32 -48 L 39 -32 L 56 -30 L 43 -19 L 47 -2 L 32 -11 L 17 -2 L 21 -19 L 8 -30 L 25 -32 Z"
            fill="#FFD166"
          />
          <path d="M -40 10 L 40 10 C 36 46, -36 46, -40 10 Z" fill="#1A1A1A" />
          <path d="M -15 32 Q 0 21 15 32 Q 0 42 -15 32 Z" fill="#E86B94" />
        </g>

        <!-- 5. COOL SUNGLASSES -->
        <g id="face-cool" class="face-reaction" opacity="0">
          <rect x="-66" y="-38" width="56" height="32" rx="10" fill="#1A1A1A" />
          <rect x="10" y="-38" width="56" height="32" rx="10" fill="#1A1A1A" />
          <rect x="-12" y="-30" width="24" height="8" rx="3" fill="#1A1A1A" />
          <path d="M -54 -32 L -42 -12 M -40 -32 L -28 -12" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.45" />
          <path d="M 22 -32 L 34 -12 M 36 -32 L 48 -12" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.45" />
          <path d="M -26 18 Q 8 34 38 10" fill="none" stroke="#1A1A1A" stroke-width="8" stroke-linecap="round" />
        </g>

        <!-- 6. CHEERFUL WHISTLE -->
        <g id="face-whistle" class="face-reaction" opacity="0">
          <ellipse cx="-32" cy="-24" rx="10" ry="15" fill="#1A1A1A" />
          <ellipse cx="32" cy="-24" rx="10" ry="15" fill="#1A1A1A" />
          <circle cx="-29" cy="-29" r="3" fill="#FFFFFF" />
          <circle cx="35" cy="-29" r="3" fill="#FFFFFF" />
          <circle cx="4" cy="18" r="11" fill="#1A1A1A" />
          <circle cx="4" cy="18" r="5" fill="#E86B94" />
          <text x="48" y="6" fill="#FFD166" font-size="30" font-weight="900">♪</text>
          <text x="72" y="-22" fill="#FF8FAB" font-size="26" font-weight="900">♫</text>
        </g>

        <!-- 7. JOYFUL LAUGH -->
        <g id="face-laugh" class="face-reaction" opacity="0">
          <path d="M -50 -16 Q -32 -40 -14 -16" fill="none" stroke="#1A1A1A" stroke-width="8" stroke-linecap="round" />
          <path d="M 14 -16 Q 32 -40 50 -16" fill="none" stroke="#1A1A1A" stroke-width="8" stroke-linecap="round" />
          <circle cx="-62" cy="-10" r="6" fill="#8CD6F7" />
          <circle cx="62" cy="-10" r="6" fill="#8CD6F7" />
          <path d="M -46 4 L 46 4 C 42 52, -42 52, -46 4 Z" fill="#1A1A1A" />
          <path d="M -20 32 Q 0 18 20 32 Q 0 46 -20 32 Z" fill="#E86B94" />
        </g>

        <!-- 8. COZY BLUSH HAPPY -->
        <g id="face-blush-happy" class="face-reaction" opacity="0">
          <path d="M -48 -18 Q -32 -36 -16 -18" fill="none" stroke="#1A1A1A" stroke-width="7.5" stroke-linecap="round" />
          <path d="M 16 -18 Q 32 -36 48 -18" fill="none" stroke="#1A1A1A" stroke-width="7.5" stroke-linecap="round" />
          <ellipse cx="-54" cy="2" rx="16" ry="9" fill="#FF8FAB" opacity="0.72" />
          <ellipse cx="54" cy="2" rx="16" ry="9" fill="#FF8FAB" opacity="0.72" />
          <path d="M -28 12 Q 0 36 28 12" fill="none" stroke="#1A1A1A" stroke-width="7.5" stroke-linecap="round" />
        </g>

        <!-- 9. FESTIVE STAR CELEBRATION -->
        <g id="face-festive-star" class="face-reaction" opacity="0">
          <path
            d="M -32 -48 L -25 -32 L -8 -30 L -21 -19 L -17 -2 L -32 -11 L -47 -2 L -43 -19 L -56 -30 L -39 -32 Z"
            fill="#FFD166"
          />
          <path
            d="M 32 -48 L 39 -32 L 56 -30 L 43 -19 L 47 -2 L 32 -11 L 17 -2 L 21 -19 L 8 -30 L 25 -32 Z"
            fill="#FFD166"
          />
          <ellipse cx="-56" cy="4" rx="14" ry="8" fill="#FF8FAB" opacity="0.65" />
          <ellipse cx="56" cy="4" rx="14" ry="8" fill="#FF8FAB" opacity="0.65" />
          <path d="M -44 8 L 44 8 C 40 50, -40 50, -44 8 Z" fill="#1A1A1A" />
          <path d="M -18 32 Q 0 19 18 32 Q 0 44 -18 32 Z" fill="#E86B94" />
        </g>
      </g>

      <!-- Large clear glass astronaut bubble helmet framing the zoomed-in head -->
      <circle cx="0" cy="-76" r="144" fill="#B8ECFF" opacity="0.16" />
      <circle cx="0" cy="-76" r="144" fill="none" stroke="#FFFFFF" stroke-width="6" opacity="0.78" />
      <path
        d="M -90 -132 A 104 104 0 0 1 -22 -178"
        fill="none"
        stroke="#FFFFFF"
        stroke-width="10"
        stroke-linecap="round"
        opacity="0.82"
      />
      <circle cx="-104" cy="-98" r="6" fill="#FFFFFF" opacity="0.82" />
    </g>
  </g>
</g>
