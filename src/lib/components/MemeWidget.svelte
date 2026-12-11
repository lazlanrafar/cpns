<script lang="ts">
  import { memeStore, type MemeMood } from '$lib/meme.svelte';

  let {
    mood,
    seed = 0,
    resultModal = false
  }: {
    mood: MemeMood;
    seed?: number;
    resultModal?: boolean;
  } = $props();

  let showModal = $state(false);
  let lastModalMood = $state<MemeMood | null>(null);

  const item = $derived(memeStore.pick(mood, seed));

  $effect(() => {
    if (resultModal && memeStore.enabled && lastModalMood !== mood) {
      showModal = true;
      lastModalMood = mood;
    }
  });
</script>

{#if memeStore.enabled}
  <!-- Modal Selebrasi / Penyemangat saat baru selesai ujian -->
  {#if resultModal && showModal}
    <div
      class="meme-modal-backdrop"
      role="dialog"
      tabindex="-1"
      aria-modal="true"
      aria-label="Reaksi Hasil Ujian"
      onclick={(e) => {
        if (e.target === e.currentTarget) showModal = false;
      }}
      onkeydown={(e) => {
        if (e.key === 'Escape') showModal = false;
      }}
    >
      <div class="meme-modal-card">
        <div class="meme-frame modal-frame">
          <img
            src={item.src}
            alt={item.caption}
            style:object-position={item.position ?? 'center'}
          />
          <div class="impact-caption">{item.caption}</div>
        </div>
        <div class="meme-modal-bar">
          <button type="button" class="btn btn-secondary btn-sm" onclick={() => memeStore.shuffle()}>
            Ganti Meme
          </button>
          <button type="button" class="btn btn-primary btn-sm" onclick={() => (showModal = false)}>
            Lihat Nilai &amp; Pembahasan
          </button>
        </div>
      </div>
    </div>
  {/if}

  <!-- Floating Reaction Meme di Pojok Kanan Bawah -->
  <div class="meme-dock" aria-live="polite">
    {#if memeStore.minimized}
      <button
        type="button"
        class="meme-pill"
        onclick={() => memeStore.setMinimized(false)}
        title="Buka floating meme"
      >
        <span class="pill-dot"></span>
        Buka Meme
      </button>
    {:else}
      {#key `${item.id}-${memeStore.popTick}`}
        <div class="meme-float">
          <div class="float-controls">
            <span class="float-badge mono">{item.isGif ? 'GIF' : 'MEME'}</span>
            <div class="float-btns">
              <button
                type="button"
                class="icon-btn"
                title="Ganti meme lain"
                onclick={() => memeStore.shuffle()}
              >
                Acak
              </button>
              <button
                type="button"
                class="icon-btn"
                title="Kecilkan meme"
                onclick={() => memeStore.setMinimized(true)}
              >
                —
              </button>
            </div>
          </div>

          <div class="meme-frame">
            <img
              src={item.src}
              alt={item.caption}
              style:object-position={item.position ?? 'center'}
            />
            <div class="impact-caption">{item.caption}</div>
          </div>
        </div>
      {/key}
    {/if}
  </div>
{/if}

<style>
  .meme-dock {
    position: fixed;
    right: 20px;
    bottom: 20px;
    z-index: 45;
  }

  .meme-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 9px 14px;
    border-radius: 999px;
    border: 1.5px solid var(--ink);
    background: #fef9c3;
    color: var(--ink);
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 6px 20px rgba(22, 22, 20, 0.16);
  }

  .pill-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #ca8a04;
  }

  .meme-float {
    width: 264px;
    background: #161614;
    border: 2px solid #161614;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 12px 30px rgba(22, 22, 20, 0.25);
    animation: meme-pop 0.26s cubic-bezier(0.22, 1.25, 0.36, 1);
  }

  @keyframes meme-pop {
    0% {
      opacity: 0;
      transform: translateY(14px) scale(0.92) rotate(-1.5deg);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1) rotate(0deg);
    }
  }

  .float-controls {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 6px 8px;
    background: #161614;
    color: #ffffff;
  }

  .float-badge {
    font-size: 0.68rem;
    font-weight: 600;
    color: #facc15;
    letter-spacing: 0.05em;
  }

  .float-btns {
    display: flex;
    gap: 4px;
  }

  .icon-btn {
    border: 1px solid rgba(255, 255, 255, 0.2);
    background: rgba(255, 255, 255, 0.08);
    color: #ffffff;
    border-radius: 4px;
    padding: 2px 7px;
    font-size: 0.72rem;
    font-weight: 600;
    cursor: pointer;
  }

  .icon-btn:hover {
    background: rgba(255, 255, 255, 0.2);
  }

  .meme-frame {
    position: relative;
    width: 100%;
    aspect-ratio: 4 / 3;
    background: #000000;
    overflow: hidden;
  }

  .meme-frame.modal-frame {
    aspect-ratio: 16 / 11;
  }

  .meme-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  /* Classic bold meme caption overlay */
  .impact-caption {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    padding: 22px 10px 9px;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.88) 0%, rgba(0, 0, 0, 0.45) 65%, transparent 100%);
    color: #ffffff;
    font-weight: 800;
    font-size: 0.82rem;
    line-height: 1.25;
    text-align: center;
    letter-spacing: 0.02em;
    text-shadow:
      -1px -1px 0 #000,
      1px -1px 0 #000,
      -1px 1px 0 #000,
      1px 1px 0 #000;
  }

  .modal-frame .impact-caption {
    font-size: 1.05rem;
    padding: 28px 14px 12px;
  }

  /* Result Reaction Modal */
  .meme-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 70;
    background: rgba(22, 22, 20, 0.6);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  .meme-modal-card {
    width: 100%;
    max-width: 440px;
    background: var(--surface);
    border: 2px solid var(--ink);
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 20px 44px rgba(0, 0, 0, 0.35);
    animation: meme-pop 0.28s cubic-bezier(0.22, 1.25, 0.36, 1);
  }

  .meme-modal-bar {
    padding: 12px 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    background: var(--surface);
  }

  @media (max-width: 640px) {
    .meme-dock {
      right: 12px;
      bottom: 12px;
    }

    .meme-float {
      width: 210px;
    }
  }
</style>
