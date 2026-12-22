<script lang="ts">
  import GingerbreadHouse from './GingerbreadHouse.svelte';

  interface Props {
    canEnterHouse?: boolean;
    onEnterHouse?: () => void;
  }

  let { canEnterHouse = false, onEnterHouse }: Props = $props();

  // Christmas Edition layered flat-vector environment:
  // 1. Sunny departure sky with radiant Sun & grassy meadow
  // 2. Twilight & Deep Space parallax stars, planets, alien cameo, speed streaks
  // 3. Snowy winter night sky with glowing Full Moon
  // 4. North Pole snowy village with 2-storey Gingerbread House (+ waving Santa),
  //    Christmas trees with flickering multicolored lights (no North Pole sign)

  const farStars = [
    { x: 90, y: 80, r: 3 },
    { x: 240, y: 150, r: 2.2 },
    { x: 410, y: 70, r: 3.5 },
    { x: 590, y: 190, r: 2.5 },
    { x: 760, y: 95, r: 3 },
    { x: 940, y: 165, r: 2.2 },
    { x: 1120, y: 85, r: 3.4 },
    { x: 1320, y: 140, r: 2.6 },
    { x: 1510, y: 75, r: 3.2 },
    { x: 1720, y: 175, r: 2.4 },
    { x: 1900, y: 105, r: 3.1 },
    { x: 2110, y: 155, r: 2.5 },
    { x: 160, y: 540, r: 2.6 },
    { x: 370, y: 610, r: 3.1 },
    { x: 640, y: 575, r: 2.3 },
    { x: 870, y: 635, r: 3.4 },
    { x: 1080, y: 550, r: 2.5 },
    { x: 1290, y: 620, r: 3 },
    { x: 1560, y: 560, r: 2.4 },
    { x: 1810, y: 615, r: 3.2 },
    { x: 2040, y: 545, r: 2.6 },
  ];

  const fourPointStars = [
    { x: 310, y: 120, s: 1.0 },
    { x: 840, y: 140, s: 1.25 },
    { x: 1420, y: 115, s: 1.1 },
    { x: 1960, y: 145, s: 1.3 },
    { x: 520, y: 590, s: 0.95 },
    { x: 1180, y: 605, s: 1.15 },
    { x: 1740, y: 575, s: 1.05 },
  ];

  const speedStreaks = [
    { x: 1400, y: 110, w: 120 },
    { x: 1820, y: 230, w: 170 },
    { x: 2240, y: 470, w: 140 },
    { x: 2660, y: 175, w: 190 },
    { x: 3050, y: 560, w: 150 },
    { x: 3420, y: 310, w: 130 },
    { x: 3840, y: 625, w: 180 },
    { x: 4220, y: 145, w: 150 },
  ];

  const sunRays = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

  const heroTreeLights = [
    { x: -12, y: -182, color: '#FF4D6D', group: 1 },
    { x: 14, y: -168, color: '#FFD166', group: 2 },
    { x: -28, y: -135, color: '#4CC9F0', group: 3 },
    { x: 2, y: -126, color: '#06D6A0', group: 1 },
    { x: 30, y: -118, color: '#FF4D6D', group: 2 },
    { x: -44, y: -82, color: '#FFD166', group: 3 },
    { x: -12, y: -74, color: '#F72585', group: 1 },
    { x: 22, y: -68, color: '#4CC9F0', group: 2 },
    { x: 48, y: -62, color: '#06D6A0', group: 3 },
    { x: -58, y: -26, color: '#FF4D6D', group: 2 },
    { x: -24, y: -18, color: '#FFD166', group: 1 },
    { x: 12, y: -16, color: '#06D6A0', group: 3 },
    { x: 46, y: -22, color: '#F72585', group: 1 },
    { x: 64, y: -12, color: '#4CC9F0', group: 2 },
  ];

  const smallTreeLightsLeft = [
    { x: -10, y: -96, color: '#FFD166', group: 2 },
    { x: 14, y: -74, color: '#FF4D6D', group: 1 },
    { x: -22, y: -52, color: '#4CC9F0', group: 3 },
    { x: 8, y: -38, color: '#06D6A0', group: 2 },
    { x: 28, y: -22, color: '#F72585', group: 1 },
    { x: -26, y: -16, color: '#FFD166', group: 3 },
  ];

  const smallTreeLightsRight = [
    { x: 6, y: -104, color: '#4CC9F0', group: 1 },
    { x: -16, y: -80, color: '#FF4D6D', group: 3 },
    { x: 18, y: -62, color: '#FFD166', group: 2 },
    { x: -24, y: -38, color: '#06D6A0', group: 1 },
    { x: 10, y: -28, color: '#F72585', group: 3 },
    { x: 30, y: -18, color: '#FFD166', group: 2 },
  ];

  const winterNightStars = [
    { x: 110, y: 86, r: 2.5 },
    { x: 270, y: 132, r: 2 },
    { x: 430, y: 74, r: 3 },
    { x: 590, y: 118, r: 2.2 },
    { x: 740, y: 68, r: 2.8 },
    { x: 880, y: 146, r: 2.1 },
    { x: 1190, y: 92, r: 2.6 },
    { x: 195, y: 215, r: 2 },
    { x: 660, y: 205, r: 2.4 },
    { x: 820, y: 240, r: 1.9 },
  ];
