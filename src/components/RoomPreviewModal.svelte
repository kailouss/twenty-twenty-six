<script lang="ts">
  interface Props {
    previewDataUrl: string;
    onDownload: (format: 'png' | 'jpg') => void;
    onClose: () => void;
  }

  let { previewDataUrl, onDownload, onClose }: Props = $props();
</script>

<div class="preview-backdrop" role="dialog" aria-modal="true" aria-label="Room preview and screenshot download">
  <div class="preview-card">
    <div class="preview-header">
      <div>
        <h2>Room Preview &amp; Screenshot</h2>
        <p>Save your decorated Christmas gingerbread house as PNG or JPG.</p>
      </div>
      <button class="close-btn" onclick={onClose} aria-label="Close preview">✕</button>
    </div>

    <div class="preview-body">
      <img src={previewDataUrl} alt="Preview of your decorated Christmas gingerbread house" class="preview-img" />
    </div>

    <div class="preview-footer">
      <button class="btn secondary" onclick={onClose}>Keep Editing</button>
      <div class="download-group">
        <button class="btn jpg" onclick={() => onDownload('jpg')}>⬇ Save .JPG</button>
        <button class="btn png" onclick={() => onDownload('png')}>⬇ Save .PNG</button>
      </div>
    </div>
  </div>
</div>

<style>
  .preview-backdrop {
    position: fixed;
    inset: 0;
    z-index: 1000;
    background: rgba(12, 17, 40, 0.78);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }

  .preview-card {
    width: 100%;
    max-width: 920px;
    max-height: 92vh;
    background: #fffdf9;
    border-radius: 22px;
    border: 2px solid #e6d6c3;
    box-shadow: 0 28px 70px rgba(8, 12, 30, 0.5);
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .preview-header {
    padding: 16px 20px;
    background: #f7ede0;
    border-bottom: 1px solid #e7d7c4;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }

  .preview-header h2 {
    margin: 0;
    font-size: 1.15rem;
    font-weight: 800;
    color: #2b2627;
  }

  .preview-header p {
    margin: 3px 0 0;
    font-size: 0.84rem;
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
    flex-shrink: 0;
  }

  .preview-body {
    padding: 16px 20px;
    background: #1b1615;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: auto;
  }

  .preview-img {
    display: block;
    width: 100%;
    max-height: 62vh;
    object-fit: contain;
    border-radius: 12px;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
  }

  .preview-footer {
    padding: 14px 20px;
    background: #f7ede0;
    border-top: 1px solid #e7d7c4;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  .download-group {
    display: flex;
    gap: 10px;
  }

  .btn {
    border: none;
    font-size: 0.88rem;
    font-weight: 800;
    padding: 10px 18px;
    border-radius: 10px;
    cursor: pointer;
  }

  .btn.secondary {
    background: #ffffff;
    border: 1.5px solid #d6c3ad;
    color: #2b2627;
  }

  .btn.jpg {
    background: #d9383a;
    color: #ffffff;
  }

  .btn.jpg:hover {
    background: #ba2b2d;
  }

  .btn.png {
    background: #1f7a53;
    color: #ffffff;
  }

  .btn.png:hover {
    background: #176141;
  }
</style>
