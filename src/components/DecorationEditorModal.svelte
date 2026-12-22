<script lang="ts">
  import {
    PAINT_PALETTE,
    type BrushStroke,
    type DecorationPart,
    type DecorationTemplate,
  } from '../lib/decorations';

  interface Props {
    sourceTemplate: DecorationTemplate;
    onSaveCopy: (editedCopy: DecorationTemplate) => void;
    onClose: () => void;
  }

  let { sourceTemplate, onSaveCopy, onClose }: Props = $props();

  // Working editable clone so original stays untouched
  let draftParts = $state<DecorationPart[]>([]);
  let draftStrokes = $state<BrushStroke[]>([]);
  let customName = $state('');

  // Sync draft state whenever sourceTemplate opens
  $effect(() => {
    draftParts = sourceTemplate.parts.map((p) => ({ ...p, attrs: { ...p.attrs } }));
    draftStrokes = sourceTemplate.brushStrokes.map((s) => ({ ...s }));
    customName = `${sourceTemplate.name} (Custom)`;
  });

  let activeTool = $state<'bucket' | 'brush'>('bucket');
  let activeColor = $state('#D9383A');
  let brushSize = $state(6);

  let isDrawing = $state(false);
  let currentPath = $state('');
  let canvasEl: SVGSVGElement | undefined = $state();

  function handlePartClick(index: number) {
    if (activeTool !== 'bucket') return;
    draftParts = draftParts.map((p, i) => (i === index ? { ...p, fill: activeColor } : p));
  }

  function toSvgPoint(e: PointerEvent): { x: number; y: number } {
    if (!canvasEl) return { x: 50, y: 50 };
    const rect = canvasEl.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
  }

  function handlePointerDown(e: PointerEvent) {
    if (activeTool !== 'brush') return;
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    const pt = toSvgPoint(e);
    isDrawing = true;
    currentPath = `M ${pt.x} ${pt.y}`;
  }

  function handlePointerMove(e: PointerEvent) {
    if (!isDrawing || activeTool !== 'brush') return;
    const pt = toSvgPoint(e);
    currentPath = `${currentPath} L ${pt.x} ${pt.y}`;
  }

  function handlePointerUp() {
    if (!isDrawing) return;
    isDrawing = false;
    if (currentPath) {
      draftStrokes = [...draftStrokes, { d: currentPath, color: activeColor, width: brushSize }];
      currentPath = '';
    }
  }

  function handleUndoStroke() {
    draftStrokes = draftStrokes.slice(0, -1);
  }

  function handleClearBrush() {
    draftStrokes = [];
  }

  function handleSave() {
    const newCopy: DecorationTemplate = {
      id: `${sourceTemplate.id}-custom-${Date.now()}`,
      name: customName.trim() || `${sourceTemplate.name} (Custom)`,
      defaultSize: sourceTemplate.defaultSize,
      parts: draftParts.map((p) => ({ ...p, attrs: { ...p.attrs } })),
      brushStrokes: draftStrokes.map((s) => ({ ...s })),
      isCustomCopy: true,
    };
    onSaveCopy(newCopy);
  }
</script>

