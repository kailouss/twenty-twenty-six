<script lang="ts">
  import {
    CHARACTER_COLORS,
    darkenHex,
    type CharacterAccessory,
    type CharacterConfig,
    type CharacterShape,
  } from '../lib/characterConfig';

  interface Props {
    initialConfig: CharacterConfig;
    onConfirm: (config: CharacterConfig) => void;
  }

  let { initialConfig, onConfirm }: Props = $props();

  let name = $state(initialConfig.name);
  let color = $state(initialConfig.color);
  let shape = $state<CharacterShape>(initialConfig.shape);
  let accessory = $state<CharacterAccessory>(initialConfig.accessory);

  let darkColor = $derived(darkenHex(color, 0.22));

  const shapes: { id: CharacterShape; label: string }[] = [
    { id: 'bean', label: 'Bean' },
    { id: 'fluffy', label: 'Fluffy' },
    { id: 'pill', label: 'Pill' },
  ];

  const accessories: { id: CharacterAccessory; label: string }[] = [
    { id: 'crown', label: 'Crown' },
    { id: 'flower', label: 'Flower' },
    { id: 'santa-hat', label: 'Santa Hat' },
    { id: 'antlers', label: 'Antlers' },
    { id: 'beanie', label: 'Beanie' },
    { id: 'antennae', label: 'Antennae' },
    { id: 'none', label: 'None' },
  ];

  function handleSubmit(e: Event) {
    e.preventDefault();
    onConfirm({
      name: name.trim(),
      color,
      shape,
      accessory,
    });
  }
</script>

