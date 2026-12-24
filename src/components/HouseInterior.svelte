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
  import IllustratedPineTree from './svg/IllustratedPineTree.svelte';
  import {
    DEFAULT_CHARACTER,
    darkenHex,
    formatMerryChristmas,
    type CharacterConfig,
  } from '../lib/characterConfig';

  interface Props {
    character?: CharacterConfig;
    onBackOutside: () => void;
  }

  let { character = DEFAULT_CHARACTER, onBackOutside }: Props = $props();
  let charDarkColor = $derived(darkenHex(character.color, 0.22));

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

  // Interactive room states
  let isSidebarOpen = $state(true);
  let isFireLit = $state(true);
  let wallFrameImage = $state<string | null>(null);
  let frameFileInput: HTMLInputElement | undefined = $state();

  // Preview & screenshot export state
  let previewDataUrl = $state<string | null>(null);
  let exportCanvas: HTMLCanvasElement | null = null;

  let roomSvg: SVGSVGElement | undefined = $state();
  let draggingId = $state<string | null>(null);
  let dragOffset = $state({ x: 0, y: 0 });
  let resizingId = $state<string | null>(null);
  let resizeStartDist = $state(40);
  let resizeStartScale = $state(1);
  let rotatingId = $state<string | null>(null);
  let rotateStartAngle = $state(0);
  let rotateInitialDeg = $state(0);

  // 2D flat side-profile stairs steps ascending left -> right on far right behind dining table
  const flatSteps = [
    { x: 930, y: 472, railTopY: 360 },
    { x: 990, y: 404, railTopY: 292 },
    { x: 1050, y: 336, railTopY: 224 },
    { x: 1110, y: 268, railTopY: 156 },
    { x: 1170, y: 200, railTopY: 88 },
    { x: 1230, y: 132, railTopY: 82 },
  ];

  function getTemplate(id: string): DecorationTemplate | undefined {
    return catalog.find((c) => c.id === id);
  }

  function getSmartSpawnPoint(templateId: string): { x: number; y: number } {
    const jitter = () => Math.round((Math.random() - 0.5) * 44);
    if (templateId.startsWith('chandelier')) return { x: 640 + jitter(), y: 120 };
    if (templateId.startsWith('socks')) return { x: 320 + jitter(), y: 405 };
    if (templateId.startsWith('christmas-ball') || templateId.startsWith('star') || templateId.startsWith('candy-cane')) {
      return { x: 685 + jitter(), y: 365 + jitter() };
    }
    if (templateId.startsWith('gift')) return { x: 685 + jitter(), y: 605 };
    if (templateId.startsWith('candle') || templateId.startsWith('flowers')) return { x: 1055 + jitter(), y: 495 };
    if (templateId.startsWith('wreath')) return { x: 320, y: 270 };
    if (templateId.startsWith('ribbon') || templateId.startsWith('christmas-leafs')) return { x: 1040 + jitter(), y: 310 };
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
      rotation: 0,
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

  // Must select an item FIRST before it can be dragged/moved!
  function handleItemPointerDown(e: PointerEvent, item: PlacedDecoration) {
    e.stopPropagation();
    if (selectedInstanceId !== item.instanceId) {
      selectedInstanceId = item.instanceId;
      draggingId = null;
      return;
    }
    roomSvg?.setPointerCapture(e.pointerId);
    const pt = toRoomCoords(e);
    draggingId = item.instanceId;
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

  function handleRotatePointerDown(e: PointerEvent, item: PlacedDecoration) {
    e.stopPropagation();
    roomSvg?.setPointerCapture(e.pointerId);
    const pt = toRoomCoords(e);
    rotatingId = item.instanceId;
    selectedInstanceId = item.instanceId;
    rotateStartAngle = Math.atan2(pt.y - item.y, pt.x - item.x) * (180 / Math.PI);
    rotateInitialDeg = item.rotation;
  }

  function handleRoomPointerMove(e: PointerEvent) {
    if (rotatingId) {
      const target = placedItems.find((it) => it.instanceId === rotatingId);
      if (!target) return;
      const pt = toRoomCoords(e);
      const currAngle = Math.atan2(pt.y - target.y, pt.x - target.x) * (180 / Math.PI);
      const nextRot = Math.round(rotateInitialDeg + (currAngle - rotateStartAngle));
      placedItems = placedItems.map((it) =>
        it.instanceId === rotatingId ? { ...it, rotation: nextRot } : it
      );
      return;
    }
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
    rotatingId = null;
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

  function handleWallFrameClick(e: Event) {
    e.stopPropagation();
    frameFileInput?.click();
  }

  function handleFrameFileChange(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        wallFrameImage = reader.result;
      }
    };
    reader.readAsDataURL(file);
    input.value = '';
  }

  function handleToggleFire(e: Event) {
    e.stopPropagation();
    isFireLit = !isFireLit;
  }

  async function handleOpenPreview() {
    if (!roomSvg) return;
    selectedInstanceId = null;
    await tick();

    const clone = roomSvg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', '1920');
    clone.setAttribute('height', '1080');
    // Reveal the foreground selfie character ONLY on the preview & saved screenshot!
    clone.querySelector('#screenshot-selfie-character')?.setAttribute('display', 'inline');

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

        // Stamp personalized "MERRY CHRISTMAS (NAME)" festive banner on saved screenshot!
        const bannerText = formatMerryChristmas(character.name);
        ctx.save();
        ctx.font = '900 58px system-ui, -apple-system, Segoe UI, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const textWidth = Math.min(1680, ctx.measureText(bannerText).width + 110);
        const pillX = (1920 - textWidth) / 2;
        const pillY = 26;
        const pillH = 86;

        // Festive crimson & gold greeting pill at top-center
        ctx.fillStyle = 'rgba(20, 24, 52, 0.78)';
        ctx.beginPath();
        ctx.roundRect(pillX, pillY, textWidth, pillH, 43);
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#FFD166';
        ctx.stroke();

        ctx.fillStyle = '#FFF6CC';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
        ctx.shadowBlur = 10;
        ctx.fillText(bannerText, 960, pillY + pillH / 2 + 2);
        ctx.restore();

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

<!-- Hidden file picker for the interactive wall picture frame -->
<input
  bind:this={frameFileInput}
  type="file"
  accept="image/*"
  class="hidden-file-input"
  onchange={handleFrameFileChange}
/>

<div class={['interior-shell', { 'sidebar-closed': !isSidebarOpen }]}>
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

    <!-- Side-edge arrow tab to collapse / expand the Decorations sidebar -->
    <button
      class="sidebar-edge-tab"
      onclick={() => (isSidebarOpen = !isSidebarOpen)}
      aria-label={isSidebarOpen ? 'Hide decorations sidebar' : 'Show decorations sidebar'}
      title={isSidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
    >
      <span class="edge-arrow-desktop">{isSidebarOpen ? '›' : '‹'}</span>
      <span class="edge-arrow-mobile">{isSidebarOpen ? '⌄' : '⌃'}</span>
    </button>

    <svg
      bind:this={roomSvg}
      viewBox="0 0 1280 720"
      preserveAspectRatio="xMidYMid meet"
      class="room-svg"
      role="img"
      aria-label="Inside the cozy 2-storey gingerbread house with Christmas tree, interactive fireplace, uploadable picture frame, couch, dining table, and 2D flat stairs"
      onpointerdown={() => (selectedInstanceId = null)}
      onpointermove={handleRoomPointerMove}
      onpointerup={handleRoomPointerUp}
      onpointercancel={handleRoomPointerUp}
    >
      <!-- ======================== DEPTH, LIGHTING & CLIP DEFS ======================== -->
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
        <linearGradient id="couch-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FBF5EB" />
          <stop offset="100%" stop-color="#DFCBB0" />
        </linearGradient>
        <clipPath id="wall-frame-clip">
          <rect x="-46" y="-60" width="92" height="120" rx="4" />
        </clipPath>
      </defs>

      <!-- ======================== ROOM ARCHITECTURE WITH GINGERBREAD OUTLINES ======================== -->
      <rect x="0" y="0" width="1280" height="548" fill="url(#wall-grad)" />
      <rect x="0" y="396" width="1280" height="142" fill="#E6D2B8" opacity="0.65" />
      <rect x="0" y="392" width="1280" height="8" fill="#C9AB89" stroke="#5C3218" stroke-width="2" />

      <!-- Ceiling gingerbread wood beams + scalloped cream icing trim -->
      <rect x="0" y="0" width="1280" height="82" fill="url(#ceiling-grad)" stroke="#4A2510" stroke-width="3" />
      <path
        d="M 0 82 Q 40 94 80 82 Q 120 94 160 82 Q 200 94 240 82 Q 280 94 320 82 Q 360 94 400 82 Q 440 94 480 82 Q 520 94 560 82 Q 600 94 640 82 Q 680 94 720 82 Q 760 94 800 82 Q 840 94 880 82 Q 920 94 960 82 Q 1000 94 1040 82 Q 1080 94 1120 82 Q 1160 94 1200 82 Q 1240 94 1280 82"
        fill="none"
        stroke="#FFFDF7"
        stroke-width="6"
        stroke-linecap="round"
        opacity="0.88"
      />
      <rect x="190" y="0" width="30" height="86" fill="#A66134" stroke="#4A2510" stroke-width="2.5" />
      <rect x="625" y="0" width="30" height="86" fill="#A66134" stroke="#4A2510" stroke-width="2.5" />
      <rect x="1040" y="0" width="30" height="86" fill="#A66134" stroke="#4A2510" stroke-width="2.5" />
      <rect x="0" y="534" width="1280" height="18" fill="#8C4E27" stroke="#4A2510" stroke-width="2.5" />
      <rect x="0" y="534" width="1280" height="4" fill="#B87042" />

      <!-- Rich Wood Plank Floor -->
      <rect x="0" y="548" width="1280" height="172" fill="url(#floor-grad)" stroke="#4A2510" stroke-width="2.5" />
      <rect x="0" y="548" width="1280" height="14" fill="#4A2510" opacity="0.24" />
      <line x1="0" y1="586" x2="1280" y2="586" stroke="#5C3218" stroke-width="2.2" opacity="0.45" />
      <line x1="0" y1="628" x2="1280" y2="628" stroke="#5C3218" stroke-width="2.2" opacity="0.45" />
      <line x1="0" y1="674" x2="1280" y2="674" stroke="#5C3218" stroke-width="2.2" opacity="0.45" />

      <!-- ======================== INTERACTIVE WALL PICTURE FRAME (UPLOAD IMAGE!) ======================== -->
      <g
        id="wall-picture-frame"
        transform="translate(116, 260)"
        class="interactive-prop"
        role="button"
        tabindex="0"
        aria-label="Upload custom photo into wall picture frame"
        onpointerdown={(e) => e.stopPropagation()}
        onclick={handleWallFrameClick}
      >
        <rect x="-56" y="-70" width="112" height="140" rx="8" fill="#8C4E27" stroke="#4A2510" stroke-width="3" />
        <rect x="-46" y="-60" width="92" height="120" rx="4" fill="#F3F5F8" stroke="#FFFDF7" stroke-width="2.2" />
        <g clip-path="url(#wall-frame-clip)">
          {#if wallFrameImage}
            <image
              href={wallFrameImage}
              x="-46"
              y="-60"
              width="92"
              height="120"
              preserveAspectRatio="xMidYMid slice"
            />
          {:else}
            <image
              href="/placeholder.png"
              x="-38"
              y="-52"
              width="76"
              height="74"
              preserveAspectRatio="xMidYMid meet"
            />
            <text
              x="0"
              y="34"
              text-anchor="middle"
              fill="#5A6472"
              font-size="9.5"
              font-weight="800"
            >
              insert image
            </text>
            <text
              x="0"
              y="47"
              text-anchor="middle"
              fill="#5A6472"
              font-size="9.5"
              font-weight="800"
            >
              here
            </text>
          {/if}
        </g>
      </g>

      <!-- ======================== FIREPLACE (CLICK FIRE TO PUT OUT / IGNITE!) ======================== -->
      <g transform="translate(320, 548)">
        {#if isFireLit}
          <ellipse cx="0" cy="-70" rx="260" ry="220" fill="url(#fireplace-warm-glow)" />
        {/if}

        <!-- Cozy round braided rug -->
        <ellipse cx="16" cy="64" rx="145" ry="38" fill="#6E201D" opacity="0.32" transform="translate(0, 6)" />
        <ellipse cx="16" cy="64" rx="140" ry="36" fill="#A62B2E" stroke="#4A2510" stroke-width="2.5" />
        <ellipse cx="16" cy="64" rx="114" ry="27" fill="#F2E4CE" stroke="#5C3218" stroke-width="1.8" />
        <ellipse cx="16" cy="64" rx="86" ry="18" fill="#D9383A" />

        <!-- Brick chimney -->
        <rect x="-86" y="-468" width="172" height="310" fill="url(#brick-grad)" stroke="#4A2510" stroke-width="3" />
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

        <!-- Fireplace hearth & icing mantle -->
        <rect x="-104" y="-158" width="208" height="158" rx="6" fill="url(#brick-grad)" stroke="#4A2510" stroke-width="3" />
        <rect x="-118" y="-176" width="236" height="24" rx="8" fill="#FFFDF7" stroke="#5C3218" stroke-width="2.8" />
        <rect x="-114" y="-158" width="228" height="7" rx="3" fill="#E6D8C5" />

        <!-- Clickable Firebox to put out / ignite the fire! -->
        <g
          id="fireplace-firebox"
          class="interactive-prop"
          role="button"
          tabindex="0"
          aria-label={isFireLit ? 'Put out fireplace fire' : 'Ignite fireplace fire'}
          onpointerdown={(e) => e.stopPropagation()}
          onclick={handleToggleFire}
        >
          <path d="M -56 0 L -56 -88 Q 0 -124 56 -88 L 56 0 Z" fill="#211718" stroke="#4A2510" stroke-width="3" />
          <rect x="-36" y="-16" width="72" height="12" rx="6" fill="#6E3B1B" stroke="#3B1E0D" stroke-width="2" />
          <rect x="-28" y="-22" width="56" height="10" rx="5" fill="#8C4E27" stroke="#3B1E0D" stroke-width="2" transform="rotate(-8)" />
          {#if isFireLit}
            <g class="fireplace-flame">
              <path d="M -30 -14 C -36 -52, -10 -78, 0 -94 C 14 -74, 36 -50, 28 -14 Z" fill="#EB5E3C" />
              <path d="M -18 -14 C -22 -42, -6 -58, 2 -72 C 10 -56, 22 -40, 16 -14 Z" fill="#FFD166" />
              <path d="M -9 -14 C -10 -30, -2 -40, 1 -48 C 6 -38, 12 -28, 8 -14 Z" fill="#FFF6CC" />
            </g>
          {:else}
            <!-- Soft dim embers when fire is put out -->
            <ellipse cx="0" cy="-14" rx="22" ry="5" fill="#EB5E3C" opacity="0.25" />
          {/if}
        </g>

        <rect x="-114" y="-8" width="228" height="16" rx="4" fill="#8A4437" stroke="#4A2510" stroke-width="2.6" />
      </g>

      <!-- ======================== SNOWY NIGHT WINDOW (BACK-CENTER) ======================== -->
      <g transform="translate(505, 285)" stroke="#4A2510" stroke-width="2.6" stroke-linejoin="round">
        <rect x="-54" y="-82" width="108" height="164" rx="8" fill="#9E582B" />
        <rect x="-42" y="-70" width="84" height="140" rx="4" fill="#13244A" stroke="#FFFDF7" stroke-width="2" />
        <circle cx="16" cy="-40" r="14" fill="#FFF6CC" stroke="none" />
        <circle cx="-20" cy="-30" r="2.5" fill="#FFFFFF" stroke="none" />
        <circle cx="-8" cy="14" r="3" fill="#FFFFFF" stroke="none" />
        <circle cx="22" cy="28" r="2.5" fill="#FFFFFF" stroke="none" />
        <path d="M -42 52 Q 0 40 42 52 L 42 70 L -42 70 Z" fill="#EAF3FC" stroke="none" />
        <rect x="-4" y="-70" width="8" height="140" fill="#9E582B" stroke="#4A2510" stroke-width="2" />
        <rect x="-42" y="-4" width="84" height="8" fill="#9E582B" stroke="#4A2510" stroke-width="2" />
        <rect x="-60" y="76" width="120" height="14" rx="5" fill="#B56835" />
      </g>

      <!-- ======================== 2D FLAT STAIRS ON FAR RIGHT (RIGHT BEHIND DINING TABLE!) ======================== -->
      <g id="flat-stairs" stroke="#3B1E0D" stroke-width="3" stroke-linejoin="round">
        <!-- Vertical brown wooden balusters rising from each step up to the diagonal handrail (matching reference sketch!) -->
        {#each flatSteps as st}
          <polygon
            points={`${st.x + 12},${st.y} ${st.x + 42},${st.y} ${st.x + 42},${st.railTopY - 26} ${st.x + 12},${st.railTopY}`}
            fill="#B57245"
          />
        {/each}

        <!-- Clean 2D flat stepped white/cream stair body ascending left -> right -->
        <path
          d="M 930 548
             L 930 472 L 990 472
             L 990 404 L 1050 404
             L 1050 336 L 1110 336
             L 1110 268 L 1170 268
             L 1170 200 L 1230 200
             L 1230 132 L 1280 132
             L 1280 548 Z"
          fill="#FFFDF7"
        />
        <!-- Crisp gingerbread tread caps on each 2D flat step -->
        {#each flatSteps as st}
          <rect x={st.x - 2} y={st.y - 6} width="64" height="10" rx="3" fill="#B56835" />
        {/each}

        <!-- Diagonal top handrail bar -->
        <line x1="922" y1="364" x2="1282" y2="56" stroke="#3B1E0D" stroke-width="14" stroke-linecap="round" />
        <line x1="922" y1="364" x2="1282" y2="56" stroke="#B57245" stroke-width="7" stroke-linecap="round" />
      </g>

      <!-- ======================== ILLUSTRATED CHRISTMAS TREE (NEAR CENTER!) ======================== -->
      <g transform="translate(685, 622)">
        <ellipse cx="0" cy="8" rx="126" ry="20" fill="#5E3517" opacity="0.38" />
        <IllustratedPineTree showStar={true} outlined={true} />
      </g>

      <!-- ======================== DINING TABLE & CHAIRS (RIGHT IN FRONT OF STAIRS!) ======================== -->
      <g transform="translate(1055, 574)" stroke="#4A2510" stroke-width="2.4" stroke-linejoin="round">
        <ellipse cx="0" cy="48" rx="156" ry="18" fill="#5E3517" opacity="0.34" stroke="none" />
        <g transform="translate(-118, -24)">
          <rect x="-24" y="-68" width="12" height="118" rx="4" fill="#7D421F" />
          <rect x="-24" y="-62" width="44" height="12" rx="4" fill="#A66134" />
          <rect x="-24" y="-36" width="44" height="10" rx="3" fill="#A66134" />
          <rect x="-24" y="-4" width="52" height="12" rx="4" fill="#B86B36" />
          <rect x="16" y="4" width="10" height="46" rx="3" fill="#7D421F" />
        </g>
        <g transform="translate(118, -24)">
          <rect x="12" y="-68" width="12" height="118" rx="4" fill="#7D421F" />
          <rect x="-20" y="-62" width="44" height="12" rx="4" fill="#A66134" />
          <rect x="-20" y="-36" width="44" height="10" rx="3" fill="#A66134" />
          <rect x="-28" y="-4" width="52" height="12" rx="4" fill="#B86B36" />
          <rect x="-26" y="4" width="10" height="46" rx="3" fill="#7D421F" />
        </g>
        <rect x="-94" y="-34" width="14" height="82" rx="4" fill="#6E3B1B" />
        <rect x="80" y="-34" width="14" height="82" rx="4" fill="#6E3B1B" />
        <rect x="-122" y="-48" width="244" height="18" rx="6" fill="#8C4E27" />
        <path d="M -116 -48 L 116 -48 L 110 -14 Q 78 -4 48 -16 Q 0 -4 -48 -16 Q -78 -4 -110 -14 Z" fill="#FFFDF7" />
        <path d="M -50 -48 L 50 -48 L 46 -8 Q 0 4 -46 -8 Z" fill="#D9383A" />
      </g>

      <!-- ======================== COZY COUCH (FRONT OF FIREPLACE) ======================== -->
      <g transform="translate(325, 624)" stroke="#4A2510" stroke-width="2.5" stroke-linejoin="round">
        <ellipse cx="0" cy="40" rx="136" ry="17" fill="#5E3517" opacity="0.36" stroke="none" />
        <rect x="-102" y="18" width="14" height="24" rx="4" fill="#6E3B1B" />
        <rect x="88" y="18" width="14" height="24" rx="4" fill="#6E3B1B" />
        <rect x="-112" y="-58" width="224" height="66" rx="16" fill="url(#couch-grad)" />
        <rect x="-102" y="-48" width="96" height="44" rx="12" fill="#FBF5EB" />
        <rect x="6" y="-48" width="96" height="44" rx="12" fill="#FBF5EB" />
        <rect x="-122" y="-12" width="244" height="36" rx="12" fill="#D6C0A3" />
        <rect x="-126" y="-32" width="28" height="56" rx="12" fill="url(#couch-grad)" />
        <rect x="98" y="-32" width="28" height="56" rx="12" fill="url(#couch-grad)" />
        <path d="M -88 -54 Q -52 -62 -28 -44 L -22 18 Q -42 28 -62 16 Q -78 26 -92 14 Z" fill="#5BB894" />
        <path d="M -78 -48 Q -52 -54 -36 -40 L -32 10 Q -50 18 -64 8 Z" fill="#7CD4B2" opacity="0.65" stroke="none" />
      </g>

      <!-- Subtle room edge vignette -->
      <rect x="0" y="0" width="1280" height="720" fill="url(#room-vignette)" pointer-events="none" />

      <!-- ======================== USER-PLACED INTERACTIVE DECORATIONS ======================== -->
      {#each placedItems as item (item.instanceId)}
        {@const tpl = getTemplate(item.templateId)}
        {#if tpl}
          {@const renderSize = tpl.defaultSize * item.scale}
          {@const isSelected = selectedInstanceId === item.instanceId}
          <g
            transform={`translate(${item.x}, ${item.y}) rotate(${item.rotation}) translate(${-renderSize / 2}, ${-renderSize / 2})`}
            class={['placed-item', { selected: isSelected }]}
            onpointerdown={(e) => handleItemPointerDown(e, item)}
          >
            <!-- Full-square invisible hitbox so the entire square is easy to click/drag! -->
            <rect
              class="item-square-hitbox"
              x="-8"
              y="-8"
              width={renderSize + 16}
              height={renderSize + 16}
              rx="10"
              fill={isSelected ? 'rgba(255, 209, 102, 0.1)' : 'transparent'}
              stroke={isSelected ? '#FFD166' : 'none'}
              stroke-width={isSelected ? '3' : '0'}
              stroke-dasharray={isSelected ? '7 5' : 'none'}
            />

            <g pointer-events="none">
              <DecorationSvg template={tpl} size={renderSize} />
            </g>

            {#if isSelected}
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

              <!-- Bottom-Right Curving Rotate/Tilt Handle (↻) -->
              <g
                class="handle-rotate"
                transform={`translate(${renderSize + 8}, ${renderSize + 8})`}
                role="button"
                tabindex="0"
                aria-label={`Rotate ${tpl.name}`}
                onpointerdown={(e) => handleRotatePointerDown(e, item)}
              >
                <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke="#1E2538" stroke-width="2.5" />
                <path
                  d="M 5 -3 A 6 6 0 1 0 6 2 M 2 -5 L 6 -3 L 4 1"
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

      <!-- ======================== SCREENSHOT SELFIE CHARACTER (SHOWN ONLY IN PREVIEW / SAVED PHOTO) ======================== -->
      <g
        id="screenshot-selfie-character"
        display="none"
        transform="translate(1075, 648) rotate(-8) scale(3.3)"
        pointer-events="none"
      >
        <!-- Soft dark foreground drop shadow so the selfie pops off the room -->
        <ellipse cx="4" cy="4" rx="34" ry="44" fill="#141834" opacity="0.24" />

        <!-- Back arm extended off-frame as if holding the camera for the selfie -->
        <path
          d="M 24 0 Q 44 12 62 32"
          fill="none"
          stroke={charDarkColor}
          stroke-width="6"
          stroke-linecap="round"
        />

        <!-- Cheerful waving / peace-sign front arm -->
        <g transform="translate(-26, -2)">
          <path
            d="M 0 0 Q -18 -8 -24 -26"
            fill="none"
            stroke={character.color}
            stroke-width="5.5"
            stroke-linecap="round"
          />
          <!-- Cute little peace-sign fingers -->
          <path
            d="M -24 -26 L -29 -36 M -24 -26 L -19 -36"
            fill="none"
            stroke={character.color}
            stroke-width="3.6"
            stroke-linecap="round"
          />
        </g>

        <!-- Customized Body Shape -->
        {#if character.shape === 'fluffy'}
          <path
            d="M 0 -46 C 14 -50, 22 -42, 28 -30 C 38 -24, 38 -10, 33 2 C 38 14, 30 28, 18 30 C 8 36, -8 36, -18 30 C -30 28, -38 14, -33 2 C -38 -10, -38 -24, -28 -30 C -22 -42, -14 -50, 0 -46 Z"
            fill={character.color}
            stroke="#FFFFFF"
            stroke-width="1.6"
          />
        {:else if character.shape === 'pill'}
          <rect x="-28" y="-44" width="56" height="76" rx="28" fill={character.color} stroke="#FFFFFF" stroke-width="1.6" />
        {:else}
          <path
            d="M 0 -46 C 23 -46, 31 -22, 31 2 C 31 24, 18 32, 0 32 C -18 32, -31 24, -31 2 C -31 -22, -23 -46, 0 -46 Z"
            fill={character.color}
            stroke="#FFFFFF"
            stroke-width="1.6"
          />
          <path
            d="M -25 -12 C -29 2, -26 24, -4 31 C -18 30, -31 22, -31 2 C -31 -12, -28 -25, -21 -34 C -24 -26, -24 -19, -25 -12 Z"
            fill={charDarkColor}
            opacity="0.4"
          />
        {/if}

        <!-- Customized Head Accessory -->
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
          <g stroke={charDarkColor} stroke-width="4" stroke-linecap="round">
            <line x1="-12" y1="-42" x2="-18" y2="-58" />
            <line x1="12" y1="-42" x2="18" y2="-58" />
          </g>
          <circle cx="-18" cy="-60" r="5.5" fill={character.color} />
          <circle cx="18" cy="-60" r="5.5" fill={character.color} />
        {/if}

        <!-- Happy Selfie Face (smiling with rosy cheeks!) -->
        <g transform="translate(-2, -14)">
          <ellipse cx="-9" cy="-4" rx="3.8" ry="6" fill="#1A1A1A" />
          <ellipse cx="9" cy="-4" rx="3.8" ry="6" fill="#1A1A1A" />
          <circle cx="-7.6" cy="-6.2" r="1.3" fill="#FFFFFF" />
          <circle cx="10.4" cy="-6.2" r="1.3" fill="#FFFFFF" />
          <ellipse cx="-16" cy="4" rx="4.5" ry="2.5" fill="#FF8FAB" opacity="0.65" />
          <ellipse cx="16" cy="4" rx="4.5" ry="2.5" fill="#FF8FAB" opacity="0.65" />
          <path d="M -12 6 L 12 6 C 11 19, -11 19, -12 6 Z" fill="#1A1A1A" />
          <path d="M -4.5 14 Q 0 10.5 4.5 14 Q 0 17.5 -4.5 14 Z" fill="#E86B94" />
        </g>

        <!-- Festive selfie sparkles around character -->
        <path d="M -38 -48 L -35 -41 L -28 -38 L -35 -35 L -38 -28 L -41 -35 L -48 -38 L -41 -41 Z" fill="#FFD166" />
        <circle cx="34" cy="-44" r="3" fill="#FFF6CC" />
      </g>
    </svg>
  </div>

  <!-- ======================== TOGGLEABLE CUSTOMIZATION SIDEBAR ======================== -->
  {#if isSidebarOpen}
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
  {/if}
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
  .hidden-file-input {
    display: none;
  }

  .interior-shell {
    width: 100vw;
    height: 100vh;
    height: 100dvh;
    display: grid;
    grid-template-columns: 1fr 300px;
    overflow: hidden;
    background: #241914;
  }

  .interior-shell.sidebar-closed {
    grid-template-columns: 1fr;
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

  .interactive-prop {
    cursor: pointer;
    transition: filter 0.14s ease;
  }

  .interactive-prop:hover {
    filter: brightness(1.08);
  }

  .placed-item {
    cursor: pointer;
  }

  .placed-item.selected {
    cursor: grab;
  }

  .placed-item.selected:active {
    cursor: grabbing;
  }

  .handle-delete {
    cursor: pointer;
  }

  .handle-resize {
    cursor: nesw-resize;
  }

  .handle-rotate {
    cursor: grab;
  }

  .handle-rotate:active {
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

  .top-right-group {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .top-pill {
    pointer-events: auto;
    border: 2px solid rgba(255, 255, 255, 0.78);
    background: rgba(20, 24, 52, 0.82);
    color: #ffffff;
    font-size: 0.84rem;
    font-weight: 700;
    padding: 8px 15px;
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

  /* Side-edge arrow toggle tab docked on the room/sidebar border */
  .sidebar-edge-tab {
    position: absolute;
    top: 50%;
    right: 0;
    transform: translateY(-50%);
    z-index: 20;
    width: 28px;
    height: 68px;
    border: 2px solid #d6bfa6;
    border-right: none;
    border-radius: 14px 0 0 14px;
    background: #fff9f0;
    color: #4a2510;
    font-size: 1.5rem;
    font-weight: 800;
    line-height: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: -4px 0 14px rgba(20, 12, 8, 0.28);
    transition: background 0.14s ease, width 0.14s ease;
  }

  .sidebar-edge-tab:hover {
    background: #ffd166;
    width: 34px;
  }

  .edge-arrow-mobile {
    display: none;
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

    .interior-shell.sidebar-closed {
      grid-template-rows: 1fr;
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
      font-size: 0.74rem;
      padding: 6px 11px;
    }

    .room-top-bar {
      top: 10px;
      left: 10px;
      right: 10px;
    }

    .sidebar-edge-tab {
      top: auto;
      right: auto;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 68px;
      height: 26px;
      border: 2px solid #d6bfa6;
      border-bottom: none;
      border-radius: 14px 14px 0 0;
      box-shadow: 0 -4px 12px rgba(20, 12, 8, 0.25);
    }

    .sidebar-edge-tab:hover {
      width: 68px;
      height: 30px;
    }

    .edge-arrow-desktop {
      display: none;
    }

    .edge-arrow-mobile {
      display: inline;
      font-size: 1.2rem;
    }
  }
</style>