<!-- High z-index modal overlay -->
<div class="modal-backdrop" role="dialog" aria-modal="true" aria-label={`Edit ${sourceTemplate.name}`}>
  <div class="modal-card">
    <div class="modal-header">
      <div>
        <h2>Customize Decoration</h2>
        <p class="hint">
          {#if activeTool === 'bucket'}
            Click any outlined section to fill it with color.
          {:else}
            Drag across the item to paint freely with the brush.
          {/if}
        </p>
      </div>
      <button class="close-btn" onclick={onClose} aria-label="Close editor">✕</button>
    </div>

    <div class="modal-body">
      <!-- Interactive Paint Canvas -->
      <div class="canvas-panel">
        <svg
          bind:this={canvasEl}
          viewBox="0 0 100 100"
          class={['editor-svg', { 'brush-cursor': activeTool === 'brush', 'bucket-cursor': activeTool === 'bucket' }]}
          onpointerdown={handlePointerDown}
          onpointermove={handlePointerMove}
          onpointerup={handlePointerUp}
          onpointercancel={handlePointerUp}
        >
          {#each draftParts as part, idx (part.id)}
            {#if part.tag === 'path'}
              <path
                d={String(part.attrs.d)}
                fill={part.fill}
                stroke="#2B2627"
                stroke-width="2.4"
                stroke-linejoin="round"
                stroke-linecap="round"
                class="editable-region"
                onclick={() => handlePartClick(idx)}
              />
            {:else if part.tag === 'circle'}
              <circle
                cx={part.attrs.cx}
                cy={part.attrs.cy}
                r={part.attrs.r}
                fill={part.fill}
                stroke="#2B2627"
                stroke-width="2.4"
                class="editable-region"
                onclick={() => handlePartClick(idx)}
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
                stroke-width="2.4"
                stroke-linejoin="round"
                class="editable-region"
                onclick={() => handlePartClick(idx)}
              />
            {:else if part.tag === 'ellipse'}
              <ellipse
                cx={part.attrs.cx}
                cy={part.attrs.cy}
                rx={part.attrs.rx}
                ry={part.attrs.ry}
                fill={part.fill}
                stroke="#2B2627"
                stroke-width="2.4"
                class="editable-region"
                onclick={() => handlePartClick(idx)}
              />
            {:else if part.tag === 'polygon'}
              <polygon
                points={String(part.attrs.points)}
                fill={part.fill}
                stroke="#2B2627"
                stroke-width="2.4"
                stroke-linejoin="round"
                class="editable-region"
                onclick={() => handlePartClick(idx)}
              />
            {/if}
          {/each}

          <!-- Saved brush strokes -->
          {#each draftStrokes as stroke}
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

          <!-- Active live stroke -->
          {#if currentPath}
            <path
              d={currentPath}
              fill="none"
              stroke={activeColor}
              stroke-width={brushSize}
              stroke-linecap="round"
              stroke-linejoin="round"
              pointer-events="none"
            />
          {/if}
        </svg>
      </div>

      <!-- Tool & Color Controls -->
      <div class="tools-panel">
        <div class="field-group">
          <label class="field-label" for="deco-name">Item Copy Name</label>
          <input id="deco-name" class="name-input" type="text" bind:value={customName} />
        </div>

        <div class="field-group">
          <span class="field-label">Tool</span>
          <div class="tool-toggle">
            <button
              class={['tool-btn', { active: activeTool === 'bucket' }]}
              onclick={() => (activeTool = 'bucket')}
            >
              🪣 Bucket Paint
            </button>
            <button
              class={['tool-btn', { active: activeTool === 'brush' }]}
              onclick={() => (activeTool = 'brush')}
            >
              🖌️ Brush
            </button>
          </div>
        </div>

        {#if activeTool === 'brush'}
          <div class="field-group">
            <span class="field-label">Brush Size</span>
            <div class="size-row">
              {#each [{ label: 'Small', val: 3 }, { label: 'Medium', val: 6 }, { label: 'Large', val: 11 }] as opt}
                <button
                  class={['size-btn', { active: brushSize === opt.val }]}
                  onclick={() => (brushSize = opt.val)}
                >
                  {opt.label}
                </button>
              {/each}
            </div>
            <div class="brush-actions">
              <button class="mini-btn" onclick={handleUndoStroke} disabled={draftStrokes.length === 0}>
                Undo Brush
              </button>
              <button class="mini-btn" onclick={handleClearBrush} disabled={draftStrokes.length === 0}>
                Clear Brush
              </button>
            </div>
          </div>
        {/if}

        <div class="field-group">
          <span class="field-label">Colors</span>
          <div class="palette-grid">
            {#each PAINT_PALETTE as color}
              <button
                class={['swatch', { selected: activeColor.toLowerCase() === color.toLowerCase() }]}
                style={`background: ${color};`}
                aria-label={`Select color ${color}`}
                onclick={() => (activeColor = color)}
              ></button>
            {/each}
            <label class="custom-color-label" title="Pick any custom color">
              <input type="color" bind:value={activeColor} />
              <span>+</span>
            </label>
          </div>
        </div>
      </div>
    </div>

    <div class="modal-footer">
      <button class="cancel-btn" onclick={onClose}>Cancel</button>
      <button class="save-btn" onclick={handleSave}>Save Copy to Sidebar</button>
    </div>
  </div>
</div>

<style>
  .modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 1000;
    background: rgba(15, 22, 46, 0.72);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  .modal-card {
    width: 100%;
    max-width: 720px;
    background: #fffdf9;
    border-radius: 22px;
    border: 2px solid #e7d9c7;
    box-shadow: 0 28px 70px rgba(10, 15, 36, 0.45);
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .modal-header {
    padding: 18px 22px;
    background: #f8efe4;
    border-bottom: 1px solid #eadcc9;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }

  .modal-header h2 {
    margin: 0;
    font-size: 1.2rem;
    font-weight: 800;
    color: #2b2627;
  }

  .hint {
    margin: 4px 0 0;
    font-size: 0.85rem;
    color: #6b5b4f;
  }

  .close-btn {
    border: none;
    background: rgba(43, 38, 39, 0.08);
    color: #2b2627;
    width: 34px;
    height: 34px;
    border-radius: 999px;
    font-size: 1rem;
    font-weight: 700;
    cursor: pointer;
  }

  .close-btn:hover {
    background: rgba(43, 38, 39, 0.16);
  }

  .modal-body {
    padding: 22px;
    display: grid;
    grid-template-columns: 300px 1fr;
    gap: 22px;
    align-items: start;
  }

  .canvas-panel {
    width: 300px;
    height: 300px;
    background:
      radial-gradient(circle at center, #ffffff 0%, #f5efe6 100%);
    border: 2px dashed #d6c3ad;
    border-radius: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }

  .editor-svg {
    width: 100%;
    height: 100%;
    touch-action: none;
    user-select: none;
  }

  .editor-svg.bucket-cursor .editable-region {
    cursor: pointer;
  }

  .editor-svg.bucket-cursor .editable-region:hover {
    filter: brightness(1.08);
  }

  .editor-svg.brush-cursor {
    cursor: crosshair;
  }

  .tools-panel {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .field-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .field-label {
    font-size: 0.78rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #6b5b4f;
  }

  .name-input {
    border: 1.5px solid #decbb6;
    border-radius: 10px;
    padding: 8px 12px;
    font-size: 0.92rem;
    font-weight: 600;
    color: #2b2627;
    background: #ffffff;
  }

  .tool-toggle,
  .size-row,
  .brush-actions {
    display: flex;
    gap: 8px;
  }

  .tool-btn,
  .size-btn,
  .mini-btn {
    flex: 1;
    border: 1.5px solid #decbb6;
    background: #ffffff;
    color: #2b2627;
    font-size: 0.85rem;
    font-weight: 700;
    padding: 9px 10px;
    border-radius: 10px;
    cursor: pointer;
    transition: background 0.14s ease, border-color 0.14s ease;
  }

  .tool-btn.active,
  .size-btn.active {
    background: #d9383a;
    border-color: #d9383a;
    color: #ffffff;
  }

  .mini-btn {
    padding: 6px 10px;
    font-size: 0.78rem;
  }

  .mini-btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .palette-grid {
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    gap: 8px;
  }

  .swatch {
    width: 30px;
    height: 30px;
    border-radius: 999px;
    border: 2px solid rgba(43, 38, 39, 0.25);
    cursor: pointer;
    transition: transform 0.12s ease, box-shadow 0.12s ease;
  }

  .swatch:hover {
    transform: scale(1.12);
  }

  .swatch.selected {
    border-color: #141834;
    box-shadow: 0 0 0 3px #ffd166;
    transform: scale(1.12);
  }

  .custom-color-label {
    width: 30px;
    height: 30px;
    border-radius: 999px;
    border: 2px dashed #8a7767;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    color: #5b4d42;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }

  .custom-color-label input {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
  }

  .modal-footer {
    padding: 14px 22px;
    background: #f8efe4;
    border-top: 1px solid #eadcc9;
    display: flex;
    justify-content: flex-end;
    gap: 10px;
  }

  .cancel-btn {
    border: 1.5px solid #d6c3ad;
    background: #ffffff;
    color: #2b2627;
    font-weight: 700;
    padding: 10px 18px;
    border-radius: 10px;
    cursor: pointer;
  }

  .save-btn {
    border: none;
    background: #1f7a53;
    color: #ffffff;
    font-weight: 800;
    padding: 10px 22px;
    border-radius: 10px;
    cursor: pointer;
    box-shadow: 0 6px 16px rgba(31, 122, 83, 0.3);
  }

  .save-btn:hover {
    background: #186443;
  }

  @media (max-width: 680px) {
    .modal-card {
      max-height: 94dvh;
    }

    .modal-body {
      grid-template-columns: 1fr;
      overflow-y: auto;
      padding: 16px;
      gap: 16px;
      justify-items: center;
    }

    .canvas-panel {
      width: 220px;
      height: 220px;
    }

    .tools-panel {
      width: 100%;
    }

    .palette-grid {
      grid-template-columns: repeat(7, 1fr);
    }
  }
</style>