<div class="creator-backdrop" role="dialog" aria-modal="true" aria-label="Create your Christmas character">
  <form class="creator-card" onsubmit={handleSubmit}>
    <div class="creator-header">
      <h2>Create Your Character</h2>
      <p>Customize your holiday astronaut before takeoff!</p>
    </div>

    <div class="creator-body">
      <!-- Live Flat-Vector Character Preview -->
      <div class="preview-box">
        <svg viewBox="-65 -85 130 155" class="preview-svg" aria-label="Live character preview">
          <ellipse cx="0" cy="48" rx="34" ry="8" fill="#C7D2DC" />

          <!-- Legs -->
          <path d="M -10 22 L -10 46 L -22 46" fill="none" stroke={darkColor} stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M 10 22 L 10 46 L 23 46" fill="none" stroke={color} stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
          <!-- Arms waving cheerfully -->
          <path d="M -26 -2 Q -42 -10 -48 -26" fill="none" stroke={darkColor} stroke-width="4.5" stroke-linecap="round" />
          <path d="M 26 -2 Q 42 -10 48 -26" fill="none" stroke={color} stroke-width="4.5" stroke-linecap="round" />

          <!-- Body Shape -->
          {#if shape === 'fluffy'}
            <path
              d="M 0 -46 C 14 -50, 22 -42, 28 -30 C 38 -24, 38 -10, 33 2 C 38 14, 30 28, 18 30 C 8 36, -8 36, -18 30 C -30 28, -38 14, -33 2 C -38 -10, -38 -24, -28 -30 C -22 -42, -14 -50, 0 -46 Z"
              fill={color}
            />
          {:else if shape === 'pill'}
            <rect x="-28" y="-44" width="56" height="76" rx="28" fill={color} />
          {:else}
            <path
              d="M 0 -46 C 23 -46, 31 -22, 31 2 C 31 24, 18 32, 0 32 C -18 32, -31 24, -31 2 C -31 -22, -23 -46, 0 -46 Z"
              fill={color}
            />
          {/if}

          <!-- Accessory -->
          {#if accessory === 'crown'}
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
          {:else if accessory === 'flower'}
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
          {:else if accessory === 'santa-hat'}
            <g transform="translate(0, -44) rotate(-6)">
              <path d="M -22 4 C -16 -22, 6 -28, 26 -10 C 16 -12, 8 -8, 16 4 Z" fill="#D9383A" />
              <rect x="-24" y="0" width="46" height="10" rx="5" fill="#FFFFFF" />
              <circle cx="27" cy="-9" r="6.5" fill="#FFFFFF" />
            </g>
          {:else if accessory === 'antlers'}
            <g stroke="#7D421F" stroke-width="4" stroke-linecap="round" fill="none">
              <path d="M -14 -42 L -22 -66 M -18 -54 L -29 -57 M -19 -56 L -12 -64" />
              <path d="M 14 -42 L 22 -66 M 18 -54 L 29 -57 M 19 -56 L 12 -64" />
            </g>
          {:else if accessory === 'beanie'}
            <g transform="translate(0, -40)">
              <path d="M -27 4 C -27 -18, 27 -18, 27 4 Z" fill="#8C6249" />
              <rect x="-28" y="-2" width="56" height="10" rx="5" fill="#FFFDF7" />
              <circle cx="0" cy="-16" r="6" fill="#FFFDF7" />
            </g>
          {:else if accessory === 'antennae'}
            <g stroke={darkColor} stroke-width="4" stroke-linecap="round">
              <line x1="-12" y1="-42" x2="-18" y2="-58" />
              <line x1="12" y1="-42" x2="18" y2="-58" />
            </g>
            <circle cx="-18" cy="-60" r="5.5" fill={color} />
            <circle cx="18" cy="-60" r="5.5" fill={color} />
          {/if}

          <!-- Face -->
          <g transform="translate(0, -12)">
            <ellipse cx="-9" cy="-3" rx="3.8" ry="6" fill="#1A1A1A" />
            <ellipse cx="9" cy="-3" rx="3.8" ry="6" fill="#1A1A1A" />
            <circle cx="-7.8" cy="-5" r="1.2" fill="#FFFFFF" />
            <circle cx="10.2" cy="-5" r="1.2" fill="#FFFFFF" />
            <path d="M -12 7 L 12 7 C 11 19, -11 19, -12 7 Z" fill="#1A1A1A" />
            <path d="M -4 14 Q 0 11 4 14 Q 0 17 -4 14 Z" fill="#E86B94" />
          </g>
        </svg>
        {#if name.trim()}
          <span class="name-tag">{name.trim()}</span>
        {/if}
      </div>

      <!-- Controls -->
      <div class="options-col">
        <div class="field">
          <label for="char-name-input">Your Name</label>
          <input
            id="char-name-input"
            type="text"
            maxlength="22"
            placeholder="Enter your name..."
            bind:value={name}
          />
        </div>

        <div class="field">
          <span class="label">Body Style</span>
          <div class="pill-row">
            {#each shapes as s}
              <button
                type="button"
                class={['opt-pill', { active: shape === s.id }]}
                onclick={() => (shape = s.id)}
              >
                {s.label}
              </button>
            {/each}
          </div>
        </div>

        <div class="field">
          <span class="label">Color</span>
          <div class="swatch-row">
            {#each CHARACTER_COLORS as c}
              <button
                type="button"
                class={['swatch', { active: color.toLowerCase() === c.hex.toLowerCase() }]}
                style={`background:${c.hex};`}
                aria-label={c.name}
                onclick={() => (color = c.hex)}
              ></button>
            {/each}
            <label class="custom-swatch" title="Custom color">
              <input type="color" bind:value={color} />
              <span>+</span>
            </label>
          </div>
        </div>

        <div class="field">
          <span class="label">Accessory</span>
          <div class="pill-row wrap">
            {#each accessories as acc}
              <button
                type="button"
                class={['opt-pill', { active: accessory === acc.id }]}
                onclick={() => (accessory = acc.id)}
              >
                {acc.label}
              </button>
            {/each}
          </div>
        </div>
      </div>
    </div>

    <div class="creator-footer">
      <button type="submit" class="confirm-btn">Continue to Launch →</button>
    </div>
  </form>
</div>

<style>
  .creator-backdrop {
    position: fixed;
    inset: 0;
    z-index: 900;
    background: rgba(12, 20, 44, 0.56);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }

  .creator-card {
    width: 100%;
    max-width: 680px;
    max-height: 92dvh;
    background: #fffdf9;
    border: 2px solid #e6d6c3;
    border-radius: 24px;
    box-shadow: 0 28px 64px rgba(10, 16, 38, 0.42);
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .creator-header {
    padding: 16px 22px;
    background: #f8efe4;
    border-bottom: 1.5px solid #e8d8c5;
  }

  .creator-header h2 {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 900;
    color: #2b2627;
  }

  .creator-header p {
    margin: 3px 0 0;
    font-size: 0.85rem;
    color: #6b5b4f;
  }

  .creator-body {
    padding: 20px 22px;
    display: grid;
    grid-template-columns: 210px 1fr;
    gap: 22px;
    overflow-y: auto;
    align-items: center;
  }

  .preview-box {
    background: radial-gradient(circle at center, #ffffff 0%, #edf4f9 100%);
    border: 2px dashed #d6c3ad;
    border-radius: 18px;
    padding: 14px 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .preview-svg {
    width: 168px;
    height: 196px;
  }

  .name-tag {
    background: #141834;
    color: #fff6cc;
    font-size: 0.82rem;
    font-weight: 800;
    padding: 4px 12px;
    border-radius: 999px;
    max-width: 180px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .options-col {
    display: flex;
    flex-direction: column;
    gap: 13px;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .field label,
  .field .label {
    font-size: 0.76rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #6b5b4f;
  }

  .field input[type='text'] {
    border: 1.5px solid #decbb6;
    border-radius: 10px;
    padding: 9px 12px;
    font-size: 0.95rem;
    font-weight: 700;
    color: #1e2538;
    background: #ffffff;
  }

  .pill-row {
    display: flex;
    gap: 7px;
  }

  .pill-row.wrap {
    flex-wrap: wrap;
  }

  .opt-pill {
    border: 1.5px solid #decbb6;
    background: #ffffff;
    color: #2b2627;
    font-size: 0.8rem;
    font-weight: 700;
    padding: 7px 12px;
    border-radius: 999px;
    cursor: pointer;
  }

  .opt-pill.active {
    background: #d9383a;
    border-color: #d9383a;
    color: #ffffff;
  }

  .swatch-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .swatch {
    width: 28px;
    height: 28px;
    border-radius: 999px;
    border: 2px solid rgba(43, 38, 39, 0.25);
    cursor: pointer;
    transition: transform 0.12s ease;
  }

  .swatch.active {
    border-color: #141834;
    box-shadow: 0 0 0 3px #ffd166;
    transform: scale(1.12);
  }

  .custom-swatch {
    width: 28px;
    height: 28px;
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

  .custom-swatch input {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
  }

  .creator-footer {
    padding: 14px 22px;
    background: #f8efe4;
    border-top: 1.5px solid #e8d8c5;
    display: flex;
    justify-content: flex-end;
  }

  .confirm-btn {
    border: none;
    background: #1f7a53;
    color: #ffffff;
    font-size: 0.98rem;
    font-weight: 800;
    padding: 12px 26px;
    border-radius: 999px;
    cursor: pointer;
    box-shadow: 0 8px 20px rgba(31, 122, 83, 0.32);
  }

  .confirm-btn:hover {
    background: #176141;
  }

  @media (max-width: 660px) {
    .creator-body {
      grid-template-columns: 1fr;
      justify-items: center;
      gap: 14px;
      padding: 14px 16px;
    }

    .preview-svg {
      width: 120px;
      height: 140px;
    }

    .options-col {
      width: 100%;
    }
  }
</style>
