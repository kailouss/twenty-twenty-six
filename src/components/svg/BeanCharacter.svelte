<script lang="ts">
  // Flat-vector bean character inspired by the reference illustration.
  // Wears a full astronaut suit (helmet, collar, spacesuit belt) during departure & space flight,
  // which is cleanly removed once landed at the North Pole!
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
        stroke="#2290C9"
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
        stroke="#2EA8E6"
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
        stroke="#2290C9"
        stroke-width="4.5"
        stroke-linecap="round"
      />
    </g>

    <!-- Bean/egg body -->
    <g id="char-body">
      <!-- Cute coral hair tuft (matches reference style, revealed clearly once helmet is removed) -->
      <path
        d="M -6 -44 Q -2 -58 4 -47 Q 10 -57 12 -43 Z"
        fill="#EB5E3C"
      />
      <!-- Main egg-shaped silhouette -->
      <path
        d="M 0 -46 C 23 -46, 31 -22, 31 2 C 31 24, 18 32, 0 32 C -18 32, -31 24, -31 2 C -31 -22, -23 -46, 0 -46 Z"
        fill="#2EA8E6"
      />
      <!-- Subtle flat shading on left/bottom curve -->
      <path
        d="M -25 -12 C -29 2, -26 24, -4 31 C -18 30, -31 22, -31 2 C -31 -12, -28 -25, -21 -34 C -24 -26, -24 -19, -25 -12 Z"
        fill="#2290C9"
        opacity="0.45"
      />
      <!-- Soft belly highlight -->
      <ellipse cx="10" cy="4" rx="11" ry="16" fill="#54BDF2" opacity="0.28" />

      <!-- Face group -->
      <g id="char-face" transform="translate(4, -14)">
        <g id="char-eyes">
          <ellipse cx="-8" cy="-3" rx="3.8" ry="6" fill="#1A1A1A" />
          <ellipse cx="9" cy="-3" rx="3.8" ry="6" fill="#1A1A1A" />
          <circle cx="-6.8" cy="-5" r="1.2" fill="#FFFFFF" />
          <circle cx="10.2" cy="-5" r="1.2" fill="#FFFFFF" />
        </g>
        <!-- Wide happy D-shaped smile -->
        <path
          d="M -11 7 L 12 7 C 11 19, -10 19, -11 7 Z"
          fill="#1A1A1A"
        />
        <path
          d="M -4 14 Q 0.5 11 5 14 Q 0.5 17 -4 14 Z"
          fill="#E86B94"
        />
      </g>

      <!-- Astronaut Suit (retained for departure & space flight, removed once landed at North Pole!) -->
      <g id="char-astronaut-suit">
        <!-- Spacesuit torso belt & chest pack -->
        <rect x="-29" y="10" width="58" height="8" rx="4" fill="#F7F5EE" />
        <rect x="-8" y="9" width="16" height="10" rx="3" fill="#F7C143" />
        <!-- Helmet collar ring -->
        <rect x="-28" y="-2" width="56" height="6" rx="3" fill="#F7F5EE" />
        <rect x="-25" y="1" width="50" height="3" rx="1.5" fill="#D9383A" />
        <!-- Clear bubble space helmet -->
        <circle cx="0" cy="-22" r="35" fill="#B8ECFF" opacity="0.24" />
        <circle
          cx="0"
          cy="-22"
          r="35"
          fill="none"
          stroke="#FFFFFF"
          stroke-width="2.5"
          opacity="0.78"
        />
        <!-- Crisp specular highlight arc -->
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
        stroke="#2EA8E6"
        stroke-width="4.5"
        stroke-linecap="round"
      />
    </g>
  </g>
</g>
