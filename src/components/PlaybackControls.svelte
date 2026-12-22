<script lang="ts">
  import { ANIMATION_ACTS, TOTAL_DURATION, getActForTime } from '../lib/createRocketTimeline';

  interface Props {
    currentTime: number;
    isPlaying: boolean;
    speed: number;
    cleanMode: boolean;
    onTogglePlay: () => void;
    onRestart: () => void;
    onSeek: (time: number) => void;
    onSpeedChange: (speed: number) => void;
    onToggleCleanMode: () => void;
  }

  let {
    currentTime,
    isPlaying,
    speed,
    cleanMode,
    onTogglePlay,
    onRestart,
    onSeek,
    onSpeedChange,
    onToggleCleanMode,
  }: Props = $props();

  const speeds = [0.5, 1, 2];
  let activeAct = $derived(getActForTime(currentTime));

  function handleScrub(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    onSeek(parseFloat(input.value));
  }
</script>

{#if cleanMode}
  <button class="clean-restore-btn" onclick={onToggleCleanMode} aria-label="Show playback controls">
    Show Controls
  </button>
{:else}
  <div class="controls-bar" role="region" aria-label="Animation playback controls">
    <div class="controls-top">
      <div class="transport">
        <button class="btn primary" onclick={onTogglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button class="btn" onclick={onRestart} aria-label="Restart animation">
          Restart
        </button>
        <div class="speed-group" role="group" aria-label="Playback speed">
          {#each speeds as s}
            <button
              class={['btn speed-btn', { active: speed === s }]}
              onclick={() => onSpeedChange(s)}
            >
              {s}x
            </button>
          {/each}
        </div>
      </div>

      <div class="status">
        <span class="act-pill">{activeAct.label}</span>
        <span class="time-readout">
          {currentTime.toFixed(1)}s / {TOTAL_DURATION.toFixed(1)}s
        </span>
        <button class="btn ghost" onclick={onToggleCleanMode}>
          Clean View
        </button>
      </div>
    </div>

    <div class="scrubber-wrap">
      <input
        class="scrubber"
        type="range"
        min="0"
        max={TOTAL_DURATION}
        step="0.05"
        value={currentTime}
        oninput={handleScrub}
        aria-label="Timeline position in seconds"
      />
      <div class="act-markers">
        {#each ANIMATION_ACTS as act}
          <button
            class={['act-marker', { current: activeAct.id === act.id }]}
            style={`width: ${((act.end - act.start) / TOTAL_DURATION) * 100}%`}
            onclick={() => onSeek(act.start)}
            title={`Jump to ${act.label} (${act.start}s)`}
          >
            {act.label}
          </button>
        {/each}
      </div>
    </div>
  </div>
{/if}

<style>
  .controls-bar {
    width: 100%;
    max-width: 1280px;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(20, 24, 52, 0.08);
    border-radius: 16px;
    padding: 14px 18px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    box-shadow: 0 10px 30px rgba(20, 24, 52, 0.08);
  }

  .controls-top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .transport,
  .status,
  .speed-group {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .btn {
    border: 1px solid rgba(20, 24, 52, 0.12);
    background: #ffffff;
    color: #1e2538;
    font-size: 0.85rem;
    font-weight: 600;
    padding: 7px 14px;
    border-radius: 10px;
    cursor: pointer;
    transition: transform 0.12s ease, background 0.15s ease, border-color 0.15s ease;
  }

  .btn:hover {
    background: #f1f5f9;
  }

  .btn:active {
    transform: scale(0.97);
  }

  .btn.primary {
    background: #2ea8e6;
    border-color: #2ea8e6;
    color: #ffffff;
  }

  .btn.primary:hover {
    background: #2290c9;
  }

  .btn.speed-btn {
    padding: 7px 10px;
  }

  .btn.speed-btn.active {
    background: #141834;
    border-color: #141834;
    color: #ffffff;
  }

  .btn.ghost {
    background: transparent;
    border-color: transparent;
    color: #5b677d;
  }

  .btn.ghost:hover {
    background: rgba(20, 24, 52, 0.06);
    color: #141834;
  }

  .act-pill {
    font-size: 0.8rem;
    font-weight: 700;
    color: #141834;
    background: #e6eef2;
    padding: 5px 11px;
    border-radius: 999px;
  }

  .time-readout {
    font-variant-numeric: tabular-nums;
    font-size: 0.85rem;
    font-weight: 600;
    color: #475569;
    min-width: 92px;
    text-align: right;
  }

  .scrubber-wrap {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .scrubber {
    width: 100%;
    accent-color: #2ea8e6;
    cursor: pointer;
  }

  .act-markers {
    display: flex;
    width: 100%;
    gap: 4px;
  }

  .act-marker {
    border: none;
    background: #edf2f7;
    color: #64748b;
    font-size: 0.72rem;
    font-weight: 600;
    padding: 4px 6px;
    border-radius: 6px;
    cursor: pointer;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: background 0.15s ease, color 0.15s ease;
  }

  .act-marker:hover {
    background: #dbe6ef;
    color: #1e293b;
  }

  .act-marker.current {
    background: #2ea8e6;
    color: #ffffff;
  }

  .clean-restore-btn {
    position: fixed;
    bottom: 18px;
    right: 18px;
    z-index: 20;
    border: none;
    background: rgba(20, 24, 52, 0.78);
    color: #ffffff;
    font-size: 0.8rem;
    font-weight: 600;
    padding: 8px 14px;
    border-radius: 999px;
    cursor: pointer;
    backdrop-filter: blur(8px);
  }

  .clean-restore-btn:hover {
    background: rgba(20, 24, 52, 0.94);
  }
</style>
