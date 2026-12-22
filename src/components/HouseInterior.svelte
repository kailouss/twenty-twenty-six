<script lang="ts">
  import { tick } from 'svelte';
  import {
    INITIAL_DECORATIONS,
    type DecorationTemplate,
    type PlacedDecoration,
  } from '../lib/decorations';
  import DecorationSvg from './DecorationSvg.svelte';
  import DecorationEditorModal from './DecorationEditorModal.svelte';
  import RoomPreviewModal from './RoomPreviewModal.svelte';

  interface Props {
    onBackOutside: () => void;
  }

  let { onBackOutside }: Props = $props();

  let catalog = $state<DecorationTemplate[]>(
    INITIAL_DECORATIONS.map((d) => ({
      ...d,
      parts: d.parts.map((p) => ({ ...p, attrs: { ...p.attrs } })),
      brushStrokes: [],
    }))
  );

  let placedItems = $state<PlacedDecoration[]>([]);
  let selectedInstanceId = $state<string | null>(null);
  let editingTemplate = $state<DecorationTemplate | null>(null);

  // Preview & screenshot export state
  let previewDataUrl = $state<string | null>(null);
  let exportCanvas: HTMLCanvasElement | null = null;

  let roomSvg: SVGSVGElement | undefined = $state();
  let draggingId = $state<string | null>(null);
  let dragOffset = $state({ x: 0, y: 0 });
  let resizingId = $state<string | null>(null);
  let resizeStartDist = $state(40);
  let resizeStartScale = $state(1);

  function getTemplate(id: string): DecorationTemplate | undefined {
    return catalog.find((c) => c.id === id);
  }

  function getSmartSpawnPoint(templateId: string): { x: number; y: number } {
    const jitter = () => Math.round((Math.random() - 0.5) * 44);
    if (templateId.startsWith('chandelier')) return { x: 640 + jitter(), y: 120 };
    if (templateId.startsWith('socks')) return { x: 320 + jitter(), y: 405 };
    // Christmas tree is now centered beside the stairs at x=625!
    if (templateId.startsWith('christmas-ball') || templateId.startsWith('star') || templateId.startsWith('candy-cane')) {
      return { x: 625 + jitter(), y: 365 + jitter() };
    }
    if (templateId.startsWith('gift')) return { x: 625 + jitter(), y: 605 };
    if (templateId.startsWith('candle') || templateId.startsWith('flowers')) return { x: 1085 + jitter(), y: 495 };
    if (templateId.startsWith('wreath')) return { x: 320, y: 270 };
    if (templateId.startsWith('ribbon') || templateId.startsWith('christmas-leafs')) return { x: 815 + jitter(), y: 420 };
    if (templateId.startsWith('bushes')) return { x: 125 + jitter(), y: 580 };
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
    // Account for meet aspect ratio on mobile/narrow viewports
    const svgAspect = 1280 / 720;
    const rectAspect = rect.width / rect.height;
    let renderW = rect.width;
    let renderH = rect.height;
    let offsetX = 0;
    let offsetY = 0;
    if (rectAspect > svgAspect) {
      renderW = rect.height * svgAspect;
      offsetX = (rect.width - renderW) / 2;
    } else {
      renderH = rect.width / svgAspect;
      offsetY = (rect.height - renderH) / 2;
    }
    return {
      x: ((e.clientX - rect.left - offsetX) / renderW) * 1280,
      y: ((e.clientY - rect.top - offsetY) / renderH) * 720,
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

  function handleResizePointerDown(e: PointerEvent, item: PlacedDecoration) {
    e.stopPropagation();
    roomSvg?.setPointerCapture(e.pointerId);
    const pt = toRoomCoords(e);
    resizingId = item.instanceId;
    selectedInstanceId = item.instanceId;
    resizeStartDist = Math.max(18, Math.hypot(pt.x - item.x, pt.y - item.y));
    resizeStartScale = item.scale;
  }

  function handleRoomPointerMove(e: PointerEvent) {
    if (resizingId) {
      const target = placedItems.find((it) => it.instanceId === resizingId);
      if (!target) return;
      const pt = toRoomCoords(e);
      const currDist = Math.hypot(pt.x - target.x, pt.y - target.y);
      const nextScale = Math.max(0.4, Math.min(2.5, resizeStartScale * (currDist / resizeStartDist)));
      placedItems = placedItems.map((it) =>
        it.instanceId === resizingId ? { ...it, scale: nextScale } : it
      );
      return;
    }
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
    resizingId = null;
  }

  function handleDeleteItem(e: Event, instanceId: string) {
    e.stopPropagation();
    placedItems = placedItems.filter((it) => it.instanceId !== instanceId);
    if (selectedInstanceId === instanceId) {
      selectedInstanceId = null;
    }
  }

  function handleClearRoom() {
    placedItems = [];
    selectedInstanceId = null;
  }

  async function handleOpenPreview() {
    if (!roomSvg) return;
    // Clear selection outline before taking screenshot
    selectedInstanceId = null;
    await tick();

    const clone = roomSvg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', '1920');
    clone.setAttribute('height', '1080');

    const serialized = new XMLSerializer().serializeToString(clone);
    const svgBlob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1920;
      canvas.height = 1080;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#F4E7D4';
        ctx.fillRect(0, 0, 1920, 1080);
        ctx.drawImage(img, 0, 0, 1920, 1080);
        exportCanvas = canvas;
        previewDataUrl = canvas.toDataURL('image/png');
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }

  function handleDownloadScreenshot(format: 'png' | 'jpg') {
    if (!exportCanvas) return;
    const mime = format === 'png' ? 'image/png' : 'image/jpeg';
    const dataUrl = exportCanvas.toDataURL(mime, 0.94);
    const link = document.createElement('a');
    link.download = `gingerbread-christmas-room.${format}`;
    link.href = dataUrl;
    link.click();
  }
</script>

<div class="interior-shell">
  <!-- Main Cozy Gingerbread House Interior Room -->
  <div class="room-stage">
    <div class="room-top-bar">
      <button class="top-pill" onclick={onBackOutside} aria-label="Go back outside to North Pole">
        ← Outside
      </button>
      <button class="top-pill accent" onclick={handleOpenPreview} aria-label="Preview and save room screenshot">
        📷 Preview &amp; Save
      </button>
    </div>

    <svg
      bind:this={roomSvg}
      viewBox="0 0 1280 720"
      preserveAspectRatio="xMidYMid meet"
      class="room-svg"
      role="img"
      aria-label="Inside the cozy 2-storey gingerbread house with Christmas tree near the stairs, fireplace, couch, stairs, and dining table"
      onpointerdown={() => (selectedInstanceId = null)}
      onpointermove={handleRoomPointerMove}
      onpointerup={handleRoomPointerUp}
      onpointercancel={handleRoomPointerUp}
    >
      <!-- ======================== DEPTH, LIGHTING & MATERIAL GRADIENTS ======================== -->
      <defs>
        <linearGradient id="wall-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E4CFB4" />
          <stop offset="28%" stop-color="#F6E9D7" />
          <stop offset="100%" stop-color="#E8D4BA" />
        </linearGradient>
        <radialGradient id="room-vignette" cx="50%" cy="48%" r="65%">
          <stop offset="55%" stop-color="#000000" stop-opacity="0" />
          <stop offset="100%" stop-color="#3B2314" stop-opacity="0.28" />
        </radialGradient>
        <radialGradient id="fireplace-warm-glow" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stop-color="#FFAE42" stop-opacity="0.46" />
          <stop offset="55%" stop-color="#FF8C42" stop-opacity="0.16" />
          <stop offset="100%" stop-color="#FF8C42" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="floor-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#B87E49" />
          <stop offset="22%" stop-color="#D19863" />
          <stop offset="100%" stop-color="#A86E3C" />
        </linearGradient>
        <linearGradient id="ceiling-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#693618" />
          <stop offset="100%" stop-color="#96542B" />
        </linearGradient>
        <linearGradient id="brick-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#944B3E" />
          <stop offset="50%" stop-color="#B86656" />
          <stop offset="100%" stop-color="#8C4437" />
        </linearGradient>
        <linearGradient id="tree-tier-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2FA372" />
          <stop offset="55%" stop-color="#1E7A53" />
          <stop offset="100%" stop-color="#124E34" />
        </linearGradient>
        <linearGradient id="couch-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FBF5EB" />
          <stop offset="100%" stop-color="#DFCBB0" />
        </linearGradient>
        <linearGradient id="wood-stair-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#B86B36" />
          <stop offset="100%" stop-color="#7D421F" />
        </linearGradient>
      </defs>

      <!-- ======================== ROOM ARCHITECTURE WITH DEPTH ======================== -->
      <rect x="0" y="0" width="1280" height="548" fill="url(#wall-grad)" />
      <!-- Subtle lower wall wainscoting panels for architectural depth -->
      <rect x="0" y="396" width="1280" height="142" fill="#E6D2B8" opacity="0.65" />
      <rect x="0" y="392" width="1280" height="8" fill="#C9AB89" />

      <!-- Ceiling gingerbread wood beams + soft cast shadow underneath -->
      <rect x="0" y="0" width="1280" height="82" fill="url(#ceiling-grad)" />
      <rect x="0" y="82" width="1280" height="16" fill="#4A2510" opacity="0.22" />
      <rect x="190" y="0" width="30" height="86" fill="#A66134" />
      <rect x="625" y="0" width="30" height="86" fill="#A66134" />
      <rect x="1040" y="0" width="30" height="86" fill="#A66134" />
      <!-- Baseboard trim -->
      <rect x="0" y="534" width="1280" height="18" fill="#8C4E27" />
      <rect x="0" y="534" width="1280" height="4" fill="#B87042" />

      <!-- Rich Wood Plank Floor with perspective depth & wall shadow -->
      <rect x="0" y="548" width="1280" height="172" fill="url(#floor-grad)" />
      <rect x="0" y="548" width="1280" height="14" fill="#4A2510" opacity="0.24" />
      <line x1="0" y1="586" x2="1280" y2="586" stroke="#8C582B" stroke-width="2.5" opacity="0.45" />
      <line x1="0" y1="628" x2="1280" y2="628" stroke="#8C582B" stroke-width="2.5" opacity="0.45" />
      <line x1="0" y1="674" x2="1280" y2="674" stroke="#8C582B" stroke-width="2.5" opacity="0.45" />

      <!-- Cozy Left-Wall Holiday Picture Frame & Side Sconce -->
      <g transform="translate(116, 260)">
        <rect x="-52" y="-66" width="104" height="132" rx="8" fill="#8C4E27" />
        <rect x="-42" y="-56" width="84" height="112" rx="4" fill="#1C315E" />
        <!-- Mini painted winter pine scene inside frame -->
        <circle cx="18" cy="-30" r="10" fill="#FFF6CC" />
        <polygon points="-10,-10 -34,38 14,38" fill="#1F7A53" />
        <polygon points="16,4 -4,44 36,44" fill="#165E3F" />
        <rect x="-42" y="38" width="84" height="18" fill="#EAF3FC" />
      </g>

      <!-- ======================== FIREPLACE & WARM GLOW (BACK-LEFT) ======================== -->
      <g transform="translate(320, 548)">
        <!-- Warm radial fireplace illumination across wall & floor -->
        <ellipse cx="0" cy="-70" rx="260" ry="220" fill="url(#fireplace-warm-glow)" />

        <!-- Cozy round braided rug on floor in front of fireplace -->
        <ellipse cx="16" cy="64" rx="145" ry="38" fill="#6E201D" opacity="0.32" transform="translate(0, 6)" />
        <ellipse cx="16" cy="64" rx="140" ry="36" fill="#A62B2E" />
        <ellipse cx="16" cy="64" rx="114" ry="27" fill="#F2E4CE" />
        <ellipse cx="16" cy="64" rx="86" ry="18" fill="#D9383A" />

        <!-- Brick chimney with 3D side shading -->
        <rect x="-86" y="-468" width="172" height="310" fill="url(#brick-grad)" />
        <g fill="#7A382D" opacity="0.52">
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

        <!-- Fireplace hearth body -->
        <rect x="-104" y="-158" width="208" height="158" rx="6" fill="url(#brick-grad)" />
        <rect x="-118" y="-176" width="236" height="24" rx="8" fill="#FFFDF7" />
        <rect x="-114" y="-158" width="228" height="9" rx="3" fill="#D9C8B2" />

        <!-- Firebox arch & glowing crackling fire -->
        <path d="M -56 0 L -56 -88 Q 0 -124 56 -88 L 56 0 Z" fill="#211718" />
        <rect x="-36" y="-16" width="72" height="12" rx="6" fill="#6E3B1B" />
        <rect x="-28" y="-22" width="56" height="10" rx="5" fill="#8C4E27" transform="rotate(-8)" />
        <g class="fireplace-flame">
          <path d="M -30 -14 C -36 -52, -10 -78, 0 -94 C 14 -74, 36 -50, 28 -14 Z" fill="#EB5E3C" />
          <path d="M -18 -14 C -22 -42, -6 -58, 2 -72 C 10 -56, 22 -40, 16 -14 Z" fill="#FFD166" />
          <path d="M -9 -14 C -10 -30, -2 -40, 1 -48 C 6 -38, 12 -28, 8 -14 Z" fill="#FFF6CC" />
        </g>
        <rect x="-114" y="-8" width="228" height="16" rx="4" fill="#8A4437" />
      </g>

      <!-- ======================== SNOWY NIGHT WINDOW (BACK-CENTER) ======================== -->
      <g transform="translate(505, 285)">
        <rect x="-54" y="-82" width="108" height="164" rx="8" fill="#7D421F" transform="translate(4, 4)" opacity="0.25" />
        <rect x="-54" y="-82" width="108" height="164" rx="8" fill="#9E582B" />
        <rect x="-42" y="-70" width="84" height="140" rx="4" fill="#13244A" />
        <circle cx="16" cy="-40" r="14" fill="#FFF6CC" />
        <circle cx="-20" cy="-30" r="2.5" fill="#FFFFFF" />
        <circle cx="-8" cy="14" r="3" fill="#FFFFFF" />
        <circle cx="22" cy="28" r="2.5" fill="#FFFFFF" />
        <path d="M -42 52 Q 0 40 42 52 L 42 70 L -42 70 Z" fill="#EAF3FC" />
        <rect x="-4" y="-70" width="8" height="140" fill="#9E582B" />
        <rect x="-42" y="-4" width="84" height="8" fill="#9E582B" />
        <rect x="-60" y="76" width="120" height="14" rx="5" fill="#B56835" />
      </g>

      <!-- ======================== STAIRS TO 2ND FLOOR (CENTER-RIGHT) ======================== -->
      <g transform="translate(805, 548)">
        <polygon points="-92,-462 32,-462 110,-12 -92,-12" fill="#DBC8B0" />
        {#each Array.from({ length: 10 }, (_, s) => s) as step}
          <rect x={-88 + step * 11} y={-430 + step * 42} width={118} height="14" rx="3" fill="url(#wood-stair-grad)" />
          <rect x={-88 + step * 11} y={-416 + step * 42} width={118} height="28" fill="#FAF4EA" />
          <rect x={-88 + step * 11} y={-416 + step * 42} width={118} height="5" fill="#D4BFA6" opacity="0.55" />
        {/each}
        <polygon points="-92,-455 -66,-455 110,-12 72,-12" fill="url(#wood-stair-grad)" />
        <line x1="-82" y1="-468" x2="108" y2="-128" stroke="#693618" stroke-width="14" stroke-linecap="round" />
        <line x1="-82" y1="-468" x2="108" y2="-128" stroke="#BA6E3A" stroke-width="5.5" stroke-linecap="round" />
        {#each [0, 1, 2, 3, 4, 5, 6] as p}
          <rect x={-68 + p * 26} y={-432 + p * 46} width="8" height="92" rx="3" fill="#7D421F" />
        {/each}
        <rect x="92" y="-146" width="24" height="148" rx="6" fill="url(#wood-stair-grad)" />
        <circle cx="104" cy="-152" r="16" fill="#BA6E3A" />
      </g>

      <!-- ======================== BIG CHRISTMAS TREE (NEAR CENTER, STAIR SIDE!) ======================== -->
      <g transform="translate(625, 616)">
        <!-- Deep ambient floor shadow -->
        <ellipse cx="0" cy="14" rx="122" ry="20" fill="#5E3517" opacity="0.38" />
        <!-- Tree stand & trunk -->
        <rect x="-22" y="-52" width="44" height="62" rx="6" fill="#6E3B1B" />
        <ellipse cx="0" cy="8" rx="46" ry="10" fill="#B8292B" />
        <!-- 4 lush depth-shaded pine tiers right beside the stairs! -->
        <polygon points="0,-455 -70,-312 70,-312" fill="url(#tree-tier-grad)" />
        <polygon points="0,-378 -98,-222 98,-222" fill="url(#tree-tier-grad)" />
        <polygon points="0,-294 -120,-130 120,-130" fill="url(#tree-tier-grad)" />
        <polygon points="0,-206 -138,-36 138,-36" fill="url(#tree-tier-grad)" />
        <!-- Subtle warm rim-light highlights on left edge facing fireplace -->
        <path d="M 0 -455 L -70 -312 M 0 -378 L -98 -222 M 0 -294 L -120 -130 M 0 -206 L -138 -36" stroke="#45C48E" stroke-width="3" opacity="0.45" />
        <!-- Golden star topper with radial glow -->
        <g transform="translate(0, -468)">
          <circle cx="0" cy="0" r="32" fill="#FFD166" opacity="0.28" />
          <path
            d="M 0 -23 L 6.5 -7.5 L 23 -5.5 L 10.5 5 L 14.5 21 L 0 11.5 L -14.5 21 L -10.5 5 L -23 -5.5 L -6.5 -7.5 Z"
            fill="#FFD166"
          />
        </g>
      </g>

      <!-- ======================== DINING TABLE & CHAIRS (RIGHT) ======================== -->
      <g transform="translate(1085, 574)">
        <ellipse cx="0" cy="48" rx="156" ry="18" fill="#5E3517" opacity="0.34" />
        <!-- Left dining chair -->
        <g transform="translate(-118, -24)">
          <rect x="-24" y="-68" width="12" height="118" rx="4" fill="#7D421F" />
          <rect x="-24" y="-62" width="44" height="12" rx="4" fill="#A66134" />
          <rect x="-24" y="-36" width="44" height="10" rx="3" fill="#A66134" />
          <rect x="-24" y="-4" width="52" height="12" rx="4" fill="#B86B36" />
          <rect x="16" y="4" width="10" height="46" rx="3" fill="#7D421F" />
        </g>
        <!-- Right dining chair -->
        <g transform="translate(118, -24)">
          <rect x="12" y="-68" width="12" height="118" rx="4" fill="#7D421F" />
          <rect x="-20" y="-62" width="44" height="12" rx="4" fill="#A66134" />
          <rect x="-20" y="-36" width="44" height="10" rx="3" fill="#A66134" />
          <rect x="-28" y="-4" width="52" height="12" rx="4" fill="#B86B36" />
          <rect x="-26" y="4" width="10" height="46" rx="3" fill="#7D421F" />
        </g>
        <!-- Table legs & top -->
        <rect x="-94" y="-34" width="14" height="82" rx="4" fill="#6E3B1B" />
        <rect x="80" y="-34" width="14" height="82" rx="4" fill="#6E3B1B" />
        <rect x="-122" y="-48" width="244" height="18" rx="6" fill="#8C4E27" />
        <!-- Draped tablecloth with soft underside shadow -->
        <path d="M -116 -48 L 116 -48 L 110 -14 Q 78 -4 48 -16 Q 0 -4 -48 -16 Q -78 -4 -110 -14 Z" fill="#FFFDF7" />
        <path d="M -50 -48 L 50 -48 L 46 -8 Q 0 4 -46 -8 Z" fill="#D9383A" />
      </g>

      <!-- ======================== COZY COUCH (FRONT OF FIREPLACE) ======================== -->
      <g transform="translate(325, 624)">
        <ellipse cx="0" cy="40" rx="136" ry="17" fill="#5E3517" opacity="0.36" />
        <rect x="-102" y="18" width="14" height="24" rx="4" fill="#6E3B1B" />
        <rect x="88" y="18" width="14" height="24" rx="4" fill="#6E3B1B" />
        <rect x="-112" y="-58" width="224" height="66" rx="16" fill="url(#couch-grad)" />
        <rect x="-102" y="-48" width="96" height="44" rx="12" fill="#FBF5EB" stroke="#DFCBB0" stroke-width="2" />
        <rect x="6" y="-48" width="96" height="44" rx="12" fill="#FBF5EB" stroke="#DFCBB0" stroke-width="2" />
        <rect x="-122" y="-12" width="244" height="36" rx="12" fill="#D6C0A3" />
        <rect x="-126" y="-32" width="28" height="56" rx="12" fill="url(#couch-grad)" />
        <rect x="98" y="-32" width="28" height="56" rx="12" fill="url(#couch-grad)" />
        <!-- Cozy mint draped blanket -->
        <path d="M -88 -54 Q -52 -62 -28 -44 L -22 18 Q -42 28 -62 16 Q -78 26 -92 14 Z" fill="#5BB894" />
        <path d="M -78 -48 Q -52 -54 -36 -40 L -32 10 Q -50 18 -64 8 Z" fill="#7CD4B2" opacity="0.65" />
      </g>

      <!-- Subtle room edge vignette for cozy atmospheric depth -->
      <rect x="0" y="0" width="1280" height="720" fill="url(#room-vignette)" pointer-events="none" />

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
            <DecorationSvg template={tpl} size={renderSize} />

            {#if selectedInstanceId === item.instanceId}
              <!-- Dashed selection bounding box -->
              <rect
                x="-8"
                y="-8"
                width={renderSize + 16}
                height={renderSize + 16}
                rx="10"
                fill="rgba(255, 209, 102, 0.1)"
                stroke="#FFD166"
                stroke-width="3"
                stroke-dasharray="7 5"
                pointer-events="none"
              />

              <!-- Top-Left Delete Handle (✕) -->
              <g
                class="handle-delete"
                transform="translate(-8, -8)"
                role="button"
                tabindex="0"
                aria-label={`Delete ${tpl.name}`}
                onpointerdown={(e) => handleDeleteItem(e, item.instanceId)}
                onclick={(e) => handleDeleteItem(e, item.instanceId)}
              >
                <circle cx="0" cy="0" r="14" fill="#D9383A" stroke="#FFFFFF" stroke-width="2.5" />
                <path
                  d="M -5 -5 L 5 5 M 5 -5 L -5 5"
                  stroke="#FFFFFF"
                  stroke-width="2.6"
                  stroke-linecap="round"
                />
              </g>

              <!-- Top-Right Resize Handle (↙↗ diagonal double-arrow) -->
              <g
                class="handle-resize"
                transform={`translate(${renderSize + 8}, -8)`}
                role="button"
                tabindex="0"
                aria-label={`Resize ${tpl.name}`}
                onpointerdown={(e) => handleResizePointerDown(e, item)}
              >
                <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke="#1E2538" stroke-width="2.5" />
                <path
                  d="M -5 5 L 5 -5 M 0 -5 L 5 -5 L 5 0 M -5 0 L -5 5 L 0 5"
                  fill="none"
                  stroke="#1E2538"
                  stroke-width="2.3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
            {/if}
          </g>
        {/if}
      {/each}
    </svg>
  </div>

  <!-- ======================== CUSTOMIZATION SIDEBAR (RESPONSIVE DRAWER ON MOBILE) ======================== -->
  <aside class="sidebar" aria-label="Christmas house decorations">
    <div class="sidebar-header">
      <div>
        <h2>Decorations</h2>
        <p>Tap to place · Edit to paint</p>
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
            <DecorationSvg template={item} size={52} />
          </button>
          <div class="deco-meta">
            <span class="deco-name">{item.name}</span>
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

<!-- High z-index Room Preview & PNG/JPG Screenshot Export Modal -->
{#if previewDataUrl}
  <RoomPreviewModal
    {previewDataUrl}
    onDownload={handleDownloadScreenshot}
    onClose={() => (previewDataUrl = null)}
  />
{/if}

<style>
  .interior-shell {
    width: 100vw;
    height: 100vh;
    height: 100dvh;
    display: grid;
    grid-template-columns: 1fr 300px;
    overflow: hidden;
    background: #241914;
  }

  .room-stage {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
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

  .handle-delete {
    cursor: pointer;
  }

  .handle-resize {
    cursor: nesw-resize;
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

  .room-top-bar {
    position: absolute;
    top: 14px;
    left: 14px;
    right: 14px;
    z-index: 15;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    pointer-events: none;
  }

  .top-pill {
    pointer-events: auto;
    border: 2px solid rgba(255, 255, 255, 0.78);
    background: rgba(20, 24, 52, 0.82);
    color: #ffffff;
    font-size: 0.86rem;
    font-weight: 700;
    padding: 8px 16px;
    border-radius: 999px;
    cursor: pointer;
    backdrop-filter: blur(8px);
    white-space: nowrap;
  }

  .top-pill:hover {
    background: #d9383a;
    border-color: #ffffff;
  }

  .top-pill.accent {
    background: #1f7a53;
    border-color: rgba(255, 255, 255, 0.85);
  }

  .top-pill.accent:hover {
    background: #176141;
  }

  /* Sidebar */
  .sidebar {
    background: #fff9f0;
    border-left: 3px solid #d6bfa6;
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
  }

  .sidebar-header {
    padding: 14px 16px 12px;
    background: #f5e8d6;
    border-bottom: 1.5px solid #e2cdb5;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .sidebar-header h2 {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 800;
    color: #2b2627;
  }

  .sidebar-header p {
    margin: 2px 0 0;
    font-size: 0.75rem;
    color: #6b5b4f;
    font-weight: 600;
  }

  .clear-btn {
    border: 1.5px solid #d9383a;
    background: #ffffff;
    color: #d9383a;
    font-size: 0.74rem;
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
    padding: 10px 12px;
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
  }

  .deco-card:hover {
    border-color: #d9383a;
  }

  .deco-card.custom {
    background: #fff8eb;
    border-color: #f0b857;
  }

  .deco-preview-btn {
    border: none;
    background: #f8f2e9;
    border-radius: 10px;
    width: 60px;
    height: 60px;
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
    font-size: 0.85rem;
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

  .edit-btn {
    background: #f0e4d4;
    color: #2b2627;
  }

  /* ==================== MOBILE / TABLET RESPONSIVE LAYOUT ==================== */
  @media (max-width: 860px) {
    .interior-shell {
      grid-template-columns: 1fr;
      grid-template-rows: 54dvh 46dvh;
    }

    .sidebar {
      border-left: none;
      border-top: 3px solid #d6bfa6;
    }

    .sidebar-list {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      padding: 8px 10px;
      align-content: start;
    }

    .deco-card {
      padding: 6px 8px;
      gap: 8px;
    }

    .deco-preview-btn {
      width: 48px;
      height: 48px;
    }

    .top-pill {
      font-size: 0.78rem;
      padding: 7px 12px;
    }

    .room-top-bar {
      top: 10px;
      left: 10px;
      right: 54px;
    }
  }
</style>
