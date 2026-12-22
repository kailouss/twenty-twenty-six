<script lang="ts">
  import {
    INITIAL_DECORATIONS,
    type DecorationTemplate,
    type PlacedDecoration,
  } from '../lib/decorations';
  import DecorationSvg from './DecorationSvg.svelte';
  import DecorationEditorModal from './DecorationEditorModal.svelte';

  interface Props {
    onBackOutside: () => void;
  }

  let { onBackOutside }: Props = $props();

  // Sidebar catalog: starts with 12 originals; saved edits append copies alongside originals!
  let catalog = $state<DecorationTemplate[]>(
    INITIAL_DECORATIONS.map((d) => ({
      ...d,
      parts: d.parts.map((p) => ({ ...p, attrs: { ...p.attrs } })),
      brushStrokes: [],
    }))
  );

  // Decorations currently placed inside the room
  let placedItems = $state<PlacedDecoration[]>([]);
  let selectedInstanceId = $state<string | null>(null);
  let editingTemplate = $state<DecorationTemplate | null>(null);

  // Dragging state in SVG coordinate space (1280 x 720)
  let roomSvg: SVGSVGElement | undefined = $state();
  let draggingId = $state<string | null>(null);
  let dragOffset = $state({ x: 0, y: 0 });

  function getTemplate(id: string): DecorationTemplate | undefined {
    return catalog.find((c) => c.id === id);
  }

  function getSmartSpawnPoint(templateId: string): { x: number; y: number } {
    const jitter = () => Math.round((Math.random() - 0.5) * 44);
    if (templateId.startsWith('chandelier')) return { x: 640 + jitter(), y: 115 };
    if (templateId.startsWith('socks')) return { x: 390 + jitter(), y: 405 };
    if (templateId.startsWith('christmas-ball') || templateId.startsWith('star') || templateId.startsWith('candy-cane')) {
      return { x: 145 + jitter(), y: 340 + jitter() };
    }
    if (templateId.startsWith('gift')) return { x: 175 + jitter(), y: 610 };
    if (templateId.startsWith('candle') || templateId.startsWith('flowers')) return { x: 1055 + jitter(), y: 495 };
    if (templateId.startsWith('wreath')) return { x: 390, y: 270 };
    if (templateId.startsWith('ribbon') || templateId.startsWith('christmas-leafs')) return { x: 750 + jitter(), y: 440 };
    if (templateId.startsWith('bushes')) return { x: 870 + jitter(), y: 585 };
    return { x: 640 + jitter(), y: 380 + jitter() };
  }

  function handleAddDecoration(template: DecorationTemplate) {
    const pos = getSmartSpawnPoint(template.id);
    const next: PlacedDecoration = {
      instanceId: `placed-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      templateId: template.id,
      x: pos.x,
      y: pos.y,
      scale: 1,
    };
    placedItems = [...placedItems, next];
    selectedInstanceId = next.instanceId;
  }

  function handleSaveEditedCopy(editedCopy: DecorationTemplate) {
    catalog = [...catalog, editedCopy];
    editingTemplate = null;
  }

  function toRoomCoords(e: PointerEvent): { x: number; y: number } {
    if (!roomSvg) return { x: 640, y: 360 };
    const rect = roomSvg.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * 1280,
      y: ((e.clientY - rect.top) / rect.height) * 720,
    };
  }

  function handleItemPointerDown(e: PointerEvent, item: PlacedDecoration) {
    e.stopPropagation();
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    const pt = toRoomCoords(e);
    draggingId = item.instanceId;
    selectedInstanceId = item.instanceId;
    dragOffset = { x: pt.x - item.x, y: pt.y - item.y };
  }

  function handleRoomPointerMove(e: PointerEvent) {
    if (!draggingId) return;
    const pt = toRoomCoords(e);
    const nx = Math.max(40, Math.min(1240, pt.x - dragOffset.x));
    const ny = Math.max(40, Math.min(680, pt.y - dragOffset.y));
    placedItems = placedItems.map((it) =>
      it.instanceId === draggingId ? { ...it, x: nx, y: ny } : it
    );
  }

  function handleRoomPointerUp() {
    draggingId = null;
  }

  function handleScaleSelected(delta: number) {
    if (!selectedInstanceId) return;
    placedItems = placedItems.map((it) =>
      it.instanceId === selectedInstanceId
        ? { ...it, scale: Math.max(0.5, Math.min(2.2, Math.round((it.scale + delta) * 10) / 10)) }
        : it
    );
  }

  function handleDeleteSelected() {
    if (!selectedInstanceId) return;
    placedItems = placedItems.filter((it) => it.instanceId !== selectedInstanceId);
    selectedInstanceId = null;
  }

  function handleClearRoom() {
    placedItems = [];
    selectedInstanceId = null;
  }
</script>

<div class="interior-shell">
  <!-- Main Cozy Gingerbread House Interior Room -->
  <div class="room-stage">
    <button class="back-btn" onclick={onBackOutside} aria-label="Go back outside to North Pole">
      ← Outside
    </button>

    <svg
      bind:this={roomSvg}
      viewBox="0 0 1280 720"
      preserveAspectRatio="xMidYMid slice"
      class="room-svg"
      role="img"
      aria-label="Inside the cozy 2-storey gingerbread house with Christmas tree, fireplace, couch, stairs, and dining table"
      onclick={() => (selectedInstanceId = null)}
      onpointermove={handleRoomPointerMove}
      onpointerup={handleRoomPointerUp}
      onpointercancel={handleRoomPointerUp}
    >
      <!-- ======================== ROOM ARCHITECTURE ======================== -->
      <!-- Warm cream interior wall -->
      <rect x="0" y="0" width="1280" height="548" fill="#F4E7D4" />
      <!-- Subtle vertical wallpaper warmth -->
      <rect x="0" y="0" width="1280" height="82" fill="#8C4E27" />
      <rect x="0" y="76" width="1280" height="10" fill="#6E3B1B" />
      <!-- Ceiling gingerbread wood beams -->
      <rect x="190" y="0" width="28" height="86" fill="#A66134" />
      <rect x="625" y="0" width="28" height="86" fill="#A66134" />
      <rect x="1040" y="0" width="28" height="86" fill="#A66134" />
      <!-- Baseboard trim -->
      <rect x="0" y="534" width="1280" height="18" fill="#A66134" />

      <!-- Gingerbread / Warm Wood Plank Floor -->
      <rect x="0" y="548" width="1280" height="172" fill="#D19A66" />
      <line x1="0" y1="586" x2="1280" y2="586" stroke="#BA814D" stroke-width="3" />
      <line x1="0" y1="628" x2="1280" y2="628" stroke="#BA814D" stroke-width="3" />
      <line x1="0" y1="674" x2="1280" y2="674" stroke="#BA814D" stroke-width="3" />

      <!-- ======================== SNOWY NIGHT WINDOW (CENTER) ======================== -->
      <g transform="translate(565, 290)">
        <!-- Gingerbread wooden window frame -->
        <rect x="-56" y="-84" width="112" height="168" rx="8" fill="#9E582B" />
        <!-- Night sky outside -->
        <rect x="-44" y="-72" width="88" height="144" rx="4" fill="#172A54" />
        <!-- Moon & falling snow visible outside -->
        <circle cx="18" cy="-42" r="14" fill="#FFF6CC" />
        <circle cx="-22" cy="-32" r="2.5" fill="#FFFFFF" />
        <circle cx="-10" cy="14" r="3" fill="#FFFFFF" />
        <circle cx="24" cy="28" r="2.5" fill="#FFFFFF" />
        <!-- Snow sill outside -->
        <path d="M -44 54 Q 0 42 44 54 L 44 72 L -44 72 Z" fill="#EAF3FC" />
        <!-- Window crossbars -->
        <rect x="-4" y="-72" width="8" height="144" fill="#9E582B" />
        <rect x="-44" y="-4" width="88" height="8" fill="#9E582B" />
        <rect x="-62" y="78" width="124" height="14" rx="5" fill="#B56835" />
      </g>

      <!-- ======================== FIREPLACE & RUG (BACK-LEFT) ======================== -->
      <g transform="translate(390, 548)">
        <!-- Cozy round braided rug on floor in front of fireplace -->
        <ellipse cx="10" cy="64" rx="135" ry="36" fill="#A62B2E" />
        <ellipse cx="10" cy="64" rx="112" ry="27" fill="#F2E4CE" />
        <ellipse cx="10" cy="64" rx="84" ry="18" fill="#D9383A" />

        <!-- Brick chimney rising to ceiling -->
        <rect x="-86" y="-468" width="172" height="310" fill="#A85A4B" />
        <!-- Subtle brick courses -->
        <g fill="#91483B" opacity="0.55">
          <rect x="-74" y="-440" width="44" height="14" rx="2" />
          <rect x="-12" y="-440" width="44" height="14" rx="2" />
          <rect x="46" y="-440" width="32" height="14" rx="2" />
          <rect x="-46" y="-412" width="46" height="14" rx="2" />
          <rect x="18" y="-412" width="46" height="14" rx="2" />
          <rect x="-74" y="-384" width="44" height="14" rx="2" />
          <rect x="-8" y="-384" width="48" height="14" rx="2" />
          <rect x="-48" y="-354" width="46" height="14" rx="2" />
          <rect x="20" y="-354" width="46" height="14" rx="2" />
        </g>

        <!-- Fireplace lower hearth body -->
        <rect x="-104" y="-158" width="208" height="158" rx="6" fill="#B86656" />
        <!-- Warm cream icing mantle shelf -->
        <rect x="-118" y="-176" width="236" height="24" rx="8" fill="#FFFDF7" />
        <rect x="-114" y="-158" width="228" height="8" rx="3" fill="#E6D8C5" />

        <!-- Firebox arch & glowing crackling fire -->
        <path d="M -56 0 L -56 -88 Q 0 -124 56 -88 L 56 0 Z" fill="#2B2021" />
        <!-- Logs -->
        <rect x="-36" y="-16" width="72" height="12" rx="6" fill="#6E3B1B" />
        <rect x="-28" y="-22" width="56" height="10" rx="5" fill="#8C4E27" transform="rotate(-8)" />
        <!-- Animated warm flat fire -->
        <g class="fireplace-flame">
          <path d="M -30 -14 C -36 -52, -10 -78, 0 -94 C 14 -74, 36 -50, 28 -14 Z" fill="#EB5E3C" />
          <path d="M -18 -14 C -22 -42, -6 -58, 2 -72 C 10 -56, 22 -40, 16 -14 Z" fill="#FFD166" />
          <path d="M -9 -14 C -10 -30, -2 -40, 1 -48 C 6 -38, 12 -28, 8 -14 Z" fill="#FFF6CC" />
        </g>
        <!-- Hearth floor base -->
        <rect x="-114" y="-8" width="228" height="16" rx="4" fill="#9E5244" />
      </g>

      <!-- ======================== STAIRS TO 2ND FLOOR (CENTER-RIGHT) ======================== -->
      <g transform="translate(745, 548)">
        <!-- Staircase back wall & steps ascending left-upward (matching uploaded reference!) -->
        <polygon points="-92,-462 32,-462 110,-12 -92,-12" fill="#E6D7C3" />
        <!-- Individual cream & gingerbread steps -->
        {#each Array.from({ length: 10 }, (_, s) => s) as step}
          <rect
            x={-88 + step * 11}
            y={-430 + step * 42}
            width={118}
            height="14"
            rx="3"
            fill="#B56835"
          />
          <rect
            x={-88 + step * 11}
            y={-416 + step * 42}
            width={118}
            height="28"
            fill="#FFFDF7"
          />
        {/each}
        <!-- Stair stringer & wooden side panel -->
        <polygon points="-92,-455 -66,-455 110,-12 72,-12" fill="#9E582B" />
        <!-- Handrail & balusters -->
        <line x1="-82" y1="-468" x2="108" y2="-128" stroke="#7D421F" stroke-width="14" stroke-linecap="round" />
        <line x1="-82" y1="-468" x2="108" y2="-128" stroke="#B56835" stroke-width="6" stroke-linecap="round" />
        {#each [0, 1, 2, 3, 4, 5, 6] as p}
          <rect
            x={-68 + p * 26}
            y={-432 + p * 46}
            width="8"
            height="92"
            rx="3"
            fill="#8C4E27"
          />
        {/each}
        <!-- Ornate newel post at bottom of stairs -->
        <rect x="92" y="-146" width="24" height="148" rx="6" fill="#8C4E27" />
        <circle cx="104" cy="-152" r="16" fill="#B56835" />
      </g>

      <!-- ======================== DINING TABLE & CHAIRS (RIGHT) ======================== -->
      <g transform="translate(1065, 568)">
        <!-- Soft floor shadow -->
        <ellipse cx="0" cy="48" rx="158" ry="18" fill="#B37A48" opacity="0.5" />
        <!-- Left dining chair -->
        <g transform="translate(-122, -24)">
          <rect x="-24" y="-68" width="12" height="118" rx="4" fill="#8C4E27" />
          <rect x="-24" y="-62" width="44" height="12" rx="4" fill="#A66134" />
          <rect x="-24" y="-36" width="44" height="10" rx="3" fill="#A66134" />
          <rect x="-24" y="-4" width="52" height="12" rx="4" fill="#B56835" />
          <rect x="16" y="4" width="10" height="46" rx="3" fill="#8C4E27" />
        </g>
        <!-- Right dining chair -->
        <g transform="translate(122, -24)">
          <rect x="12" y="-68" width="12" height="118" rx="4" fill="#8C4E27" />
          <rect x="-20" y="-62" width="44" height="12" rx="4" fill="#A66134" />
          <rect x="-20" y="-36" width="44" height="10" rx="3" fill="#A66134" />
          <rect x="-28" y="-4" width="52" height="12" rx="4" fill="#B56835" />
          <rect x="-26" y="4" width="10" height="46" rx="3" fill="#8C4E27" />
        </g>
        <!-- Table legs -->
        <rect x="-98" y="-34" width="14" height="82" rx="4" fill="#7D421F" />
        <rect x="84" y="-34" width="14" height="82" rx="4" fill="#7D421F" />
        <!-- Table top -->
        <rect x="-126" y="-48" width="252" height="18" rx="6" fill="#9E582B" />
        <!-- Festive draped cream & red tablecloth runner -->
        <path d="M -120 -48 L 120 -48 L 114 -14 Q 80 -4 50 -16 Q 0 -4 -50 -16 Q -80 -4 -114 -14 Z" fill="#FFFDF7" />
        <path d="M -52 -48 L 52 -48 L 48 -8 Q 0 4 -48 -8 Z" fill="#D9383A" />
      </g>

      <!-- ======================== COZY COUCH (FRONT OF FIREPLACE) ======================== -->
      <g transform="translate(455, 622)">
        <ellipse cx="0" cy="40" rx="134" ry="16" fill="#B37A48" opacity="0.45" />
        <!-- Wooden couch legs -->
        <rect x="-102" y="18" width="14" height="24" rx="4" fill="#7D421F" />
        <rect x="88" y="18" width="14" height="24" rx="4" fill="#7D421F" />
        <!-- Couch backrest & cushions -->
        <rect x="-112" y="-58" width="224" height="66" rx="16" fill="#E8DAC5" />
        <rect x="-102" y="-48" width="96" height="44" rx="12" fill="#F7EFE2" />
        <rect x="6" y="-48" width="96" height="44" rx="12" fill="#F7EFE2" />
        <!-- Seat base & armrests -->
        <rect x="-122" y="-12" width="244" height="36" rx="12" fill="#D9C5A9" />
        <rect x="-126" y="-32" width="28" height="56" rx="12" fill="#E8DAC5" />
        <rect x="98" y="-32" width="28" height="56" rx="12" fill="#E8DAC5" />
        <!-- Cozy mint draped blanket (matching the uploaded reference photo!) -->
        <path
          d="M -88 -54 Q -52 -62 -28 -44 L -22 18 Q -42 28 -62 16 Q -78 26 -92 14 Z"
          fill="#6CC4A1"
        />
        <path
          d="M -78 -48 Q -52 -54 -36 -40 L -32 10 Q -50 18 -64 8 Z"
          fill="#82D4B3"
          opacity="0.65"
        />
      </g>

      <!-- ======================== BIG CHRISTMAS TREE (LEFT) ======================== -->
      <g transform="translate(148, 632)">
        <ellipse cx="0" cy="14" rx="116" ry="18" fill="#B37A48" opacity="0.5" />
        <!-- Tree stand & trunk -->
        <rect x="-24" y="-54" width="48" height="66" rx="6" fill="#7D421F" />
        <ellipse cx="0" cy="8" rx="46" ry="10" fill="#D9383A" />
        <!-- 4 lush flat-vector pine tiers ready to be decorated! -->
        <polygon points="0,-468 -74,-318 74,-318" fill="#258F62" />
        <polygon points="0,-390 -104,-226 104,-226" fill="#1F7A53" />
        <polygon points="0,-302 -128,-132 128,-132" fill="#1B6E4A" />
        <polygon points="0,-212 -148,-36 148,-36" fill="#165E3F" />
        <!-- Golden star topper -->
        <g transform="translate(0, -482)">
          <circle cx="0" cy="0" r="28" fill="#FFD166" opacity="0.28" />
          <path
            d="M 0 -24 L 7 -8 L 24 -6 L 11 5 L 15 22 L 0 12 L -15 22 L -11 5 L -24 -6 L -7 -8 Z"
            fill="#FFD166"
          />
        </g>
      </g>

      <!-- ======================== USER-PLACED INTERACTIVE DECORATIONS ======================== -->
      {#each placedItems as item (item.instanceId)}
        {@const tpl = getTemplate(item.templateId)}
        {#if tpl}
          {@const renderSize = tpl.defaultSize * item.scale}
          <g
            transform={`translate(${item.x - renderSize / 2}, ${item.y - renderSize / 2})`}
            class={['placed-item', { selected: selectedInstanceId === item.instanceId }]}
            onpointerdown={(e) => handleItemPointerDown(e, item)}
            onclick={(e) => {
              e.stopPropagation();
              selectedInstanceId = item.instanceId;
            }}
          >
            {#if selectedInstanceId === item.instanceId}
              <rect
                x="-6"
                y="-6"
                width={renderSize + 12}
                height={renderSize + 12}
                rx="12"
                fill="rgba(255, 209, 102, 0.16)"
                stroke="#FFD166"
                stroke-width="3"
                stroke-dasharray="6 4"
              />
            {/if}
            <DecorationSvg template={tpl} size={renderSize} />
          </g>
        {/if}
      {/each}
    </svg>

    <!-- Floating Toolbar when a placed decoration is selected -->
    {#if selectedInstanceId}
      <div class="selection-bar">
        <button class="sel-btn" onclick={() => handleScaleSelected(-0.2)}>− Smaller</button>
        <button class="sel-btn" onclick={() => handleScaleSelected(0.2)}>+ Larger</button>
        <button class="sel-btn danger" onclick={handleDeleteSelected}>Delete</button>
        <button class="sel-btn" onclick={() => (selectedInstanceId = null)}>Done</button>
      </div>
    {/if}
  </div>

  <!-- ======================== CUSTOMIZATION SIDEBAR ======================== -->
  <aside class="sidebar" aria-label="Christmas house decorations">
    <div class="sidebar-header">
      <div>
        <h2>Decorations</h2>
        <p>Click to place · Edit to paint</p>
      </div>
      {#if placedItems.length > 0}
        <button class="clear-btn" onclick={handleClearRoom}>Clear ({placedItems.length})</button>
      {/if}
    </div>

    <div class="sidebar-list">
      {#each catalog as item (item.id)}
        <div class={['deco-card', { custom: item.isCustomCopy }]}>
          <button
            class="deco-preview-btn"
            onclick={() => handleAddDecoration(item)}
            title={`Place ${item.name} in the house`}
          >
            <DecorationSvg template={item} size={56} />
          </button>
          <div class="deco-meta">
            <span class="deco-name">
              {item.name}
            </span>
            <div class="deco-actions">
              <button class="add-btn" onclick={() => handleAddDecoration(item)}>+ Place</button>
              <button class="edit-btn" onclick={() => (editingTemplate = item)}>Edit</button>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </aside>
</div>

<!-- High z-index Bucket Paint & Brush Customization Modal -->
{#if editingTemplate}
  <DecorationEditorModal
    sourceTemplate={editingTemplate}
    onSaveCopy={handleSaveEditedCopy}
    onClose={() => (editingTemplate = null)}
  />
{/if}

<style>
  .interior-shell {
    width: 100vw;
    height: 100vh;
    display: grid;
    grid-template-columns: 1fr 300px;
    overflow: hidden;
    background: #2b2021;
  }

  .room-stage {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  .room-svg {
    display: block;
    width: 100%;
    height: 100%;
    user-select: none;
    touch-action: none;
  }

  .placed-item {
    cursor: grab;
  }

  .placed-item:active {
    cursor: grabbing;
  }

  .fireplace-flame {
    transform-origin: 0 -14px;
    animation: flicker 0.55s ease-in-out infinite alternate;
  }

  @keyframes flicker {
    0% {
      transform: scaleY(0.95) scaleX(1.02);
    }
    100% {
      transform: scaleY(1.06) scaleX(0.96);
    }
  }

  .back-btn {
    position: absolute;
    top: 16px;
    left: 16px;
    z-index: 15;
    border: 2px solid rgba(255, 255, 255, 0.78);
    background: rgba(20, 24, 52, 0.8);
    color: #ffffff;
    font-size: 0.9rem;
    font-weight: 700;
    padding: 9px 18px;
    border-radius: 999px;
    cursor: pointer;
    backdrop-filter: blur(8px);
  }

  .back-btn:hover {
    background: #d9383a;
    border-color: #ffffff;
  }

  .selection-bar {
    position: absolute;
    bottom: 18px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 15;
    display: flex;
    gap: 8px;
    background: rgba(20, 24, 52, 0.88);
    padding: 8px 12px;
    border-radius: 999px;
    border: 1.5px solid rgba(255, 255, 255, 0.25);
    backdrop-filter: blur(8px);
  }

  .sel-btn {
    border: none;
    background: rgba(255, 255, 255, 0.14);
    color: #ffffff;
    font-size: 0.82rem;
    font-weight: 700;
    padding: 7px 13px;
    border-radius: 999px;
    cursor: pointer;
  }

  .sel-btn:hover {
    background: rgba(255, 255, 255, 0.28);
  }

  .sel-btn.danger {
    background: #d9383a;
  }

  .sel-btn.danger:hover {
    background: #b8292b;
  }

  /* Sidebar */
  .sidebar {
    background: #fff9f0;
    border-left: 3px solid #d6bfa6;
    display: flex;
    flex-direction: column;
    height: 100vh;
    overflow: hidden;
  }

  .sidebar-header {
    padding: 16px 16px 12px;
    background: #f5e8d6;
    border-bottom: 1.5px solid #e2cdb5;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .sidebar-header h2 {
    margin: 0;
    font-size: 1.08rem;
    font-weight: 800;
    color: #2b2627;
  }

  .sidebar-header p {
    margin: 2px 0 0;
    font-size: 0.76rem;
    color: #6b5b4f;
    font-weight: 600;
  }

  .clear-btn {
    border: 1.5px solid #d9383a;
    background: #ffffff;
    color: #d9383a;
    font-size: 0.75rem;
    font-weight: 700;
    padding: 5px 10px;
    border-radius: 8px;
    cursor: pointer;
  }

  .clear-btn:hover {
    background: #d9383a;
    color: #ffffff;
  }

  .sidebar-list {
    flex: 1;
    overflow-y: auto;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .deco-card {
    display: flex;
    align-items: center;
    gap: 10px;
    background: #ffffff;
    border: 1.5px solid #e8d8c5;
    border-radius: 14px;
    padding: 8px 10px;
    transition: border-color 0.14s ease, box-shadow 0.14s ease;
  }

  .deco-card:hover {
    border-color: #d9383a;
    box-shadow: 0 4px 12px rgba(43, 38, 39, 0.08);
  }

  .deco-card.custom {
    background: #fff8eb;
    border-color: #f0b857;
  }

  .deco-preview-btn {
    border: none;
    background: #f8f2e9;
    border-radius: 10px;
    width: 64px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    padding: 4px;
  }

  .deco-meta {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .deco-name {
    font-size: 0.86rem;
    font-weight: 800;
    color: #2b2627;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .deco-actions {
    display: flex;
    gap: 6px;
  }

  .add-btn,
  .edit-btn {
    flex: 1;
    border: none;
    font-size: 0.76rem;
    font-weight: 700;
    padding: 6px 8px;
    border-radius: 8px;
    cursor: pointer;
  }

  .add-btn {
    background: #1f7a53;
    color: #ffffff;
  }

  .add-btn:hover {
    background: #176141;
  }

  .edit-btn {
    background: #f0e4d4;
    color: #2b2627;
  }

  .edit-btn:hover {
    background: #ffd166;
  }
</style>
