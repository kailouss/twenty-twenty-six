<script lang="ts">
  // Flat-vector Christmas Sleigh pulled by 2 adorable reindeers (NO Santa Claus inside!).
  // Includes an empty seat where the bean astronaut hops in during Act 1,
  // animated reindeer legs, glowing Rudolph nose, and sparkling magic flight trail.
</script>

<!-- Sleigh + Reindeers assembly: centered around (560, 515) on the ground, facing RIGHT -->
<g id="sleigh-group" transform="translate(560, 515)">
  <g id="sleigh-rig">
    <!-- Magical golden stardust flight trail (visible during liftoff & space flight) -->
    <g id="sleigh-magic-trail" opacity="0">
      <path
        id="magic-ribbon-1"
        d="M -110 18 Q -180 8 -260 24 Q -320 34 -390 14"
        fill="none"
        stroke="#FFD166"
        stroke-width="8"
        stroke-linecap="round"
        opacity="0.7"
      />
      <path
        id="magic-ribbon-2"
        d="M -115 32 Q -195 44 -280 26 Q -345 14 -420 32"
        fill="none"
        stroke="#8CD6F7"
        stroke-width="5"
        stroke-linecap="round"
        opacity="0.6"
      />
      <circle class="magic-spark" cx="-145" cy="10" r="5.5" fill="#FFF6CC" />
      <circle class="magic-spark" cx="-195" cy="34" r="4.5" fill="#FFD166" />
      <circle class="magic-spark" cx="-248" cy="14" r="6" fill="#FF4D6D" />
      <circle class="magic-spark" cx="-300" cy="30" r="4" fill="#8CD6F7" />
      <circle class="magic-spark" cx="-355" cy="18" r="5" fill="#FFF6CC" />
    </g>

    <!-- Golden reins connecting sleigh to reindeers -->
    <path
      d="M 48 -14 Q 108 4 166 -18"
      fill="none"
      stroke="#F7C143"
      stroke-width="3.5"
      stroke-linecap="round"
    />
    <path
      d="M 48 -10 Q 145 12 256 -18"
      fill="none"
      stroke="#F7C143"
      stroke-width="3.5"
      stroke-linecap="round"
    />

    <!-- ======================== SLEIGH (LEFT SIDE) ======================== -->
    <g id="sleigh-body" transform="translate(-30, 0)">
      <!-- Ground shadow under sleigh -->
      <ellipse class="sleigh-shadow" cx="0" cy="54" rx="92" ry="10" fill="#9BB5A2" opacity="0.45" />

      <!-- Decorative gift bag in the back of sleigh (NO Santa) -->
      <g transform="translate(-44, -22)">
        <ellipse cx="0" cy="0" rx="26" ry="22" fill="#8C5332" />
        <rect x="-12" y="-24" width="24" height="8" rx="4" fill="#F7C143" />
        <!-- Little peeking gift box -->
        <rect x="6" y="-28" width="20" height="18" rx="3" fill="#06D6A0" transform="rotate(10)" />
        <rect x="13" y="-28" width="5" height="18" fill="#FFD166" transform="rotate(10)" />
      </g>

      <!-- Bean astronaut seated inside sleigh (hidden until boarding, shown in space, hidden on disembark) -->
      <g id="sleigh-rider" transform="translate(8, -22)" opacity="0">
        <!-- Bean body -->
        <path
          d="M 0 -24 C 16 -24, 22 -8, 22 8 C 22 22, 12 26, 0 26 C -12 26, -22 22, -22 8 C -22 -8, -16 -24, 0 -24 Z"
          fill="#2EA8E6"
        />
        <!-- Astronaut suit collar -->
        <rect x="-20" y="6" width="40" height="5" rx="2.5" fill="#F7F5EE" />
        <rect x="-18" y="8" width="36" height="2.5" rx="1.2" fill="#D9383A" />
        <!-- Happy face facing right -->
        <ellipse cx="-2" cy="-6" rx="2.8" ry="4.5" fill="#1A1A1A" />
        <ellipse cx="9" cy="-6" rx="2.8" ry="4.5" fill="#1A1A1A" />
        <circle cx="-1" cy="-7.5" r="0.9" fill="#FFFFFF" />
        <circle cx="10" cy="-7.5" r="0.9" fill="#FFFFFF" />
        <path d="M -4 2 L 11 2 C 10 10, -3 10, -4 2 Z" fill="#1A1A1A" />
        <!-- Clear bubble space helmet -->
        <circle cx="0" cy="-8" r="25" fill="#B8ECFF" opacity="0.26" />
        <circle cx="0" cy="-8" r="25" fill="none" stroke="#FFFFFF" stroke-width="2.2" opacity="0.82" />
        <path
          d="M -15 -18 A 18 18 0 0 1 -3 -26"
          fill="none"
          stroke="#FFFFFF"
          stroke-width="3"
          stroke-linecap="round"
          opacity="0.85"
        />
        <!-- Little cheering arm -->
        <path d="M 18 4 Q 30 -6 34 -18" fill="none" stroke="#2EA8E6" stroke-width="4" stroke-linecap="round" />
      </g>

      <!-- Sleigh main curved crimson body -->
      <path
        d="M -84 -32 C -76 -12, -52 2, -24 2 L 26 2 C 48 2, 68 -14, 78 -36 C 84 -48, 96 -42, 92 -28 C 84 4, 62 34, 24 34 L -56 34 C -78 34, -92 14, -90 -16 C -90 -26, -88 -32, -84 -32 Z"
        fill="#D9383A"
      />
      <!-- Darker crimson lower panel for crisp flat shading -->
      <path
        d="M -86 6 C -76 24, -62 34, -44 34 L 24 34 C 52 34, 72 16, 82 -6 C 64 12, 42 18, 16 18 L -52 18 C -68 18, -78 13, -86 6 Z"
        fill="#B52729"
      />
      <!-- Gold trim stripe along top edge -->
      <path
        d="M -84 -32 C -76 -12, -52 2, -24 2 L 26 2 C 48 2, 68 -14, 78 -36"
        fill="none"
        stroke="#F7C143"
        stroke-width="6"
        stroke-linecap="round"
      />
      <!-- Gold scroll ornament on side -->
      <circle cx="-12" cy="16" r="6" fill="none" stroke="#F7C143" stroke-width="3" />
      <path d="M -38 16 L -20 16 M -4 16 L 26 16" stroke="#F7C143" stroke-width="3" stroke-linecap="round" />

      <!-- Golden sled runners & struts -->
      <path
        d="M -78 48 L 62 48 C 84 48, 98 34, 98 18 C 98 10, 90 8, 86 14"
        fill="none"
        stroke="#F7C143"
        stroke-width="6.5"
        stroke-linecap="round"
      />
      <line x1="-46" y1="32" x2="-46" y2="48" stroke="#E0A526" stroke-width="5" stroke-linecap="round" />
      <line x1="26" y1="32" x2="26" y2="48" stroke="#E0A526" stroke-width="5" stroke-linecap="round" />
    </g>

    <!-- ======================== BACK REINDEER ======================== -->
    <g id="reindeer-back" transform="translate(168, 6)">
      <ellipse class="sleigh-shadow" cx="0" cy="48" rx="36" ry="7" fill="#9BB5A2" opacity="0.4" />
      <!-- Back legs -->
      <g class="reindeer-leg-b" transform="translate(-16, 12)">
        <path d="M 0 0 L -6 32 L 2 32" fill="none" stroke="#8C5630" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
      </g>
      <g class="reindeer-leg-f" transform="translate(16, 12)">
        <path d="M 0 0 L 8 32 L 16 32" fill="none" stroke="#A66A3E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
      </g>
      <!-- Tail -->
      <ellipse cx="-28" cy="-2" rx="6" ry="4" fill="#E8C9A9" transform="rotate(-25 -28 -2)" />
      <!-- Plump flat-vector reindeer body -->
      <rect x="-26" y="-12" width="52" height="28" rx="14" fill="#A66A3E" />
      <!-- Festive red & gold harness strap -->
      <rect x="-4" y="-12" width="9" height="28" rx="3" fill="#D9383A" />
      <circle cx="0.5" cy="2" r="3" fill="#F7C143" />
      <!-- Neck & head -->
      <path d="M 14 -6 L 26 -28 L 40 -22 L 28 2 Z" fill="#A66A3E" />
      <ellipse cx="36" cy="-28" rx="15" ry="11" fill="#B57647" />
      <!-- Cute ear -->
      <ellipse cx="24" cy="-35" rx="6" ry="3.5" fill="#8C5630" transform="rotate(-30 24 -35)" />
      <!-- Antlers -->
      <path d="M 28 -38 L 22 -56 M 25 -47 L 16 -50 M 34 -38 L 38 -56 M 36 -48 L 45 -51" fill="none" stroke="#6E4021" stroke-width="3.2" stroke-linecap="round" />
      <!-- Eye & nose -->
      <ellipse cx="38" cy="-30" rx="2.4" ry="3.6" fill="#1A1A1A" />
      <circle cx="50" cy="-28" r="3.8" fill="#3B2314" />
    </g>

    <!-- ======================== LEAD REINDEER (RUDOLPH) ======================== -->
    <g id="reindeer-lead" transform="translate(260, 4)">
      <ellipse class="sleigh-shadow" cx="0" cy="50" rx="38" ry="7" fill="#9BB5A2" opacity="0.4" />
      <!-- Legs -->
      <g class="reindeer-leg-b" transform="translate(-16, 12)">
        <path d="M 0 0 L -8 34 L 0 34" fill="none" stroke="#8C5630" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
      </g>
      <g class="reindeer-leg-f" transform="translate(16, 12)">
        <path d="M 0 0 L 10 34 L 18 34" fill="none" stroke="#B57647" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
      </g>
      <!-- Tail -->
      <ellipse cx="-28" cy="-2" rx="6" ry="4" fill="#E8C9A9" transform="rotate(-25 -28 -2)" />
      <!-- Body -->
      <rect x="-26" y="-12" width="54" height="28" rx="14" fill="#B57647" />
      <!-- Festive red & gold harness with jingle bell -->
      <rect x="-2" y="-12" width="9" height="28" rx="3" fill="#D9383A" />
      <circle cx="2.5" cy="2" r="3.2" fill="#F7C143" />
      <!-- Neck & head -->
      <path d="M 16 -6 L 28 -30 L 42 -24 L 30 2 Z" fill="#B57647" />
      <ellipse cx="38" cy="-30" rx="16" ry="11.5" fill="#C48454" />
      <!-- Ear -->
      <ellipse cx="25" cy="-37" rx="6" ry="3.5" fill="#8C5630" transform="rotate(-30 25 -37)" />
      <!-- Antlers -->
      <path d="M 30 -40 L 24 -58 M 27 -49 L 18 -52 M 36 -40 L 40 -58 M 38 -50 L 47 -53" fill="none" stroke="#6E4021" stroke-width="3.2" stroke-linecap="round" />
      <!-- Eye -->
      <ellipse cx="40" cy="-32" rx="2.5" ry="3.8" fill="#1A1A1A" />
      <!-- Glowing red Rudolph nose! -->
      <circle id="rudolph-glow" cx="54" cy="-30" r="10" fill="#FF4D6D" opacity="0.35" />
      <circle cx="54" cy="-30" r="4.8" fill="#FF3355" />
      <circle cx="52.5" cy="-31.5" r="1.4" fill="#FFFFFF" opacity="0.85" />
    </g>
  </g>
</g>
