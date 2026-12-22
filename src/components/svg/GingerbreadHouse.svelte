<script lang="ts">
  // 2-Storey Gingerbread House matching the user's provided 2-storey house outline:
  // - Left gable roof + right sloped roof topped with thick cream/icing frosting
  // - Flickering multicolored Christmas lights along both rooflines
  // - 2nd storey: large arched-top paned window (left) + square paned window (right)
  // - Porch roof with cream frosting & 3 white icing porch columns
  // - 1st storey: wide left paned window + right-side clickable front door
  // - Santa Claus waving and greeting from the porch after landing!

  interface Props {
    canEnterHouse?: boolean;
    onEnterHouse?: () => void;
  }

  let { canEnterHouse = false, onEnterHouse }: Props = $props();

  const gableLights = [
    { x: -124, y: -230, color: '#FF4D6D', group: 1 },
    { x: -102, y: -252, color: '#FFD166', group: 2 },
    { x: -80, y: -274, color: '#06D6A0', group: 3 },
    { x: -58, y: -296, color: '#4CC9F0', group: 1 },
    { x: -36, y: -316, color: '#F72585', group: 2 },
    { x: -14, y: -296, color: '#FFD166', group: 3 },
    { x: 8, y: -274, color: '#FF4D6D', group: 1 },
    { x: 30, y: -252, color: '#06D6A0', group: 2 },
    { x: 52, y: -230, color: '#4CC9F0', group: 3 },
    { x: 80, y: -230, color: '#FF4D6D', group: 1 },
    { x: 108, y: -230, color: '#FFD166', group: 2 },
    { x: 132, y: -230, color: '#06D6A0', group: 3 },
  ];

  const porchLights = [
    { x: -138, y: -124, color: '#FFD166', group: 2 },
    { x: -106, y: -124, color: '#FF4D6D', group: 1 },
    { x: -74, y: -124, color: '#4CC9F0', group: 3 },
    { x: -42, y: -124, color: '#06D6A0', group: 2 },
    { x: -10, y: -124, color: '#F72585', group: 1 },
    { x: 22, y: -124, color: '#FFD166', group: 3 },
    { x: 54, y: -124, color: '#FF4D6D', group: 2 },
    { x: 86, y: -124, color: '#06D6A0', group: 1 },
    { x: 118, y: -124, color: '#4CC9F0', group: 3 },
    { x: 142, y: -124, color: '#FFD166', group: 2 },
  ];
</script>

