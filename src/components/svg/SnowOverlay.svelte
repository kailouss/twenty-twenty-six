<script lang="ts">
  // Foreground multi-depth falling snow layer for the North Pole snowy night scene.
  const snowflakes = Array.from({ length: 64 }, (_, i) => ({
    x: ((i * 79 + 37) % 1260) + 10,
    y: -20 - (i % 10) * 18,
    r: 2.0 + (i % 4) * 1.15,
    opacity: 0.52 + (i % 3) * 0.2,
    drift: (i % 2 === 0 ? 1 : -1) * (26 + (i % 5) * 11),
    duration: 4.0 + (i % 5) * 0.95,
    delay: ((i * 0.37) % 4.5),
  }));
</script>

<g id="snow-layer" opacity="0" pointer-events="none">
  {#each snowflakes as flake}
    <circle
      class="snowflake"
      cx={flake.x}
      cy={flake.y}
      r={flake.r}
      fill="#FFFFFF"
      opacity={flake.opacity}
      data-drift={flake.drift}
      data-duration={flake.duration}
      data-delay={flake.delay}
    />
  {/each}
</g>
