<script lang="ts">
  import type { DecorationTemplate } from '../lib/decorations';

  interface Props {
    template: DecorationTemplate;
    size?: number;
    interactive?: boolean;
    onPartClick?: (partIndex: number) => void;
  }

  let { template, size = 64, interactive = false, onPartClick }: Props = $props();
</script>

<svg
  viewBox="0 0 100 100"
  width={size}
  height={size}
  class="deco-svg"
  class:interactive
>
  {#each template.parts as part, idx (part.id)}
    {#if part.tag === 'path'}
      <path
        d={String(part.attrs.d)}
        fill={part.fill}
        stroke="#2B2627"
        stroke-width="2.8"
        stroke-linejoin="round"
        stroke-linecap="round"
        class="deco-part"
        onclick={(e) => {
          if (interactive) {
            e.stopPropagation();
            onPartClick?.(idx);
          }
        }}
      />
    {:else if part.tag === 'circle'}
      <circle
        cx={part.attrs.cx}
        cy={part.attrs.cy}
        r={part.attrs.r}
        fill={part.fill}
        stroke="#2B2627"
        stroke-width="2.8"
        class="deco-part"
        onclick={(e) => {
          if (interactive) {
            e.stopPropagation();
            onPartClick?.(idx);
          }
        }}
      />
    {:else if part.tag === 'rect'}
      <rect
        x={part.attrs.x}
        y={part.attrs.y}
        width={part.attrs.width}
        height={part.attrs.height}
        rx={part.attrs.rx ?? 0}
        fill={part.fill}
        stroke="#2B2627"
        stroke-width="2.8"
        stroke-linejoin="round"
        class="deco-part"
        onclick={(e) => {
          if (interactive) {
            e.stopPropagation();
            onPartClick?.(idx);
          }
        }}
      />
    {:else if part.tag === 'ellipse'}
      <ellipse
        cx={part.attrs.cx}
        cy={part.attrs.cy}
        rx={part.attrs.rx}
        ry={part.attrs.ry}
        fill={part.fill}
        stroke="#2B2627"
        stroke-width="2.8"
        class="deco-part"
        onclick={(e) => {
          if (interactive) {
            e.stopPropagation();
            onPartClick?.(idx);
          }
        }}
      />
    {:else if part.tag === 'polygon'}
      <polygon
        points={String(part.attrs.points)}
        fill={part.fill}
        stroke="#2B2627"
        stroke-width="2.8"
        stroke-linejoin="round"
        class="deco-part"
        onclick={(e) => {
          if (interactive) {
            e.stopPropagation();
            onPartClick?.(idx);
          }
        }}
      />
    {/if}
  {/each}

  <!-- Freehand brush strokes painted on top of the decoration -->
  {#each template.brushStrokes as stroke}
    <path
      d={stroke.d}
      fill="none"
      stroke={stroke.color}
      stroke-width={stroke.width}
      stroke-linecap="round"
      stroke-linejoin="round"
      pointer-events="none"
    />
  {/each}
</svg>

<style>
  .deco-svg {
    display: block;
    overflow: visible;
    user-select: none;
  }

  .deco-svg.interactive .deco-part {
    cursor: pointer;
    transition: filter 0.12s ease;
  }

  .deco-svg.interactive .deco-part:hover {
    filter: brightness(1.08);
  }
</style>
