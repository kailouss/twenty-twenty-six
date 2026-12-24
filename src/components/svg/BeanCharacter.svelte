<script lang="ts">
  import { DEFAULT_CHARACTER, darkenHex, type CharacterConfig } from '../../lib/characterConfig';

  interface Props {
    character?: CharacterConfig;
  }

  let { character = DEFAULT_CHARACTER }: Props = $props();
  let darkColor = $derived(darkenHex(character.color, 0.22));
</script>

<g id="bean-character" transform="translate(115, 528)">
  <!-- Soft elliptical ground shadow -->
  <ellipse id="char-shadow" cx="0" cy="46" rx="34" ry="8" fill="#9BB5A2" opacity="0.65" />

  <!-- Animated upper assembly (handles walk bounce & squash/stretch) -->
  <g id="char-rig">
    <!-- Left leg (back) -->
    <g id="char-leg-l" transform="translate(-10, 18)">
      <path
        d="M 0 0 L 0 26 L -12 26"
        fill="none"
        stroke={darkColor}
        stroke-width="4.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>

    <!-- Right leg (front) -->
    <g id="char-leg-r" transform="translate(10, 18)">
      <path
        d="M 0 0 L 0 26 L 13 26"
        fill="none"
        stroke={character.color}
        stroke-width="4.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>

    <!-- Left arm -->
    <g id="char-arm-l" transform="translate(-25, -4)">
      <path
        d="M 0 0 Q -18 -6 -24 -22"
        fill="none"
        stroke={darkColor}
        stroke-width="4.5"
        stroke-linecap="round"
      />
    </g>

    <!-- Customizable Bean Body -->
    <g id="char-body">
      {#if character.shape === 'fluffy'}
        <path
          d="M 0 -46 C 14 -50, 22 -42, 28 -30 C 38 -24, 38 -10, 33 2 C 38 14, 30 28, 18 30 C 8 36, -8 36, -18 30 C -30 28, -38 14, -33 2 C -38 -10, -38 -24, -28 -30 C -22 -42, -14 -50, 0 -46 Z"
          fill={character.color}
        />
      {:else if character.shape === 'pill'}
        <rect x="-28" y="-44" width="56" height="76" rx="28" fill={character.color} />
      {:else}
        <path
          d="M 0 -46 C 23 -46, 31 -22, 31 2 C 31 24, 18 32, 0 32 C -18 32, -31 24, -31 2 C -31 -22, -23 -46, 0 -46 Z"
          fill={character.color}
        />
        <path
          d="M -25 -12 C -29 2, -26 24, -4 31 C -18 30, -31 22, -31 2 C -31 -12, -28 -25, -21 -34 C -24 -26, -24 -19, -25 -12 Z"
          fill={darkColor}
          opacity="0.45"
        />
      {/if}

      <!-- Chosen Accessory -->
      {#if character.accessory === 'crown'}
        <g transform="translate(0, -43)">
          <path
            d="M -20 4 L -24 -16 L -10 -6 L 0 -22 L 10 -6 L 24 -16 L 20 4 Z"
            fill="#F7C143"
            stroke="#C98A1C"
            stroke-width="2"
            stroke-linejoin="round"
          />
          <rect x="-20" y="0" width="40" height="7" rx="3" fill="#E5A924" />
          <circle cx="-24" cy="-17" r="3" fill="#FFE680" />
          <circle cx="0" cy="-23" r="3.5" fill="#FFE680" />
          <circle cx="24" cy="-17" r="3" fill="#FFE680" />
          <circle cx="0" cy="-4" r="3.2" fill="#E63946" />
          <circle cx="-11" cy="-2" r="2.3" fill="#2EA8E6" />
          <circle cx="11" cy="-2" r="2.3" fill="#06D6A0" />
        </g>
      {:else if character.accessory === 'flower'}
        <g transform="translate(12, -46) rotate(12)">
          <ellipse cx="-12" cy="8" rx="8" ry="4" transform="rotate(-24 -12 8)" fill="#2D9B5E" />
          <ellipse cx="12" cy="8" rx="8" ry="4" transform="rotate(24 12 8)" fill="#2D9B5E" />
          <circle cx="0" cy="-10" r="7.5" fill="#FF8FAB" />
          <circle cx="9.5" cy="-3" r="7.5" fill="#FF8FAB" />
          <circle cx="6" cy="8" r="7.5" fill="#FF8FAB" />
          <circle cx="-6" cy="8" r="7.5" fill="#FF8FAB" />
          <circle cx="-9.5" cy="-3" r="7.5" fill="#FF8FAB" />
          <circle cx="0" cy="0" r="6" fill="#FFD166" />
        </g>
      {:else if character.accessory === 'santa-hat'}
        <g transform="translate(0, -44) rotate(-6)">
          <path d="M -22 4 C -16 -22, 6 -28, 26 -10 C 16 -12, 8 -8, 16 4 Z" fill="#D9383A" />
          <rect x="-24" y="0" width="46" height="10" rx="5" fill="#FFFFFF" />
          <circle cx="27" cy="-9" r="6.5" fill="#FFFFFF" />
        </g>
      {:else if character.accessory === 'antlers'}
        <g stroke="#7D421F" stroke-width="4" stroke-linecap="round" fill="none">
          <path d="M -14 -42 L -22 -66 M -18 -54 L -29 -57 M -19 -56 L -12 -64" />
          <path d="M 14 -42 L 22 -66 M 18 -54 L 29 -57 M 19 -56 L 12 -64" />
        </g>
      {:else if character.accessory === 'beanie'}
        <g transform="translate(0, -40)">
          <path d="M -27 4 C -27 -18, 27 -18, 27 4 Z" fill="#8C6249" />
          <rect x="-28" y="-2" width="56" height="10" rx="5" fill="#FFFDF7" />
          <circle cx="0" cy="-16" r="6" fill="#FFFDF7" />
        </g>
      {:else if character.accessory === 'antennae'}
        <g stroke={darkColor} stroke-width="4" stroke-linecap="round">
          <line x1="-12" y1="-42" x2="-18" y2="-58" />
          <line x1="12" y1="-42" x2="18" y2="-58" />
        </g>
        <circle cx="-18" cy="-60" r="5.5" fill={character.color} />
        <circle cx="18" cy="-60" r="5.5" fill={character.color} />
      {/if}

      <!-- Face group -->
      <g id="char-face" transform="translate(4, -14)">
        <g id="char-eyes">
          <ellipse cx="-8" cy="-3" rx="3.8" ry="6" fill="#1A1A1A" />
          <ellipse cx="9" cy="-3" rx="3.8" ry="6" fill="#1A1A1A" />
          <circle cx="-6.8" cy="-5" r="1.2" fill="#FFFFFF" />
          <circle cx="10.2" cy="-5" r="1.2" fill="#FFFFFF" />
        </g>
        <path d="M -11 7 L 12 7 C 11 19, -10 19, -11 7 Z" fill="#1A1A1A" />
        <path d="M -4 14 Q 0.5 11 5 14 Q 0.5 17 -4 14 Z" fill="#E86B94" />
      </g>

      <!-- Astronaut Suit (retained for departure & space flight, removed once landed at North Pole!) -->
      <g id="char-astronaut-suit">
        <rect x="-29" y="10" width="58" height="8" rx="4" fill="#F7F5EE" />
        <rect x="-8" y="9" width="16" height="10" rx="3" fill="#F7C143" />
        <rect x="-28" y="-2" width="56" height="6" rx="3" fill="#F7F5EE" />
        <rect x="-25" y="1" width="50" height="3" rx="1.5" fill="#D9383A" />
        <circle cx="0" cy="-22" r="35" fill="#B8ECFF" opacity="0.24" />
        <circle cx="0" cy="-22" r="35" fill="none" stroke="#FFFFFF" stroke-width="2.5" opacity="0.78" />
        <path
          d="M -22 -36 A 26 26 0 0 1 -6 -48"
          fill="none"
          stroke="#FFFFFF"
          stroke-width="4"
          stroke-linecap="round"
          opacity="0.85"
        />
        <circle cx="-25" cy="-27" r="2.2" fill="#FFFFFF" opacity="0.85" />
      </g>
    </g>

    <!-- Right arm (front) -->
    <g id="char-arm-r" transform="translate(26, -2)">
      <path
        d="M 0 0 Q 17 -4 25 -20"
        fill="none"
        stroke={character.color}
        stroke-width="4.5"
        stroke-linecap="round"
      />
    </g>
  </g>
</g>
