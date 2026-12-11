<script lang="ts">
  import { parseQuestionPrompt, renderMathHtml } from '$lib/mathFormat';

  let {
    question,
    subtopic
  }: {
    question: string;
    subtopic: string;
  } = $props();

  const parsed = $derived(parseQuestionPrompt(question, subtopic));

  // Bacaan bernomor "(1) ... (2) ..." ditampilkan per kalimat agar mudah dibaca.
  const passage = $derived.by(() => {
    if (parsed.kind !== 'text') return null;
    const lines = parsed.text.split(/\\n|\n/).map((l) => l.trim()).filter(Boolean);
    const idx = lines.findIndex((l) => /^\(1\)\s/.test(l) && /\s\(2\)\s/.test(l));
    if (idx < 0) return null;
    return {
      before: lines.slice(0, idx),
      items: lines[idx].split(/\s+(?=\(\d\)\s)/).map((t) => ({
        n: t.match(/^\((\d)\)/)?.[1] ?? '',
        text: t.replace(/^\(\d\)\s*/, '')
      })),
      after: lines.slice(idx + 1)
    };
  });
</script>

{#if parsed.kind === 'formula'}
  <div class="math-block">
    <p class="math-lead">{parsed.lead}</p>

    {#if parsed.givens.length > 0}
      <div class="given-row">
        <span class="given-label">Diketahui:</span>
        {#each parsed.givens as g}
          <span class="given-chip">{@html renderMathHtml(g)}</span>
        {/each}
      </div>
    {/if}

    <div class="formula-stage" aria-label={question}>
      <div class="formula-expr">
        {@html renderMathHtml(parsed.expression)}
        <span class="m-op">=</span>
        <span class="formula-q">?</span>
      </div>
    </div>
  </div>
{:else if parsed.kind === 'series'}
  <div class="math-block">
    <p class="math-lead">{parsed.lead}</p>
    <div class="series-stage" aria-label={question}>
      {#each parsed.tokens as tok, i}
        <span class="series-tile mono {tok === '?' ? 'missing' : ''}">{tok}</span>
        {#if i < parsed.tokens.length - 1}
          <span class="series-sep" aria-hidden="true">›</span>
        {/if}
      {/each}
    </div>
  </div>
{:else if parsed.kind === 'compare'}
  <div class="math-block">
    <p class="math-lead">{parsed.lead}</p>
    <div class="compare-table" role="table" aria-label={question}>
      <div class="compare-col">
        <div class="compare-head">{parsed.leftLabel}</div>
        <div class="compare-val">{@html renderMathHtml(parsed.leftExpr)}</div>
      </div>
      <div class="compare-col">
        <div class="compare-head">{parsed.rightLabel}</div>
        <div class="compare-val">{@html renderMathHtml(parsed.rightExpr)}</div>
      </div>
    </div>
    <p class="compare-tail">{parsed.tail}</p>
  </div>
{:else if passage}
  <div class="passage">
    {#each passage.before as t}<p class="q-prompt q-intro">{t}</p>{/each}
    <ol class="passage-list">
      {#each passage.items as it}
        <li><span class="passage-no">{it.n}</span><span>{it.text}</span></li>
      {/each}
    </ol>
    {#each passage.after as t}<p class="q-prompt q-ask">{t}</p>{/each}
  </div>
{:else}
  <p class="q-prompt">{parsed.text}</p>
{/if}

<style>
  .q-prompt {
    margin: 0 0 20px;
    font-size: 1.02rem;
    line-height: 1.68;
    white-space: pre-line;
  }

  .passage {
    margin: 0 0 20px;
  }

  .passage .q-prompt {
    margin: 0 0 12px;
  }

  .q-intro {
    color: var(--ink-muted);
    font-weight: 500;
  }

  .q-ask {
    margin: 14px 0 0 !important;
    font-weight: 600;
  }

  .passage-list {
    list-style: none;
    margin: 0;
    padding: 4px 16px;
    background: var(--surface-alt);
    border: 1px solid var(--border);
    border-radius: var(--radius);
  }

  .passage-list li {
    display: flex;
    gap: 12px;
    padding: 10px 0;
    line-height: 1.65;
    font-size: 1rem;
  }

  .passage-list li + li {
    border-top: 1px solid var(--border);
  }

  .passage-no {
    flex: none;
    width: 24px;
    height: 24px;
    margin-top: 2px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: var(--ink);
    color: var(--surface);
    font-size: 0.78rem;
    font-weight: 700;
  }

  .math-block {
    margin: 0 0 22px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .math-lead {
    margin: 0;
    font-size: 0.96rem;
    color: var(--ink-muted);
    font-weight: 500;
  }

  .given-row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .given-label {
    font-size: 0.84rem;
    font-weight: 600;
    color: var(--ink-soft);
  }

  .given-chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 10px;
    border-radius: var(--radius-sm);
    background: var(--surface-alt);
    border: 1px solid var(--border);
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-size: 0.96rem;
    font-weight: 500;
    color: var(--ink);
  }

  .formula-stage {
    padding: 22px 20px;
    background: var(--surface-alt);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow-x: auto;
    display: flex;
    justify-content: center;
  }

  .formula-expr {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px 4px;
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-size: 1.28rem;
    font-weight: 500;
    line-height: 1.4;
    color: var(--ink);
  }

  .formula-q {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 30px;
    height: 32px;
    padding: 0 8px;
    border-radius: var(--radius-sm);
    border: 1.5px dashed var(--accent);
    background: var(--accent-soft);
    color: var(--accent);
    font-weight: 700;
    font-size: 1.08rem;
  }

  /* Deret Angka Tiles */
  .series-stage {
    padding: 18px 16px;
    background: var(--surface-alt);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 8px;
  }

  .series-tile {
    min-width: 48px;
    height: 44px;
    padding: 0 12px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border-strong);
    background: var(--surface);
    color: var(--ink);
    font-size: 1.08rem;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .series-tile.missing {
    border: 2px dashed var(--accent);
    background: var(--accent-soft);
    color: var(--accent);
    font-weight: 700;
  }

  .series-sep {
    color: var(--ink-soft);
    font-size: 1rem;
    font-weight: 600;
    user-select: none;
  }

  /* Perbandingan Kuantitatif Table (P | Q) */
  .compare-table {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    overflow: hidden;
    background: var(--surface);
  }

  .compare-col {
    display: flex;
    flex-direction: column;
  }

  .compare-col:first-child {
    border-right: 1px solid var(--border-strong);
  }

  .compare-head {
    padding: 8px 14px;
    text-align: center;
    background: var(--surface-alt);
    border-bottom: 1px solid var(--border);
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-weight: 700;
    font-size: 0.96rem;
    color: var(--ink);
  }

  .compare-val {
    padding: 18px 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-size: 1.15rem;
    font-weight: 500;
    color: var(--ink);
    min-height: 70px;
  }

  .compare-tail {
    margin: 0;
    font-size: 0.95rem;
    color: var(--ink);
  }

  /* Math typography primitives inside {@html renderMathHtml(...)} */
  :global(.m-frac) {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    vertical-align: middle;
    margin: 0 5px;
    line-height: 1.15;
  }

  :global(.m-frac .m-num) {
    padding: 0 7px 4px;
    border-bottom: 2px solid var(--ink);
    display: inline-flex;
    align-items: center;
    gap: 3px;
  }

  :global(.m-frac .m-den) {
    padding: 4px 7px 0;
    display: inline-flex;
    align-items: center;
    gap: 3px;
  }

  :global(.m-frac-sm) {
    font-size: 0.84em;
    margin: 0 3px;
  }

  :global(.m-frac-sm .m-num) {
    padding: 0 4px 2px;
    border-bottom-width: 1.5px;
  }

  :global(.m-frac-sm .m-den) {
    padding: 2px 4px 0;
  }

  :global(.m-sqrt) {
    display: inline-flex;
    align-items: stretch;
    vertical-align: middle;
    margin: 0 3px;
  }

  :global(.m-rad) {
    font-size: 1.12em;
    line-height: 1.1;
    padding-right: 1px;
    font-weight: 600;
  }

  :global(.m-rad-body) {
    border-top: 2px solid var(--ink);
    padding: 1px 4px 0 3px;
    line-height: 1.15;
  }

  :global(.m-sup) {
    font-size: 0.66em;
    line-height: 0;
    vertical-align: super;
    margin-left: 1px;
    font-weight: 600;
  }

  :global(.m-var) {
    font-family: Georgia, 'Times New Roman', serif;
    font-style: italic;
    font-weight: 600;
    font-size: 1.08em;
    padding: 0 1px;
  }

  :global(.m-op) {
    color: var(--ink-muted);
    padding: 0 3px;
    font-weight: 600;
  }

  :global(.m-word) {
    color: var(--ink-muted);
    padding: 0 4px;
    font-weight: 600;
  }

  @media (max-width: 560px) {
    .formula-expr {
      font-size: 1.05rem;
    }

    .series-tile {
      min-width: 40px;
      height: 38px;
      font-size: 0.96rem;
    }

    .compare-val {
      font-size: 1rem;
    }
  }
</style>
