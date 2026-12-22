<script lang="ts">
  import { WRAPPED_MONTHS } from '../../lib/wrappedMonths';

  // Horizontal speed-blur streaks that flash across the viewport on each month transition
  const burstLines = [
    { y: 68, w: 340, x: 960, color: '#FFFFFF', opacity: 0.7 },
    { y: 142, w: 480, x: 780, color: '#8CD6F7', opacity: 0.65 },
    { y: 215, w: 420, x: 900, color: '#FFD166', opacity: 0.6 },
    { y: 298, w: 560, x: 720, color: '#FFFFFF', opacity: 0.75 },
    { y: 382, w: 450, x: 860, color: '#FF4D6D', opacity: 0.55 },
    { y: 465, w: 520, x: 760, color: '#8CD6F7', opacity: 0.65 },
    { y: 548, w: 390, x: 920, color: '#FFD166', opacity: 0.6 },
    { y: 632, w: 460, x: 820, color: '#FFFFFF', opacity: 0.7 },
  ];
</script>

<!-- Directional horizontal motion blur filter for Wrapped speed transitions -->
<defs>
  <filter id="wrapped-motion-blur" x="-35%" y="-15%" width="170%" height="130%">
    <feGaussianBlur id="wrapped-blur-node" in="SourceGraphic" stdDeviation="0 0" />
  </filter>

  <clipPath id="wrapped-photo-clip">
    <rect x="-288" y="-186" width="576" height="372" rx="18" />
  </clipPath>
</defs>

<!-- Wrapped 12-Month Space Showcase Overlay -->
<g id="wrapped-showcase" opacity="0" pointer-events="none">
  <!-- High-velocity speed-lines burst during month transitions -->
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
  <g id="wrapped-progress-bar" transform="translate(640, 44)">
    <rect x="-252" y="-12" width="504" height="24" rx="12" fill="#0B1026" opacity="0.65" />
    {#each WRAPPED_MONTHS as m, i}
      <rect
        id={`wrapped-dot-${i}`}
        x={-236 + i * 40}
        y="-4"
        width="32"
        height="8"
        rx="4"
        fill="#FFFFFF"
        opacity="0.25"
      />
    {/each}
  </g>

  <!-- Center-right Photo Stage (leaves room on bottom-left for zoomed-in astronaut bean!) -->
  <g id="wrapped-stage" transform="translate(740, 368)">
    {#each WRAPPED_MONTHS as m, i}
      <g id={`wrapped-card-${i}`} class="wrapped-card" opacity="0">
        <!-- Soft festive drop shadow -->
        <rect x="-306" y="-204" width="628" height="456" rx="28" fill="#080B1A" opacity="0.45" />
        <!-- Crisp Polaroid / Wrapped card frame -->
        <rect x="-312" y="-212" width="624" height="448" rx="26" fill="#FFFFFF" />
        <!-- Subtle top accent bar -->
        <rect x="-312" y="-212" width="624" height="14" rx="6" fill={m.accent} />

        <!-- Photo viewport with clipped placeholder image -->
        <g clip-path="url(#wrapped-photo-clip)">
          <rect x="-288" y="-186" width="576" height="372" fill="#EEF2F6" />
          <image
            href={m.image}
            x="-288"
            y="-186"
            width="576"
            height="372"
            preserveAspectRatio="xMidYMid meet"
          />
        </g>

        <!-- Month + Year Wrapped footer caption -->
        <rect x="-288" y="196" width="166" height="28" rx="14" fill={m.accent} />
        <text
          x="-205"
          y="215"
          text-anchor="middle"
          fill="#FFFFFF"
          font-size="14"
          font-weight="800"
          letter-spacing="1.4"
        >
          {m.month}
        </text>
        <text
          x="284"
          y="216"
          text-anchor="end"
          fill="#141834"
          font-size="16"
          font-weight="800"
          letter-spacing="1.2"
          opacity="0.72"
        >
          {m.year} · {String(i + 1).padStart(2, '0')} / 12
        </text>
      </g>
    {/each}
  </g>

  <!-- Zoomed-in Astronaut Bean Head / Cameo in foreground bottom-left so character stays clearly visible! -->
  <g id="wrapped-bean-cam" transform="translate(188, 535)" opacity="0">
    <!-- Circular glowing space-cam badge behind zoomed-in astronaut head -->
    <circle cx="0" cy="0" r="112" fill="#18234D" opacity="0.88" />
    <circle cx="0" cy="0" r="112" fill="none" stroke="#8CD6F7" stroke-width="5" opacity="0.7" />
    <circle cx="0" cy="0" r="102" fill="#1E2C61" />

    <!-- Zoomed-in cheerful blue bean astronaut head & shoulders inside bubble helmet -->
    <g id="wrapped-bean-head" transform="translate(0, 12)">
      <!-- Bean body & shoulders -->
      <path
        d="M 0 -64 C 38 -64, 52 -26, 52 14 C 52 46, 30 62, 0 62 C -30 62, -52 46, -52 14 C -52 -26, -38 -64, 0 -64 Z"
        fill="#2EA8E6"
      />
      <path
        d="M -42 -18 C -48 6, -42 42, -6 58 C -30 56, -52 42, -52 14 C -52 -12, -46 -36, -34 -50 Z"
        fill="#2290C9"
        opacity="0.45"
      />
      <!-- Spacesuit collar -->
      <rect x="-48" y="14" width="96" height="11" rx="5.5" fill="#F7F5EE" />
      <rect x="-44" y="19" width="88" height="5" rx="2.5" fill="#D9383A" />

      <!-- Happy face looking slightly right toward the photos -->
      <g transform="translate(8, -20)">
        <ellipse cx="-14" cy="-5" rx="6.2" ry="10" fill="#1A1A1A" />
        <ellipse cx="16" cy="-5" rx="6.2" ry="10" fill="#1A1A1A" />
        <circle cx="-12" cy="-8.5" r="2" fill="#FFFFFF" />
        <circle cx="18" cy="-8.5" r="2" fill="#FFFFFF" />
        <path d="M -18 11 L 20 11 C 18 30, -16 30, -18 11 Z" fill="#1A1A1A" />
        <path d="M -6 22 Q 1 17 8 22 Q 1 27 -6 22 Z" fill="#E86B94" />
      </g>

      <!-- Translucent astronaut bubble helmet -->
      <circle cx="0" cy="-24" r="64" fill="#B8ECFF" opacity="0.22" />
      <circle cx="0" cy="-24" r="64" fill="none" stroke="#FFFFFF" stroke-width="4" opacity="0.82" />
      <path
        d="M -40 -48 A 46 46 0 0 1 -10 -70"
        fill="none"
        stroke="#FFFFFF"
        stroke-width="6"
        stroke-linecap="round"
        opacity="0.86"
      />
      <circle cx="-46" cy="-32" r="3.5" fill="#FFFFFF" opacity="0.86" />
    </g>
  </g>
</g>