</script>

<!-- Depth & Atmospheric Lighting Gradients for Exterior Scenes -->
<defs>
  <linearGradient id="ext-day-sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#69C2F2" />
    <stop offset="56%" stop-color="#BCE6FC" />
    <stop offset="100%" stop-color="#FFF5DC" />
  </linearGradient>
  <radialGradient id="ext-sun-halo" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="#FFF4B8" stop-opacity="0.7" />
    <stop offset="55%" stop-color="#FFD43B" stop-opacity="0.22" />
    <stop offset="100%" stop-color="#FFD43B" stop-opacity="0" />
  </radialGradient>
  <linearGradient id="ext-hill-far" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#9BD3A8" />
    <stop offset="100%" stop-color="#7BB98A" />
  </linearGradient>
  <linearGradient id="ext-hill-near" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#84C490" />
    <stop offset="100%" stop-color="#62A370" />
  </linearGradient>
  <linearGradient id="ext-space-bg" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#0B0F26" />
    <stop offset="52%" stop-color="#171E47" />
    <stop offset="100%" stop-color="#0C112B" />
  </linearGradient>
  <linearGradient id="ext-winter-sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#081028" />
    <stop offset="52%" stop-color="#13254D" />
    <stop offset="100%" stop-color="#223E6E" />
  </linearGradient>
  <radialGradient id="ext-moon-glow" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="#FFF8D6" stop-opacity="0.45" />
    <stop offset="55%" stop-color="#FFF6CC" stop-opacity="0.14" />
    <stop offset="100%" stop-color="#FFF6CC" stop-opacity="0" />
  </radialGradient>
  <linearGradient id="ext-mtn-grad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#284273" />
    <stop offset="100%" stop-color="#142447" />
  </linearGradient>
  <linearGradient id="ext-snow-ground" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#FFFFFF" />
    <stop offset="35%" stop-color="#EAF3FC" />
    <stop offset="100%" stop-color="#C8DCF0" />
  </linearGradient>
  <radialGradient id="ext-house-warmth" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="#FFD166" stop-opacity="0.34" />
    <stop offset="100%" stop-color="#FFD166" stop-opacity="0" />
  </radialGradient>
</defs>

