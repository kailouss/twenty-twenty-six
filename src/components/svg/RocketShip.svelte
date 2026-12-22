<script lang="ts">
  // Flat-vector retro rocket ship with sliding hatch, porthole bean passenger,
  // multi-layer animated exhaust flame, trailing sparkles, and launch smoke puffs.
</script>

<!-- Launch smoke puffs (positioned at launchpad base under rocket nozzle) -->
<g id="smoke-puffs" transform="translate(560, 565)" opacity="0">
  <circle class="smoke-puff" cx="-64" cy="4" r="24" fill="#FFFFFF" />
  <circle class="smoke-puff" cx="-32" cy="-8" r="30" fill="#F1F5F9" />
  <circle class="smoke-puff" cx="0" cy="-14" r="34" fill="#FFFFFF" />
  <circle class="smoke-puff" cx="34" cy="-6" r="29" fill="#E9EFF5" />
  <circle class="smoke-puff" cx="66" cy="5" r="23" fill="#FFFFFF" />
  <circle class="smoke-puff" cx="-16" cy="10" r="22" fill="#E2E8F0" />
  <circle class="smoke-puff" cx="22" cy="12" r="24" fill="#F8FAFC" />
</g>

<!-- Rocket assembly: centered at (560, 410) when upright on the launchpad -->
<g id="rocket-group" transform="translate(560, 410)">
  <!-- Inner shake/bob wrapper so rumble & flight bob never conflict with world position -->
  <g id="rocket-body-rig">
    <!-- Multi-layer flat-vector exhaust flame (extends downward in local space -> leftward when rotated 90deg) -->
    <g id="rocket-flame" transform="translate(0, 140)" opacity="0">
      <!-- Outer coral-orange flame -->
      <path
        id="flame-outer"
        d="M -24 0 C -30 42, -16 96, 0 132 C 16 96, 30 42, 24 0 Z"
        fill="#EB5E3C"
      />
      <!-- Middle golden flame -->
      <path
        id="flame-mid"
        d="M -16 0 C -20 32, -10 72, 0 98 C 10 72, 20 32, 16 0 Z"
        fill="#F7C143"
      />
      <!-- Inner hot cream core -->
      <path
        id="flame-inner"
        d="M -9 0 C -11 20, -5 44, 0 60 C 5 44, 11 20, 9 0 Z"
        fill="#FFF6CC"
      />
      <!-- Cute flat trailing exhaust circles -->
      <circle class="exhaust-dot" cx="-10" cy="148" r="7" fill="#F7C143" opacity="0.85" />
      <circle class="exhaust-dot" cx="8" cy="172" r="5" fill="#EB5E3C" opacity="0.75" />
      <circle class="exhaust-dot" cx="-4" cy="198" r="4" fill="#FFF6CC" opacity="0.7" />
    </g>

    <!-- Thruster nozzle -->
    <path d="M -24 114 L 24 114 L 32 140 L -32 140 Z" fill="#433E3F" />
    <rect x="-34" y="136" width="68" height="7" rx="3.5" fill="#595355" />

    <!-- Left & Right swept fins -->
    <path
      d="M -46 42 C -76 66, -84 102, -82 134 C -66 122, -52 116, -38 114 Z"
      fill="#EB5E3C"
    />
    <path
      d="M 46 42 C 76 66, 84 102, 82 134 C 66 122, 52 116, 38 114 Z"
      fill="#D14828"
    />

    <!-- Main fuselage -->
    <path
      d="M 0 -142 C 36 -108, 52 -46, 52 34 C 52 78, 44 104, 34 118 L -34 118 C -44 104, -52 78, -52 34 C -52 -46, -36 -108, 0 -142 Z"
      fill="#F7F5EE"
    />
    <!-- Flat right-side fuselage shading -->
    <path
      d="M 0 -142 C 36 -108, 52 -46, 52 34 C 52 78, 44 104, 34 118 L 6 118 C 18 96, 24 68, 24 34 C 24 -42, 16 -102, 0 -142 Z"
      fill="#E5E1D5"
    />

    <!-- Coral nose cone -->
    <clipPath id="fuselage-clip">
      <path
        d="M 0 -142 C 36 -108, 52 -46, 52 34 C 52 78, 44 104, 34 118 L -34 118 C -44 104, -52 78, -52 34 C -52 -46, -36 -108, 0 -142 Z"
      />
    </clipPath>
    <g clip-path="url(#fuselage-clip)">
      <!-- Nose cone color block -->
      <rect x="-60" y="-148" width="120" height="72" fill="#EB5E3C" />
      <rect x="4" y="-148" width="60" height="72" fill="#D14828" />
      <!-- Decorative mint & yellow racing stripes -->
      <rect x="-60" y="-76" width="120" height="9" fill="#F7C143" />
      <rect x="-60" y="96" width="120" height="10" fill="#6CC4A1" />
    </g>

    <!-- Boarding hatch (lower left side of fuselage) -->
    <g id="rocket-hatch-frame" transform="translate(-14, 52)">
      <!-- Dark interior doorway visible when hatch slides open -->
      <rect x="-15" y="-22" width="30" height="44" rx="14" fill="#232B42" />
      <!-- Sliding hatch door -->
      <g id="rocket-hatch">
        <rect x="-15" y="-22" width="30" height="44" rx="14" fill="#DCE2E8" />
        <rect x="-11" y="-18" width="22" height="36" rx="11" fill="#ECEAE2" />
        <circle cx="6" cy="0" r="3" fill="#EB5E3C" />
      </g>
    </g>

    <!-- Round porthole window with smiling bean character inside -->
    <g id="rocket-porthole" transform="translate(0, -18)">
      <!-- Outer metallic frame -->
      <circle cx="0" cy="0" r="32" fill="#433E3F" />
      <circle cx="0" cy="0" r="25" fill="#8CD6F7" />

      <clipPath id="porthole-clip">
        <circle cx="0" cy="0" r="24" />
      </clipPath>

      <!-- Mini bean astronaut peeking out happily after boarding -->
      <g clip-path="url(#porthole-clip)">
        <g id="porthole-bean" transform="translate(0, 22)" opacity="0">
          <!-- Cute hair tuft -->
          <path d="M -4 -22 Q 0 -30 4 -23 Q 8 -29 9 -21 Z" fill="#EB5E3C" />
          <!-- Bean head -->
          <ellipse cx="0" cy="0" rx="18" ry="23" fill="#2EA8E6" />
          <!-- Eyes -->
          <ellipse cx="-6" cy="-5" rx="2.5" ry="4" fill="#1A1A1A" />
          <ellipse cx="6" cy="-5" rx="2.5" ry="4" fill="#1A1A1A" />
          <circle cx="-5" cy="-6.4" r="0.9" fill="#FFFFFF" />
          <circle cx="7" cy="-6.4" r="0.9" fill="#FFFFFF" />
          <!-- D-smile -->
          <path d="M -7 2 L 7 2 C 6.5 10, -6.5 10, -7 2 Z" fill="#1A1A1A" />
          <path d="M -2.5 6.8 Q 0 5 2.5 6.8 Q 0 8.8 -2.5 6.8 Z" fill="#E86B94" />
        </g>
      </g>

      <!-- Porthole glass sheen -->
      <path
        d="M -15 -12 A 19 19 0 0 1 8 -18"
        fill="none"
        stroke="#FFFFFF"
        stroke-width="3.5"
        stroke-linecap="round"
        opacity="0.7"
      />
      <!-- Porthole rivets -->
      <circle cx="0" cy="-28.5" r="1.8" fill="#8E9AA6" />
      <circle cx="28.5" cy="0" r="1.8" fill="#8E9AA6" />
      <circle cx="0" cy="28.5" r="1.8" fill="#8E9AA6" />
      <circle cx="-28.5" cy="0" r="1.8" fill="#8E9AA6" />
    </g>

    <!-- Center vertical stabilizer fin -->
    <path d="M 0 60 C 8 80, 10 106, 6 126 L -6 126 C -10 106, -8 80, 0 60 Z" fill="#EB5E3C" />
  </g>
</g>
