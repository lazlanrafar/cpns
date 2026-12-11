<script lang="ts">
  import '../app.css';
  import { onMount } from 'svelte';
  let { children } = $props();
  let stars = $state<number | null>(null);

  onMount(async () => {
    try {
      const res = await fetch('https://api.github.com/repos/lazlanrafar/cpns');
      if (res.ok) stars = (await res.json()).stargazers_count;
    } catch {
      /* offline: tombol tetap tampil tanpa angka */
    }
  });
</script>

<div class="app-shell">
  <div class="app-main">{@render children()}</div>
  <footer class="site-footer">
    <div class="container site-footer-row">
      <span>Proyek open source untuk latihan SKD CPNS.</span>
      <a href="https://github.com/lazlanrafar/cpns" target="_blank" rel="noopener noreferrer">
        github.com/lazlanrafar/cpns
      </a>
      <a class="star-btn" href="https://github.com/lazlanrafar/cpns" target="_blank" rel="noopener noreferrer">
        ★ Star{stars !== null ? ` · ${stars}` : ''}
      </a>
    </div>
  </footer>
</div>

<style>
  .app-main {
    flex: 1;
  }

  .site-footer {
    border-top: 1px solid var(--border);
    padding: 16px 0;
    font-size: 0.85rem;
    color: var(--ink-muted);
  }

  .site-footer-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px 16px;
    flex-wrap: wrap;
  }

  .site-footer a {
    color: var(--ink);
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .site-footer a.star-btn {
    text-decoration: none;
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-sm);
    padding: 3px 10px;
    background: var(--surface);
  }

  .app-shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
</style>