<!-- 1. Sky Layers -->
<g id="sky-layers">
  <!-- Sunny daytime departure sky with rich atmospheric gradient -->
  <g id="sky-day">
    <rect x="0" y="0" width="1280" height="720" fill="url(#ext-day-sky)" />
  </g>

  <!-- Twilight atmospheric transition layer -->
  <g id="sky-twilight" opacity="0">
    <rect x="0" y="0" width="1280" height="720" fill="#5E548E" />
    <rect x="0" y="440" width="1280" height="280" fill="#9F86C0" opacity="0.55" />
  </g>

  <!-- Deep space velvety navy with cosmic depth -->
  <g id="sky-space" opacity="0">
    <rect x="0" y="0" width="1280" height="720" fill="url(#ext-space-bg)" />
    <ellipse cx="320" cy="210" rx="380" ry="130" fill="#2A3475" opacity="0.45" />
    <ellipse cx="980" cy="520" rx="420" ry="145" fill="#32286E" opacity="0.4" />
  </g>

  <!-- Snowy winter night sky with glowing Full Moon (North Pole landing) -->
  <g id="sky-winter-night" opacity="0">
    <rect x="0" y="0" width="1280" height="720" fill="url(#ext-winter-sky)" />
    <path
      d="M -40 210 Q 280 120 620 190 T 1320 150 L 1320 260 Q 940 280 580 230 T -40 280 Z"
      fill="#266E73"
      opacity="0.32"
    />
    <path
      d="M -40 250 Q 340 185 720 235 T 1320 205 L 1320 295 Q 920 310 520 270 T -40 315 Z"
      fill="#38A3A5"
      opacity="0.18"
    />
    {#each winterNightStars as s}
      <circle class="winter-star" cx={s.x} cy={s.y} r={s.r} fill="#FFF8DC" opacity="0.85" />
    {/each}
    <!-- Glowing Full Moon with volumetric radial halo -->
    <g id="full-moon" transform="translate(1065, 128)">
      <circle cx="0" cy="0" r="155" fill="url(#ext-moon-glow)" />
      <circle cx="0" cy="0" r="58" fill="#FFF6CC" />
      <circle cx="-18" cy="-14" r="11" fill="#E8D89B" opacity="0.65" />
      <circle cx="20" cy="12" r="14" fill="#E8D89B" opacity="0.55" />
      <circle cx="-6" cy="24" r="8" fill="#E8D89B" opacity="0.6" />
      <circle cx="14" cy="-22" r="6" fill="#E8D89B" opacity="0.55" />
    </g>
  </g>
</g>

<!-- 2. Space Parallax Layers (scroll right-to-left during deep space flight) -->
<g id="space-world" opacity="0">
  <g id="stars-far">
    {#each farStars as star}
      <circle class="twinkle-star" cx={star.x} cy={star.y} r={star.r} fill="#FFF8DC" opacity="0.85" />
    {/each}
    {#each fourPointStars as s}
      <path
        class="twinkle-star"
        d="M 0 -12 Q 1.5 -1.5 12 0 Q 1.5 1.5 0 12 Q -1.5 1.5 -12 0 Q -1.5 -1.5 0 -12 Z"
        fill="#F7C143"
        transform={`translate(${s.x}, ${s.y}) scale(${s.s})`}
      />
    {/each}
  </g>

  <g id="planets-mid">
    <g transform="translate(1520, 185)">
      <ellipse cx="0" cy="0" rx="116" ry="24" fill="none" stroke="#EB5E3C" stroke-width="14" transform="rotate(-14)" />
      <circle cx="0" cy="0" r="58" fill="#F7C143" />
      <path d="M 10 -57 A 58 58 0 0 1 10 57 A 42 58 0 0 0 10 -57 Z" fill="#E3A82B" opacity="0.65" />
      <path d="M -113 18 A 116 24 -14 0 0 113 -18" fill="none" stroke="#F47A5B" stroke-width="14" stroke-linecap="round" />
    </g>

    <g transform="translate(2140, 545)">
      <circle cx="0" cy="0" r="68" fill="#E86B94" />
      <path d="M 14 -66 A 68 68 0 0 1 14 66 A 48 68 0 0 0 14 -66 Z" fill="#CF557D" opacity="0.6" />
      <circle cx="-22" cy="-16" r="14" fill="#CF557D" opacity="0.7" />
      <circle cx="16" cy="18" r="18" fill="#CF557D" opacity="0.6" />
      <circle cx="-12" cy="26" r="9" fill="#CF557D" opacity="0.7" />
    </g>

    <g transform="translate(2740, 210)">
      <circle cx="0" cy="0" r="52" fill="#6CC4A1" />
      <path d="M 8 -51 A 52 52 0 0 1 8 51 A 36 52 0 0 0 8 -51 Z" fill="#52AA87" opacity="0.55" />
      <circle cx="-18" cy="10" r="10" fill="#52AA87" opacity="0.65" />
      <circle cx="16" cy="-14" r="7" fill="#52AA87" opacity="0.65" />
      <g transform="translate(0, -68) scale(0.55)">
        <path d="M -8 18 L -8 34 M 8 18 L 8 34" stroke="#E86B94" stroke-width="5" stroke-linecap="round" />
        <path d="M -22 -2 Q -36 -14 -40 -26 M 22 -2 Q 36 -14 40 -26" fill="none" stroke="#E86B94" stroke-width="5" stroke-linecap="round" />
        <path d="M 0 -32 C 18 -32, 24 -12, 24 6 C 24 20, 14 24, 0 24 C -14 24, -24 20, -24 6 C -24 -12, -18 -32, 0 -32 Z" fill="#E86B94" />
        <ellipse cx="-7" cy="-6" rx="3.2" ry="5" fill="#1A1A1A" />
        <ellipse cx="7" cy="-6" rx="3.2" ry="5" fill="#1A1A1A" />
        <path d="M -8 4 L 8 4 C 7 13, -7 13, -8 4 Z" fill="#1A1A1A" />
      </g>
    </g>

    <g transform="translate(2420, 115)">
      <path d="M 0 0 L 145 -22 L 138 6 Z" fill="#8CD6F7" opacity="0.45" />
      <circle cx="0" cy="0" r="12" fill="#FFF6CC" />
    </g>
  </g>

  <g id="streaks-near">
    {#each speedStreaks as st}
      <rect x={st.x} y={st.y} width={st.w} height="4" rx="2" fill="#FFFFFF" opacity="0.28" />
    {/each}
  </g>
</g>

<!-- 3. Sunny Departure Meadow & Sun (pans off bottom-left on sleigh takeoff) -->
<g id="launchpad-group">
  <g id="sun-group" transform="translate(1070, 128)">
    <circle cx="0" cy="0" r="165" fill="url(#ext-sun-halo)" />
    <g id="sun-rays">
      {#each sunRays as angle}
        <rect x="-5" y="-86" width="10" height="22" rx="5" fill="#FFCA3A" transform={`rotate(${angle})`} />
      {/each}
    </g>
    <circle cx="0" cy="0" r="52" fill="#FFD147" />
    <circle cx="-12" cy="-12" r="16" fill="#FFF1A8" opacity="0.55" />
  </g>

  <g class="day-clouds" fill="#FFFFFF" opacity="0.94">
    <g transform="translate(150, 138)">
      <rect x="0" y="18" width="128" height="28" rx="14" />
      <circle cx="36" cy="18" r="24" />
      <circle cx="74" cy="12" r="30" />
      <circle cx="106" cy="22" r="18" />
    </g>
    <g transform="translate(760, 125) scale(0.82)">
      <rect x="0" y="18" width="144" height="28" rx="14" />
      <circle cx="40" cy="18" r="24" />
      <circle cx="82" cy="10" r="32" />
      <circle cx="118" cy="22" r="20" />
    </g>
    <g transform="translate(960, 248) scale(0.62)">
      <rect x="0" y="18" width="120" height="26" rx="13" />
      <circle cx="38" cy="16" r="22" />
      <circle cx="76" cy="14" r="26" />
    </g>
  </g>

  <path
    d="M -40 580 Q 220 455 520 580 T 1120 565 T 1760 578 T 2420 568 L 2840 585 L 2840 740 L -40 740 Z"
    fill="url(#ext-hill-far)"
  />
  <path
    d="M -40 592 Q 360 520 760 588 T 1560 580 T 2360 588 L 2840 584 L 2840 740 L -40 740 Z"
    fill="url(#ext-hill-near)"
  />

  <rect x="-40" y="568" width="2880" height="170" fill="url(#ext-hill-far)" />
  <rect x="-40" y="568" width="2880" height="10" fill="#CBEAD0" opacity="0.65" />
</g>

<!-- 4. North Pole Snowy Landing World (glides in from right in Act 4) -->
<g id="north-pole-group" transform="translate(1420, 0)" opacity="0">
  <!-- Distant snowy mountain silhouettes with atmospheric gradient -->
  <path
    d="M -60 568 L 130 385 L 290 540 L 470 360 L 660 545 L 860 390 L 1060 535 L 1220 415 L 1360 568 Z"
    fill="url(#ext-mtn-grad)"
  />
  <path d="M 130 385 L 92 430 L 118 422 L 134 436 L 166 426 Z" fill="#C9DDF0" opacity="0.65" />
  <path d="M 470 360 L 424 415 L 456 404 L 478 422 L 516 408 Z" fill="#C9DDF0" opacity="0.65" />
  <path d="M 860 390 L 822 434 L 848 426 L 868 440 L 898 428 Z" fill="#C9DDF0" opacity="0.65" />

  <!-- Soft rolling snowdrifts with depth shading -->
  <path
    d="M -60 580 Q 240 495 560 565 T 1340 555 L 1340 740 L -60 740 Z"
    fill="#C7DCF0"
  />
  <path
    d="M -60 590 Q 380 545 820 585 T 1340 578 L 1340 740 L -60 740 Z"
    fill="#DFECF9"
  />
  <rect x="-60" y="568" width="1400" height="170" fill="url(#ext-snow-ground)" />
  <rect x="-60" y="568" width="1400" height="10" fill="#FFFFFF" opacity="0.85" />
  <!-- Warm golden window light spill on the snow in front of the gingerbread house -->
  <ellipse cx="295" cy="596" rx="220" ry="38" fill="url(#ext-house-warmth)" />

  <!-- Far-left Christmas Tree -->
  <g transform="translate(82, 568)">
    <ellipse cx="0" cy="4" rx="52" ry="9" fill="#C4D6E8" />
    <rect x="-12" y="-28" width="24" height="32" rx="4" fill="#7D4F35" />
    <polygon points="0,-138 -48,-56 48,-56" fill="#1F7A53" />
    <polygon points="0,-106 -58,-18 58,-18" fill="#196645" />
    <path
      d="M 0 -152 L 4 -142 L 15 -141 L 7 -134 L 9 -123 L 0 -129 L -9 -123 L -7 -134 L -15 -141 L -4 -142 Z"
      fill="#FFD166"
    />
    {#each smallTreeLightsLeft as light}
      <g class={`xmas-light xmas-light-g${light.group}`} transform={`translate(${light.x}, ${light.y})`}>
        <circle cx="0" cy="0" r="10" fill={light.color} opacity="0.34" />
        <circle cx="0" cy="0" r="4.5" fill={light.color} />
      </g>
    {/each}
  </g>

  <!-- 2-Storey Gingerbread House with cream roof, Christmas lights & waving Santa Claus! -->
  <GingerbreadHouse {canEnterHouse} {onEnterHouse} />

  <!-- Festive "MERRY CHRISTMAS" greeting glowing in the North Pole winter sky -->
  <g id="merry-christmas-banner" transform="translate(640, 108)" opacity="0">
    <!-- Subtle warm sky glow behind text -->
    <ellipse cx="0" cy="-6" rx="285" ry="44" fill="#FFD166" opacity="0.14" />
    <text
      x="0"
      y="4"
      text-anchor="middle"
      fill="#141834"
      font-size="52"
      font-weight="900"
      letter-spacing="5"
      opacity="0.45"
      transform="translate(0, 4)"
    >
      MERRY CHRISTMAS
    </text>
    <text
      x="0"
      y="4"
      text-anchor="middle"
      fill="#FFF6CC"
      stroke="#D9383A"
      stroke-width="2.5"
      paint-order="stroke"
      font-size="52"
      font-weight="900"
      letter-spacing="5"
    >
      MERRY CHRISTMAS
    </text>
    <!-- Little twinkling gold stars flanking the greeting -->
    <path d="M -292 -12 L -288 -2 L -278 1 L -288 4 L -292 14 L -296 4 L -306 1 L -296 -2 Z" fill="#FFD166" />
    <path d="M 292 -12 L 296 -2 L 306 1 L 296 4 L 292 14 L 288 4 L 278 1 L 288 -2 Z" fill="#FFD166" />
  </g>

  <!-- Hero Big Christmas Tree between Gingerbread House & Sleigh landing area -->
  <g transform="translate(595, 568)">
    <ellipse cx="0" cy="6" rx="88" ry="13" fill="#C4D6E8" />
    <rect x="-18" y="-38" width="36" height="44" rx="5" fill="#7D4F35" />
    <polygon points="0,-225 -52,-130 52,-130" fill="#258F62" />
    <polygon points="0,-176 -72,-74 72,-74" fill="#1F7A53" />
    <polygon points="0,-124 -90,-14 90,-14" fill="#186644" />
    <path d="M -52 -130 Q -36 -122 -22 -130 M 22 -130 Q 36 -122 52 -130" stroke="#EAF3FC" stroke-width="5" stroke-linecap="round" fill="none" />
    <path d="M -72 -74 Q -52 -66 -34 -74 M 34 -74 Q 52 -66 72 -74" stroke="#EAF3FC" stroke-width="5" stroke-linecap="round" fill="none" />
    <g transform="translate(0, -236)">
      <circle cx="0" cy="0" r="24" fill="#FFD166" opacity="0.28" />
      <path
        d="M 0 -20 L 5.5 -6.5 L 20 -5.5 L 9 4 L 12.5 18 L 0 10 L -12.5 18 L -9 4 L -20 -5.5 L -5.5 -6.5 Z"
        fill="#FFD166"
      />
    </g>
    {#each heroTreeLights as light}
      <g class={`xmas-light xmas-light-g${light.group}`} transform={`translate(${light.x}, ${light.y})`}>
        <circle cx="0" cy="0" r="12" fill={light.color} opacity="0.35" />
        <circle cx="0" cy="0" r="5.2" fill={light.color} />
      </g>
    {/each}
    <g transform="translate(-56, -24)">
      <rect x="0" y="0" width="30" height="26" rx="4" fill="#FF4D6D" />
      <rect x="12" y="0" width="6" height="26" fill="#FFD166" />
      <rect x="0" y="10" width="30" height="6" fill="#FFD166" />
    </g>
    <g transform="translate(30, -20)">
      <rect x="0" y="0" width="26" height="22" rx="4" fill="#4CC9F0" />
      <rect x="10" y="0" width="6" height="22" fill="#FFFFFF" />
      <rect x="0" y="8" width="26" height="5" fill="#FFFFFF" />
    </g>
  </g>

  <!-- Far-right Christmas Tree -->
  <g transform="translate(1190, 568)">
    <ellipse cx="0" cy="4" rx="54" ry="9" fill="#C4D6E8" />
    <rect x="-12" y="-30" width="24" height="34" rx="4" fill="#7D4F35" />
    <polygon points="0,-148 -50,-60 50,-60" fill="#1F7A53" />
    <polygon points="0,-112 -60,-18 60,-18" fill="#186644" />
    <path
      d="M 0 -162 L 4 -152 L 15 -151 L 7 -144 L 9 -133 L 0 -139 L -9 -133 L -7 -144 L -15 -151 L -4 -152 Z"
      fill="#FFD166"
    />
    {#each smallTreeLightsRight as light}
      <g class={`xmas-light xmas-light-g${light.group}`} transform={`translate(${light.x}, ${light.y})`}>
        <circle cx="0" cy="0" r="10" fill={light.color} opacity="0.34" />
        <circle cx="0" cy="0" r="4.5" fill={light.color} />
      </g>
    {/each}
  </g>
</g>
