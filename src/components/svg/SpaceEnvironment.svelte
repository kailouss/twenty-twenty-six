<script lang="ts">
  // Layered flat-vector environment:
  // 1. Sky transition layers (pastel day -> twilight -> deep space)
  // 2. Parallax space layers (far stars, mid planets + cute bean alien cameo, near speed streaks & comet)
  // 3. Launchpad hill, gantry tower, flat clouds (pans off left on liftoff, glides in from right on loop reset)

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
</script>

<!-- 1. Sky Layers -->
<g id="sky-layers">
  <!-- Opening pastel flat sky (matches reference light-gray/pastel aesthetic) -->
  <g id="sky-day">
    <rect x="0" y="0" width="1280" height="720" fill="#E6EEF2" />
    <rect x="0" y="420" width="1280" height="300" fill="#D9E5EC" />
  </g>

  <!-- Twilight atmospheric transition layer -->
  <g id="sky-twilight" opacity="0">
    <rect x="0" y="0" width="1280" height="720" fill="#5E548E" />
    <rect x="0" y="440" width="1280" height="280" fill="#9F86C0" opacity="0.55" />
  </g>

  <!-- Deep space velvety flat navy -->
  <g id="sky-space" opacity="0">
    <rect x="0" y="0" width="1280" height="720" fill="#141834" />
    <!-- Subtle flat cosmic nebula bands -->
    <ellipse cx="320" cy="210" rx="340" ry="110" fill="#1E2552" opacity="0.65" />
    <ellipse cx="980" cy="520" rx="380" ry="130" fill="#232254" opacity="0.55" />
  </g>
</g>

