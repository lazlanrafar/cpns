<script lang="ts">
  import '../app.css';
  let { children } = $props();
</script>

<div class="app-shell">
  <div class="app-main">{@render children()}</div>
  <footer class="site-footer">
    <div class="container site-footer-row">
      <span>Proyek open source untuk latihan SKD CPNS.</span>
      <a href="https://github.com/lazlanrafar/cpns" target="_blank" rel="noopener noreferrer">
        github.com/lazlanrafar/cpns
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
    gap: 8px 16px;
    flex-wrap: wrap;
  }

  .site-footer a {
    color: var(--ink);
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .app-shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
</style>