<!-- Anchored at ground center (x=295, y=568) -->
<g id="gingerbread-house" transform="translate(295, 568)">
  <!-- Soft snow shadow underneath -->
  <ellipse cx="0" cy="6" rx="164" ry="12" fill="#C4D6E8" />

  <!-- Stone / cookie foundation base -->
  <rect x="-136" y="-22" width="272" height="22" rx="3" fill="#D9C3A8" />
  <rect x="-136" y="-22" width="272" height="6" fill="#EADAC6" />

  <!-- ======================== 1ST STOREY WALLS ======================== -->
  <rect x="-126" y="-128" width="252" height="106" fill="#B56532" stroke="#4A2510" stroke-width="3" />
  <!-- Subtle horizontal cookie texture stripes -->
  <rect x="-126" y="-110" width="252" height="3" fill="#9E5425" opacity="0.35" />
  <rect x="-126" y="-86" width="252" height="3" fill="#9E5425" opacity="0.35" />
  <rect x="-126" y="-62" width="252" height="3" fill="#9E5425" opacity="0.35" />
  <rect x="-126" y="-38" width="252" height="3" fill="#9E5425" opacity="0.35" />

  <!-- 1st Storey Wide Left Window (warm glowing Christmas interior) -->
  <g transform="translate(-52, -74)">
    <rect x="-46" y="-34" width="92" height="68" rx="4" fill="#FFFDF7" />
    <rect x="-39" y="-27" width="78" height="54" fill="#FFE082" />
    <rect x="-39" y="-27" width="78" height="24" fill="#FFF1B8" opacity="0.65" />
    <!-- Window muntins (3 vertical panes like outline) -->
    <rect x="-15" y="-27" width="5" height="54" fill="#FFFDF7" />
    <rect x="10" y="-27" width="5" height="54" fill="#FFFDF7" />
    <rect x="-39" y="-4" width="78" height="5" fill="#FFFDF7" />
  </g>

  <!-- 1st Storey Right Front Door (matching outline) -->
  <g transform="translate(72, -62)">
    <!-- White icing doorframe -->
    <rect x="-26" y="-44" width="52" height="84" rx="3" fill="#FFFDF7" />
    <!-- Warm open doorway glow behind Santa -->
    <rect x="-20" y="-38" width="40" height="78" fill="#FFD166" />
    <!-- Door panel (slides/opens slightly or shows cozy dark-chocolate cookie door) -->
    <g id="house-door">
      <rect x="-20" y="-38" width="40" height="78" fill="#7D421F" />
      <rect x="-14" y="-31" width="28" height="16" rx="2" fill="#FFE082" />
      <rect x="-14" y="-8" width="28" height="38" rx="2" fill="#693517" />
      <!-- Festive mini wreath on door -->
      <circle cx="0" cy="8" r="9" fill="none" stroke="#1F7A53" stroke-width="5" />
      <circle cx="0" cy="0" r="2.5" fill="#FF4D6D" />
      <!-- Door handle -->
      <circle cx="-13" cy="8" r="2.5" fill="#F7C143" />
    </g>
    <!-- Front porch steps -->
    <rect x="-28" y="40" width="56" height="9" rx="2" fill="#E8D8C3" />
    <rect x="-32" y="49" width="64" height="9" rx="2" fill="#D5C2AA" />
  </g>

  <!-- ======================== 2ND STOREY WALLS ======================== -->
  <rect x="-120" y="-242" width="240" height="114" fill="#BE6D38" stroke="#4A2510" stroke-width="3" />
  <!-- Gable triangle wall (left side, matching outline) -->
  <polygon points="-124,-236 -36,-324 52,-236" fill="#C7743D" stroke="#4A2510" stroke-width="3" stroke-linejoin="round" />

  <!-- 2nd Storey Left Arched Window (matching outline!) -->
  <g transform="translate(-36, -196)">
    <!-- White icing arched frame -->
    <path
      d="M -46 40 L -46 -20 Q 0 -46 46 -20 L 46 40 Z"
      fill="#FFFDF7"
    />
    <!-- Warm glowing golden glass -->
    <path
      d="M -39 34 L -39 -15 Q 0 -37 39 -15 L 39 34 Z"
      fill="#FFE082"
    />
    <path
      d="M -39 6 L -39 -15 Q 0 -37 39 -15 L 39 6 Z"
      fill="#FFF1B8"
      opacity="0.65"
    />
    <!-- Window grid panes -->
    <rect x="-16" y="-26" width="5" height="60" fill="#FFFDF7" />
    <rect x="11" y="-26" width="5" height="60" fill="#FFFDF7" />
    <rect x="-39" y="-2" width="78" height="5" fill="#FFFDF7" />
  </g>

  <!-- 2nd Storey Right Square Window (matching outline!) -->
  <g transform="translate(76, -194)">
    <rect x="-30" y="-28" width="60" height="56" rx="4" fill="#FFFDF7" />
    <rect x="-24" y="-22" width="48" height="44" fill="#FFE082" />
    <rect x="-24" y="-22" width="48" height="20" fill="#FFF1B8" opacity="0.65" />
    <rect x="-2.5" y="-22" width="5" height="44" fill="#FFFDF7" />
    <rect x="-24" y="-2" width="48" height="5" fill="#FFFDF7" />
  </g>

  <!-- ======================== MAIN ROOF WITH CREAM FROSTING ======================== -->
  <!-- Right main sloped roof -->
  <polygon points="-110,-322 118,-322 134,-234 -128,-234" fill="#8C4820" />
  <!-- Thick white cream / frosting blanket covering the roof -->
  <path
    d="M -112,-324 L 120,-324 L 136,-236
       Q 120,-222 104,-236 Q 88,-220 72,-236 Q 56,-222 40,-236
       L -126,-236 Z"
    fill="#FFFBF2"
  />
  <!-- Soft cream shading under roof overhang -->
  <path
    d="M -112,-324 L 120,-324 L 124,-306 L -116,-306 Z"
    fill="#FFFFFF"
  />

  <!-- Left Gable Peak Roof Trim (thick piped cream frosting!) -->
  <path
    d="M -132 -232 L -36 -328 L 60 -232"
    fill="none"
    stroke="#FFFDF7"
    stroke-width="15"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
  <path
    d="M -128 -226 Q -114 -216 -104 -232 M 36 -232 Q 48 -216 60 -228"
    fill="none"
    stroke="#FFFDF7"
    stroke-width="10"
    stroke-linecap="round"
  />
  <!-- Cute peppermint candy medallion in the gable peak -->
  <circle cx="-36" cy="-276" r="12" fill="#FFFFFF" />
  <path d="M -36 -288 A 12 12 0 0 1 -24 -276 L -36 -276 Z" fill="#D9383A" />
  <path d="M -36 -264 A 12 12 0 0 1 -48 -276 L -36 -276 Z" fill="#D9383A" />

  <!-- ======================== PORCH ROOF & 3 WHITE ICING COLUMNS ======================== -->
  <!-- Sloped porch roof -->
  <polygon points="-136,-146 136,-146 152,-124 -152,-124" fill="#8C4820" stroke="#4A2510" stroke-width="2.5" stroke-linejoin="round" />
  <!-- Thick scalloped cream frosting along porch roof -->
  <path
    d="M -140 -146 L 140 -146 L 154 -124
       Q 138 -110 122 -124 Q 106 -112 90 -124 Q 74 -110 58 -124
       Q 42 -112 26 -124 Q 10 -110 -6 -124 Q -22 -112 -38 -124
       Q -54 -110 -70 -124 Q -86 -112 -102 -124 Q -118 -110 -134 -124
       L -154 -124 Z"
    fill="#FFFBF2"
  />

  <!-- 3 White Icing Porch Columns (matching the 3 columns in the reference outline!) -->
  <g fill="#FFFDF7">
    <!-- Left column -->
    <rect x="-124" y="-122" width="14" height="100" rx="2" />
    <rect x="-128" y="-124" width="22" height="7" rx="2" fill="#F0E7D8" />
    <rect x="-128" y="-26" width="22" height="7" rx="2" fill="#F0E7D8" />
    <!-- Center-right column -->
    <rect x="20" y="-122" width="14" height="100" rx="2" />
    <rect x="16" y="-124" width="22" height="7" rx="2" fill="#F0E7D8" />
    <rect x="16" y="-26" width="22" height="7" rx="2" fill="#F0E7D8" />
    <!-- Far-right column -->
    <rect x="114" y="-122" width="14" height="100" rx="2" />
    <rect x="110" y="-124" width="22" height="7" rx="2" fill="#F0E7D8" />
    <rect x="110" y="-26" width="22" height="7" rx="2" fill="#F0E7D8" />
  </g>

  <!-- ======================== FLICKERING CHRISTMAS LIGHTS ======================== -->
  {#each gableLights as light}
    <g class={`xmas-light xmas-light-g${light.group}`} transform={`translate(${light.x}, ${light.y})`}>
      <circle cx="0" cy="0" r="10" fill={light.color} opacity="0.34" />
      <circle cx="0" cy="0" r="4.5" fill={light.color} />
    </g>
  {/each}
  {#each porchLights as light}
    <g class={`xmas-light xmas-light-g${light.group}`} transform={`translate(${light.x}, ${light.y})`}>
      <circle cx="0" cy="0" r="10" fill={light.color} opacity="0.34" />
      <circle cx="0" cy="0" r="4.5" fill={light.color} />
    </g>
  {/each}

  <!-- ======================== SANTA CLAUS WAVING ON PORCH ======================== -->
  <!-- Steps out from the front porch doorway after landing to wave and greet! -->
  <g id="santa-claus" transform="translate(72, -32)" opacity="0">
    <!-- Boots / legs -->
    <path d="M -8 18 L -8 30 L -15 30 M 8 18 L 8 30 L 16 30" fill="none" stroke="#2B2627" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
    <!-- Left arm -->
    <path d="M -20 -2 Q -30 6 -28 14" fill="none" stroke="#D9383A" stroke-width="5" stroke-linecap="round" />
    <circle cx="-28" cy="14" r="3.5" fill="#FFFFFF" />
    <!-- Right waving arm! -->
    <g id="santa-arm-r" transform="translate(20, -4)">
      <path d="M 0 0 Q 16 -8 22 -24" fill="none" stroke="#D9383A" stroke-width="5" stroke-linecap="round" />
      <circle cx="22" cy="-24" r="4" fill="#FFFFFF" />
    </g>
    <!-- Plump flat-vector red Santa body -->
    <path
      d="M 0 -36 C 20 -36, 26 -14, 26 4 C 26 20, 14 26, 0 26 C -14 26, -26 20, -26 4 C -26 -14, -20 -36, 0 -36 Z"
      fill="#D9383A"
    />
    <!-- Black belt & gold buckle -->
    <rect x="-25" y="4" width="50" height="7" rx="3" fill="#2B2627" />
    <rect x="-7" y="3" width="14" height="9" rx="2.5" fill="#F7C143" />
    <!-- Warm face -->
    <circle cx="0" cy="-16" r="14" fill="#FAD2B8" />
    <!-- Fluffy white beard -->
    <path
      d="M -16 -14 C -18 4, -8 12, 0 12 C 8 12, 18 4, 16 -14 C 10 -8, -10 -8, -16 -14 Z"
      fill="#FFFFFF"
    />
    <!-- Eyes & rosy cheeks & jolly smile -->
    <ellipse cx="-5" cy="-19" rx="2.2" ry="3.4" fill="#1A1A1A" />
    <ellipse cx="5" cy="-19" rx="2.2" ry="3.4" fill="#1A1A1A" />
    <circle cx="-9" cy="-15" r="2.5" fill="#F29E9E" opacity="0.65" />
    <circle cx="9" cy="-15" r="2.5" fill="#F29E9E" opacity="0.65" />
    <path d="M -5 -12 L 5 -12 C 4.5 -6, -4.5 -6, -5 -12 Z" fill="#1A1A1A" />
    <!-- Classic Santa hat -->
    <g transform="translate(0, -28)">
      <path d="M -16 2 C -12 -18, 6 -22, 20 -8 C 12 -10, 6 -6, 12 2 Z" fill="#D9383A" />
      <rect x="-18" y="-1" width="36" height="7" rx="3.5" fill="#FFFFFF" />
      <circle cx="21" cy="-7" r="5" fill="#FFFFFF" />
    </g>
  </g>

  <!-- Clickable Door Hitbox & Interactive Prompt (active once landed at North Pole!) -->
  {#if canEnterHouse}
    <g
      id="house-door-trigger"
      transform="translate(72, -62)"
      role="button"
      tabindex="0"
      aria-label="Enter the gingerbread house"
      style="cursor: pointer;"
      onclick={() => onEnterHouse?.()}
      onkeydown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onEnterHouse?.();
        }
      }}
    >
      <!-- Subtle warm glowing doorway highlight -->
      <rect
        x="-30"
        y="-48"
        width="60"
        height="94"
        rx="8"
        fill="#FFD166"
        opacity="0.16"
        stroke="#FFD166"
        stroke-width="3"
        stroke-dasharray="6 4"
      />
      <!-- Floating friendly prompt pill above the doorway -->
      <g transform="translate(0, -68)">
        <rect x="-56" y="-15" width="112" height="28" rx="14" fill="#D9383A" stroke="#FFFFFF" stroke-width="2" />
        <text
          x="0"
          y="4"
          text-anchor="middle"
          fill="#FFFFFF"
          font-size="12"
          font-weight="800"
          letter-spacing="0.4"
        >
          Click Door ↗
        </text>
      </g>
    </g>
  {/if}
</g>