<!-- 2. Space Parallax Layers (scroll right-to-left during deep space flight) -->
<g id="space-world" opacity="0">
  <!-- Far twinkling starfield -->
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

  <!-- Mid-ground flat-vector planets & whimsical space cameos -->
  <g id="planets-mid">
    <!-- Pastel ringed Saturn -->
    <g transform="translate(1520, 185)">
      <ellipse
        cx="0"
        cy="0"
        rx="116"
        ry="24"
        fill="none"
        stroke="#EB5E3C"
        stroke-width="14"
        transform="rotate(-14)"
      />
      <circle cx="0" cy="0" r="58" fill="#F7C143" />
      <path d="M 10 -57 A 58 58 0 0 1 10 57 A 42 58 0 0 0 10 -57 Z" fill="#E3A82B" opacity="0.65" />
      <!-- Front arc of ring -->
      <path
        d="M -113 18 A 116 24 -14 0 0 113 -18"
        fill="none"
        stroke="#F47A5B"
        stroke-width="14"
        stroke-linecap="round"
      />
    </g>

    <!-- Soft lavender/coral cratered moon -->
    <g transform="translate(2140, 545)">
      <circle cx="0" cy="0" r="68" fill="#E86B94" />
      <path d="M 14 -66 A 68 68 0 0 1 14 66 A 48 68 0 0 0 14 -66 Z" fill="#CF557D" opacity="0.6" />
      <circle cx="-22" cy="-16" r="14" fill="#CF557D" opacity="0.7" />
      <circle cx="16" cy="18" r="18" fill="#CF557D" opacity="0.6" />
      <circle cx="-12" cy="26" r="9" fill="#CF557D" opacity="0.7" />
    </g>

    <!-- Mint mini-planet with a tiny cheering pink bean cameo (nod to reference image!) -->
    <g transform="translate(2740, 210)">
      <circle cx="0" cy="0" r="52" fill="#6CC4A1" />
      <path d="M 8 -51 A 52 52 0 0 1 8 51 A 36 52 0 0 0 8 -51 Z" fill="#52AA87" opacity="0.55" />
      <circle cx="-18" cy="10" r="10" fill="#52AA87" opacity="0.65" />
      <circle cx="16" cy="-14" r="7" fill="#52AA87" opacity="0.65" />
      <!-- Tiny flat bean alien waving from top of planet -->
      <g transform="translate(0, -68) scale(0.55)">
        <path d="M -8 18 L -8 34 M 8 18 L 8 34" stroke="#E86B94" stroke-width="5" stroke-linecap="round" />
        <path d="M -22 -2 Q -36 -14 -40 -26 M 22 -2 Q 36 -14 40 -26" fill="none" stroke="#E86B94" stroke-width="5" stroke-linecap="round" />
        <path d="M 0 -32 C 18 -32, 24 -12, 24 6 C 24 20, 14 24, 0 24 C -14 24, -24 20, -24 6 C -24 -12, -18 -32, 0 -32 Z" fill="#E86B94" />
        <ellipse cx="-7" cy="-6" rx="3.2" ry="5" fill="#1A1A1A" />
        <ellipse cx="7" cy="-6" rx="3.2" ry="5" fill="#1A1A1A" />
        <path d="M -8 4 L 8 4 C 7 13, -7 13, -8 4 Z" fill="#1A1A1A" />
      </g>
    </g>

    <!-- Periwinkle planet further down the route -->
    <g transform="translate(3320, 520)">
      <circle cx="0" cy="0" r="46" fill="#6F93C9" />
      <path d="M 8 -45 A 46 46 0 0 1 8 45 A 32 46 0 0 0 8 -45 Z" fill="#5678AD" opacity="0.6" />
      <circle cx="-14" cy="-12" r="10" fill="#8FB0E0" opacity="0.55" />
    </g>

    <!-- Cute flat shooting comet -->
    <g transform="translate(2420, 115)">
      <path d="M 0 0 L 145 -22 L 138 6 Z" fill="#8CD6F7" opacity="0.45" />
      <circle cx="0" cy="0" r="12" fill="#FFF6CC" />
    </g>
  </g>

  <!-- Near horizontal speed streaks -->
  <g id="streaks-near">
    {#each speedStreaks as st}
      <rect x={st.x} y={st.y} width={st.w} height="4" rx="2" fill="#FFFFFF" opacity="0.28" />
    {/each}
  </g>
</g>

<!-- 3. Launchpad & Daytime Ground World (pans off left on liftoff, glides in from right on reset) -->
<g id="launchpad-group">
  <!-- Soft flat daytime clouds -->
  <g class="day-clouds" fill="#FFFFFF" opacity="0.92">
    <g transform="translate(170, 145)">
      <rect x="0" y="18" width="128" height="28" rx="14" />
      <circle cx="36" cy="18" r="24" />
      <circle cx="74" cy="12" r="30" />
      <circle cx="106" cy="22" r="18" />
    </g>
    <g transform="translate(880, 118) scale(0.85)">
      <rect x="0" y="18" width="144" height="28" rx="14" />
      <circle cx="40" cy="18" r="24" />
      <circle cx="82" cy="10" r="32" />
      <circle cx="118" cy="22" r="20" />
    </g>
    <g transform="translate(1060, 230) scale(0.65)">
      <rect x="0" y="18" width="120" height="26" rx="13" />
      <circle cx="38" cy="16" r="22" />
      <circle cx="76" cy="14" r="26" />
    </g>
  </g>

  <!-- Distant soft flat pastel hills (extended past right edge for smooth liftoff pan) -->
  <path
    d="M -40 580 Q 220 455 520 580 T 1120 565 T 1760 578 T 2420 568 L 2840 585 L 2840 740 L -40 740 Z"
    fill="#CAD8E2"
  />
  <path
    d="M -40 592 Q 360 520 760 588 T 1560 580 T 2360 588 L 2840 584 L 2840 740 L -40 740 Z"
    fill="#BCCBD6"
  />

  <!-- Foreground flat launchpad ground (extended wide so pan-left never reveals an edge) -->
  <rect x="-40" y="568" width="2880" height="170" fill="#CFD9E1" />
  <rect x="-40" y="568" width="2880" height="12" fill="#DCE4EB" />

  <!-- Cute flat-vector launchpad platform & gantry tower -->
  <g transform="translate(560, 568)">
    <!-- Concrete pad base -->
    <path d="M -125 0 L 125 0 L 145 22 L -145 22 Z" fill="#8E9CA8" />
    <rect x="-112" y="-12" width="224" height="12" rx="4" fill="#A5B3BF" />
    <!-- Yellow-and-charcoal hazard accent bar -->
    <rect x="-82" y="-6" width="28" height="6" rx="2" fill="#F7C143" />
    <rect x="-34" y="-6" width="28" height="6" rx="2" fill="#F7C143" />
    <rect x="14" y="-6" width="28" height="6" rx="2" fill="#F7C143" />
    <rect x="62" y="-6" width="28" height="6" rx="2" fill="#F7C143" />

    <!-- Launch gantry tower to the right of the rocket -->
    <g transform="translate(106, -242)">
      <rect x="0" y="0" width="14" height="232" rx="4" fill="#9AA8B5" />
      <rect x="34" y="0" width="14" height="232" rx="4" fill="#8896A4" />
      <!-- Cross struts -->
      <rect x="4" y="34" width="40" height="8" rx="3" fill="#7D8C9A" />
      <rect x="4" y="88" width="40" height="8" rx="3" fill="#7D8C9A" />
      <rect x="4" y="142" width="40" height="8" rx="3" fill="#7D8C9A" />
      <rect x="4" y="194" width="40" height="8" rx="3" fill="#7D8C9A" />
      <!-- Service arm -->
      <rect x="-48" y="62" width="54" height="10" rx="4" fill="#EB5E3C" />
      <!-- Top beacon -->
      <rect x="18" y="-16" width="12" height="16" rx="3" fill="#7D8C9A" />
      <circle id="gantry-beacon" cx="24" cy="-20" r="6" fill="#EB5E3C" />
    </g>
  </g>
</g>

<!-- Horizontal pastel sky sweep used for crisp seamless loop transition (20.8s - 22.4s) -->
<rect
  id="loop-sky-wipe"
  x="1300"
  y="0"
  width="1340"
  height="720"
  fill="#E6EEF2"
  opacity="0"
/>
