<script lang="ts">
  // Lush illustrated Christmas pine tree matching the user's reference style:
  // sweeping concave jagged boughs, dark under-bough shadow crevices,
  // crisp center vertical split shading (bright emerald left, deep forest right),
  // and tapered split-shaded wooden trunk.
  interface Props {
    showStar?: boolean;
    outlined?: boolean;
  }

  let { showStar = true, outlined = false }: Props = $props();
</script>

<!-- Anchored at base center (0, 0), rises to y = -450 -->
<g class="illustrated-tree">
  <!-- Tapered split-shaded wooden trunk -->
  <path
    d="M -16 -56 L 16 -56 L 26 2 L -26 2 Z"
    fill="#B56B38"
    stroke={outlined ? '#4A2510' : 'none'}
    stroke-width={outlined ? '3' : '0'}
    stroke-linejoin="round"
  />
  <path d="M 0 -56 L 16 -56 L 26 2 L 0 2 Z" fill="#874820" />
  <path d="M -14 -56 L 14 -56 L 16 -38 L -16 -38 Z" fill="#5C2E14" opacity="0.55" />

  <!-- TIER 5 (Bottom-most darkest deep forest boughs) -->
  <path
    d="M 0 -220
       C -42 -152, -96 -96, -158 -48
       Q -116 -40 -90 -56
       Q -102 -36 -116 -24
       Q -74 -26 -46 -46
       Q -48 -28 -56 -16
       Q -22 -24 0 -46
       Q 22 -24 56 -16
       Q 48 -28 46 -46
       Q 74 -26 116 -24
       Q 102 -36 90 -56
       Q 116 -40 158 -48
       C 96 -96, 42 -152, 0 -220 Z"
    fill="#0E5E35"
    stroke={outlined ? '#07361E' : 'none'}
    stroke-width={outlined ? '2.8' : '0'}
    stroke-linejoin="round"
  />
  <!-- Right-half darker split shade (Tier 5) -->
  <path
    d="M 0 -220
       L 0 -46
       Q 22 -24 56 -16
       Q 48 -28 46 -46
       Q 74 -26 116 -24
       Q 102 -36 90 -56
       Q 116 -40 158 -48
       C 96 -96, 42 -152, 0 -220 Z"
    fill="#094224"
  />

  <!-- TIER 4 (Lower-mid sweeping boughs) -->
  <path
    d="M 0 -286
       C -36 -222, -84 -168, -142 -118
       Q -104 -110 -78 -126
       Q -90 -106 -102 -94
       Q -62 -98 -38 -116
       Q -38 -96 -42 -84
       Q -16 -94 0 -114
       Q 16 -94 42 -84
       Q 38 -96 38 -116
       Q 62 -98 102 -94
       Q 90 -106 78 -126
       Q 104 -110 142 -118
       C 84 -168, 36 -222, 0 -286 Z"
    fill="#148048"
    stroke={outlined ? '#07361E' : 'none'}
    stroke-width={outlined ? '2.8' : '0'}
    stroke-linejoin="round"
  />
  <path
    d="M 0 -286
       L 0 -114
       Q 16 -94 42 -84
       Q 38 -96 38 -116
       Q 62 -98 102 -94
       Q 90 -106 78 -126
       Q 104 -110 142 -118
       C 84 -168, 36 -222, 0 -286 Z"
    fill="#0E5E35"
  />

  <!-- TIER 3 (Middle bright emerald boughs) -->
  <path
    d="M 0 -348
       C -32 -290, -72 -238, -120 -190
       Q -86 -184 -64 -198
       Q -74 -180 -84 -168
       Q -50 -172 -28 -188
       Q -26 -170 -28 -158
       Q -10 -168 0 -184
       Q 10 -168 28 -158
       Q 26 -170 28 -188
       Q 50 -172 84 -168
       Q 74 -180 64 -198
       Q 86 -184 120 -190
       C 72 -238, 32 -290, 0 -348 Z"
    fill="#199C57"
    stroke={outlined ? '#07361E' : 'none'}
    stroke-width={outlined ? '2.6' : '0'}
    stroke-linejoin="round"
  />
  <path
    d="M 0 -348
       L 0 -184
       Q 10 -168 28 -158
       Q 26 -170 28 -188
       Q 50 -172 84 -168
       Q 74 -180 64 -198
       Q 86 -184 120 -190
       C 72 -238, 32 -290, 0 -348 Z"
    fill="#127A43"
  />

  <!-- TIER 2 (Upper-mid lush boughs) -->
  <path
    d="M 0 -404
       C -26 -352, -56 -306, -94 -262
       Q -66 -258 -48 -270
       Q -54 -254 -62 -244
       Q -34 -248 -18 -260
       Q -12 -244 0 -234
       Q 12 -244 18 -260
       Q 34 -248 62 -244
       Q 54 -254 48 -270
       Q 66 -258 94 -262
       C 56 -306, 26 -352, 0 -404 Z"
    fill="#1EB866"
    stroke={outlined ? '#07361E' : 'none'}
    stroke-width={outlined ? '2.4' : '0'}
    stroke-linejoin="round"
  />
  <path
    d="M 0 -404
       L 0 -234
       Q 12 -244 18 -260
       Q 34 -248 62 -244
       Q 54 -254 48 -270
       Q 66 -258 94 -262
       C 56 -306, 26 -352, 0 -404 Z"
    fill="#16914F"
  />

  <!-- TIER 1 (Pointed sweeping crown peak!) -->
  <path
    d="M 0 -454
       C -14 -404, -36 -362, -62 -328
       Q -40 -326 -26 -336
       Q -28 -320 -34 -312
       Q -14 -316 0 -302
       Q 14 -316 34 -312
       Q 28 -320 26 -336
       Q 40 -326 62 -328
       C 36 -362, 14 -404, 0 -454 Z"
    fill="#24CC73"
    stroke={outlined ? '#07361E' : 'none'}
    stroke-width={outlined ? '2.4' : '0'}
    stroke-linejoin="round"
  />
  <path
    d="M 0 -454
       L 0 -302
       Q 14 -316 34 -312
       Q 28 -320 26 -336
       Q 40 -326 62 -328
       C 36 -362, 14 -404, 0 -454 Z"
    fill="#1AA65C"
  />

  {#if showStar}
    <g transform="translate(0, -464)">
      <circle cx="0" cy="0" r="30" fill="#FFD166" opacity="0.28" />
      <path
        d="M 0 -22 L 6.5 -7 L 22 -5.5 L 10 4.5 L 14 20 L 0 11 L -14 20 L -10 4.5 L -22 -5.5 L -6.5 -7 Z"
        fill="#FFD166"
        stroke={outlined ? '#5C3218' : 'none'}
        stroke-width={outlined ? '2.4' : '0'}
        stroke-linejoin="round"
      />
    </g>
  {/if}
</g>
