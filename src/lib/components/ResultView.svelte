<script lang="ts">
  import { goto } from '$app/navigation';
  import MemeWidget from '$lib/components/MemeWidget.svelte';
  import QuestionPrompt from '$lib/components/QuestionPrompt.svelte';
  import { memeStore } from '$lib/meme.svelte';
  import { createLocalSession } from '$lib/storage';
  import { EXAM_CONFIG, type ExamResultPayload, type ExamType, type OptionKey, type Section } from '$lib/types';

  let { result }: { result: ExamResultPayload } = $props();

  type ReviewFilter = 'ALL' | 'EVALUATE' | 'TKP' | 'TIU' | 'TWK';
  let filter = $state<ReviewFilter>('ALL');
  let activeReviewId = $state<number>(0);
  let showAllList = $state(false);
  let startingNext = $state<ExamType | null>(null);

  const OPTIONS: OptionKey[] = ['A', 'B', 'C', 'D', 'E'];
  const examConfig = $derived(EXAM_CONFIG[result.session.examType]);
  const isSingleExam = $derived(result.includedSections.length === 1);

  const otherSections = $derived<Section[]>(
    (['TWK', 'TIU', 'TKP'] as Section[]).filter((s) => s !== result.session.examType)
  );

  $effect(() => {
    filter = 'ALL';
    activeReviewId = result.questions[0]?.id ?? 1;
  });

  const filteredQuestions = $derived.by(() => {
    return result.questions.filter((q) => {
      if (filter === 'ALL') return true;
      if (filter === 'EVALUATE') return q.earnedScore < 5;
      return q.section === filter;
    });
  });

  const activeQuestion = $derived.by(() => {
    const found = filteredQuestions.find((q) => q.id === activeReviewId);
    return found ?? filteredQuestions[0] ?? null;
  });

  function selectFilter(next: ReviewFilter) {
    filter = next;
    const first = result.questions.find((q) => {
      if (next === 'ALL') return true;
      if (next === 'EVALUATE') return q.earnedScore < 5;
      return q.section === next;
    });
    if (first) activeReviewId = first.id;
  }

  function stepReview(delta: number) {
    if (!activeQuestion) return;
    const idx = filteredQuestions.findIndex((q) => q.id === activeQuestion.id);
    const target = filteredQuestions[idx + delta];
    if (target) activeReviewId = target.id;
  }

  async function startOtherExam(nextType: ExamType) {
    if (startingNext) return;
    startingNext = nextType;
    try {
      const next = createLocalSession(result.session.participantName, nextType);
      await goto(`/simulasi/${next.id}`);
    } finally {
      startingNext = null;
    }
  }

  function formatDuration(seconds: number): string {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function scoreChipClass(earned: number): string {
    if (earned === 5) return 'chip-perfect';
    if (earned >= 3) return 'chip-mid';
    return 'chip-low';
  }
</script>

<header class="topbar">
  <div class="container topbar-inner">
    <div class="top-left">
      <a class="back-link" href="/">← Beranda</a>
      <span class="sep"></span>
      <span class="top-title">Hasil {examConfig.shortTitle} · {result.session.participantName}</span>
    </div>

    <div class="top-right">
      <button
        type="button"
        class="meme-toggle {memeStore.enabled ? 'on' : ''}"
        aria-pressed={memeStore.enabled}
        onclick={() => memeStore.toggle()}
      >
        <span class="meme-dot"></span>
        Mode Meme: {memeStore.enabled ? 'ON' : 'OFF'}
      </button>
      <a class="btn btn-secondary btn-sm" href="/">Pilih Tes Lain</a>
    </div>
  </div>
</header>

<main class="container result-main">
  <!-- Ringkasan Nilai -->
  <section class="card summary-card">
    <div class="summary-top">
      <div>
        <div class="tag-row">
          <span class="tag tag-dark">{examConfig.shortTitle}</span>
          <span class="tag {result.evaluation.overallStatus === 'LULUS' ? 'tag-success' : 'tag-danger'}">
            {result.evaluation.overallStatus === 'LULUS' ? 'Lulus Ambang Batas' : 'Belum Lulus Ambang Batas'}
          </span>
        </div>
        <h1>Hasil {examConfig.title}</h1>
        <p class="summary-sub">
          Waktu terpakai <strong class="mono">{formatDuration(result.evaluation.timeUsedSeconds)}</strong>
          dari {examConfig.durationMinutes} menit · Terjawab
          <strong class="mono">{result.session.answeredCount}/{result.session.questionCount}</strong>
        </p>
      </div>

      <div class="score-pill">
        <div class="sp-label">Skor Anda</div>
        <div class="mono sp-value">
          {result.session.totalScore}<span>/{result.session.maxTotalScore}</span>
        </div>
      </div>
    </div>

    <div class="section-grid {isSingleExam ? 'single' : ''}">
      {#each result.includedSections as sec (sec)}
        {@const item = result.sections[sec]!}
        {@const pct = Math.min(100, Math.round((item.earnedScore / item.maxScore) * 100))}
        {@const pgPct = Math.round((item.passingGrade / item.maxScore) * 100)}
        <article class="subtest-box">
          <div class="sb-head">
            <strong>{item.section} — {item.label}</strong>
            <span class="tag {item.passed ? 'tag-success' : 'tag-danger'}">
              {item.passed ? 'Lulus' : 'Belum Lulus'}
            </span>
          </div>
          <div class="sb-score-row">
            <span class="mono sb-num">{item.earnedScore}</span>
            <span class="sb-pg">
              Minimal lulus <strong class="mono">{item.passingGrade}</strong> / {item.maxScore}
            </span>
          </div>
          <div class="bar-track">
            <div class="bar-fill {item.passed ? 'ok' : 'bad'}" style="width: {pct}%"></div>
            <div class="pg-marker" style="left: {pgPct}%" title={`Batas lulus: ${item.passingGrade}`}></div>
          </div>
          <div class="sb-foot">
            <span>
              {item.section === 'TKP' ? 'Soal poin 5' : 'Jawaban benar'}:
              <strong class="mono">{item.correctOrMaxCount}/{item.questionCount}</strong>
            </span>
            <span>Rata-rata <strong class="mono">{result.evaluation.avgSecondsPerQuestion} dtk</strong>/soal</span>
          </div>
        </article>
      {/each}
    </div>
  </section>

  <!-- Evaluasi Tutor -->
  <section class="card eval-card">
    <h2>Evaluasi Tutor</h2>
    <p class="headline">{result.evaluation.headline}</p>
    <p class="time-note">{result.evaluation.timeFeedback}</p>

    <div class="sw-grid">
      <div class="sw-box">
        <h3>Materi Terkuat</h3>
        <ul>
          {#each result.evaluation.strengths as s}
            <li>
              <span>{s.subtopic}</span>
              <strong class="mono">{s.percentage}%</strong>
            </li>
          {/each}
        </ul>
      </div>
      <div class="sw-box">
        <h3>Perlu Dilatih Lagi</h3>
        <ul>
          {#each result.evaluation.weaknesses as w}
            <li>
              <span>{w.subtopic}</span>
              <strong class="mono">{w.percentage}%</strong>
            </li>
          {/each}
        </ul>
      </div>
    </div>

    <div class="rec-box">
      <h3>Saran Belajar</h3>
      <ol>
        {#each result.evaluation.recommendations as rec}
          <li>{rec}</li>
        {/each}
      </ol>
    </div>
  </section>

  <!-- Rincian Per Materi -->
  <section class="card subtopic-card">
    <h2>Rincian per Materi</h2>
    <div class="subtopic-grid">
      {#each result.subtopics as st}
        <div class="subtopic-item">
          <div class="st-top">
            <span class="st-name">{st.subtopic}</span>
            <span class="mono st-score">{st.earnedScore}/{st.maxScore} ({st.percentage}%)</span>
          </div>
          <div class="bar-track thin">
            <div
              class="bar-fill {st.percentage >= 75 ? 'ok' : st.percentage >= 55 ? 'warn' : 'bad'}"
              style="width: {st.percentage}%"
            ></div>
          </div>
        </div>
      {/each}
    </div>
  </section>

  <!-- Pembahasan -->
  <section class="card review-section">
    <div class="review-header">
      <div>
        <h2>Kunci &amp; Pembahasan</h2>
        <p class="muted">Klik nomor soal untuk membaca penjelasan dan tips cepatnya.</p>
      </div>
      <div class="filter-bar">
        <button type="button" class="btn btn-sm {filter === 'ALL' ? 'btn-primary' : 'btn-secondary'}" onclick={() => selectFilter('ALL')}>
          Semua ({result.questions.length})
        </button>
        <button type="button" class="btn btn-sm {filter === 'EVALUATE' ? 'btn-primary' : 'btn-secondary'}" onclick={() => selectFilter('EVALUATE')}>
          Perlu Dipelajari ({result.questions.filter((q) => q.earnedScore < 5).length})
        </button>
        {#if !isSingleExam}
          <button type="button" class="btn btn-sm {filter === 'TKP' ? 'btn-primary' : 'btn-secondary'}" onclick={() => selectFilter('TKP')}>TKP</button>
          <button type="button" class="btn btn-sm {filter === 'TIU' ? 'btn-primary' : 'btn-secondary'}" onclick={() => selectFilter('TIU')}>TIU</button>
          <button type="button" class="btn btn-sm {filter === 'TWK' ? 'btn-primary' : 'btn-secondary'}" onclick={() => selectFilter('TWK')}>TWK</button>
        {/if}
        <button type="button" class="btn btn-sm btn-ghost" onclick={() => (showAllList = !showAllList)}>
          {showAllList ? 'Tampilan 1 per 1' : 'Tampilkan Semua'}
        </button>
      </div>
    </div>

    {#if filteredQuestions.length === 0}
      <div class="empty-review">Semua soal di bagian ini sudah bernilai maksimal (5 poin).</div>
    {:else if !showAllList && activeQuestion}
      <div class="review-nav-grid">
        {#each filteredQuestions as q (q.id)}
          <button
            type="button"
            class="r-num mono {scoreChipClass(q.earnedScore)} {activeQuestion.id === q.id ? 'current' : ''}"
            onclick={() => (activeReviewId = q.id)}
            title={`Nomor ${q.displayNumber} — Skor ${q.earnedScore}/5`}
          >
            {q.displayNumber}
          </button>
        {/each}
      </div>

      <article class="review-card">
        <div class="rc-top">
          <div class="rc-tags">
            <span class="tag tag-dark">{activeQuestion.section}</span>
            <strong class="mono">Soal {activeQuestion.displayNumber}</strong>
            <span class="muted">· {activeQuestion.subtopic}</span>
          </div>
          <span class="tag {activeQuestion.earnedScore === 5 ? 'tag-success' : activeQuestion.earnedScore >= 3 ? 'tag-warning' : 'tag-danger'}">
            Skor +{activeQuestion.earnedScore}/5
          </span>
        </div>

        <QuestionPrompt question={activeQuestion.question} subtopic={activeQuestion.subtopic} />

        {#if activeQuestion.svg}
          <div class="svg-box">{@html activeQuestion.svg}</div>
        {/if}

        <div class="opt-review-list">
          {#each OPTIONS as key}
            {@const isKey = activeQuestion.answer === key}
            {@const isUser = activeQuestion.selectedOption === key}
            {@const tkpPoint = activeQuestion.scores ? activeQuestion.scores[key] : null}
            <div class="opt-review {isKey ? 'is-key' : ''} {isUser && !isKey ? 'is-user-wrong' : ''}">
              <span class="opt-letter mono">{key}</span>
              <span class="opt-body">{activeQuestion.options[key]}</span>
              <span class="opt-badges">
                {#if isUser}
                  <span class="mini-tag user">Pilihan Anda</span>
                {/if}
                {#if activeQuestion.section === 'TKP' && tkpPoint !== null}
                  <span class="mini-tag {tkpPoint === 5 ? 'key' : 'pts'}">Poin {tkpPoint}</span>
                {:else if isKey}
                  <span class="mini-tag key">Kunci (+5)</span>
                {/if}
              </span>
            </div>
          {/each}
        </div>

        <div class="explain-box">
          <h4>Pembahasan</h4>
          <p>{activeQuestion.explanation}</p>
          <div class="tip-box">
            <strong>Tips Tutor:</strong> {activeQuestion.tip}
          </div>
        </div>

        <div class="rc-footer">
          <button
            type="button"
            class="btn btn-secondary"
            disabled={filteredQuestions[0]?.id === activeQuestion.id}
            onclick={() => stepReview(-1)}
          >
            ← Sebelumnya
          </button>
          <span class="mono muted">
            {filteredQuestions.findIndex((q) => q.id === activeQuestion.id) + 1}/{filteredQuestions.length}
          </span>
          <button
            type="button"
            class="btn btn-primary"
            disabled={filteredQuestions[filteredQuestions.length - 1]?.id === activeQuestion.id}
            onclick={() => stepReview(1)}
          >
            Berikutnya →
          </button>
        </div>
      </article>
    {:else}
      <div class="all-review-stack">
        {#each filteredQuestions as q (q.id)}
          <article class="review-card">
            <div class="rc-top">
              <div class="rc-tags">
                <span class="tag tag-dark">{q.section}</span>
                <strong class="mono">Soal {q.displayNumber}</strong>
                <span class="muted">· {q.subtopic}</span>
              </div>
              <span class="tag {q.earnedScore === 5 ? 'tag-success' : q.earnedScore >= 3 ? 'tag-warning' : 'tag-danger'}">
                +{q.earnedScore}/5 (Anda: {q.selectedOption ?? 'Kosong'} · Kunci: {q.answer})
              </span>
            </div>
            <QuestionPrompt question={q.question} subtopic={q.subtopic} />
            {#if q.svg}
              <div class="svg-box">{@html q.svg}</div>
            {/if}
            <div class="opt-review-list">
              {#each OPTIONS as key}
                {@const isKey = q.answer === key}
                {@const isUser = q.selectedOption === key}
                {@const tkpPoint = q.scores ? q.scores[key] : null}
                <div class="opt-review {isKey ? 'is-key' : ''} {isUser && !isKey ? 'is-user-wrong' : ''}">
                  <span class="opt-letter mono">{key}</span>
                  <span class="opt-body">{q.options[key]}</span>
                  <span class="opt-badges">
                    {#if isUser}<span class="mini-tag user">Pilihan Anda</span>{/if}
                    {#if q.section === 'TKP' && tkpPoint !== null}
                      <span class="mini-tag {tkpPoint === 5 ? 'key' : 'pts'}">Poin {tkpPoint}</span>
                    {:else if isKey}
                      <span class="mini-tag key">Kunci</span>
                    {/if}
                  </span>
                </div>
              {/each}
            </div>
            <div class="explain-box">
              <h4>Pembahasan</h4>
              <p>{q.explanation}</p>
              <div class="tip-box"><strong>Tips Tutor:</strong> {q.tip}</div>
            </div>
          </article>
        {/each}
      </div>
    {/if}
  </section>

  <section class="card next-exam-card">
    <div>
      <h2>{isSingleExam ? 'Lanjut ke Tes Lainnya atau Coba Ulang' : 'Coba Simulasi Penuh Lagi (Soal Baru Acak)'}</h2>
      <p class="muted">
        {isSingleExam
          ? 'Setiap percobaan baru mengacak soal berbeda dari bank 330 soal.'
          : 'Mulai ulang untuk mendapatkan paket 110 soal baru yang diacak dari bank 330 soal.'}
      </p>
    </div>
    <div class="next-actions">
      {#if isSingleExam}
        <button
          type="button"
          class="btn btn-secondary"
          disabled={startingNext !== null}
          onclick={() => startOtherExam(result.session.examType)}
        >
          {startingNext === result.session.examType ? 'Mengacak...' : `Ulangi ${examConfig.shortTitle} (Soal Baru)`}
        </button>
        {#each otherSections as sec (sec)}
          {@const cfg = EXAM_CONFIG[sec]}
          <button
            type="button"
            class="btn btn-accent"
            disabled={startingNext !== null}
            onclick={() => startOtherExam(sec)}
          >
            {startingNext === sec ? 'Menyiapkan...' : `Mulai ${cfg.shortTitle} (${cfg.durationMinutes} mnt)`}
          </button>
        {/each}
      {:else}
        <button
          type="button"
          class="btn btn-accent"
          disabled={startingNext !== null}
          onclick={() => startOtherExam('FULL')}
        >
          {startingNext === 'FULL' ? 'Mengacak 110 soal baru...' : 'Simulasi Penuh Lagi (110 Soal Baru)'}
        </button>
        <a class="btn btn-secondary" href="/">Kembali ke Beranda</a>
      {/if}
    </div>
  </section>
</main>

<MemeWidget
  mood={result.evaluation.overallStatus === 'LULUS' ? 'lulus' : 'belum_lulus'}
  resultModal={true}
/>

<style>
  .topbar {
    position: sticky;
    top: 0;
    z-index: 30;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
  }

  .topbar-inner {
    height: 58px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .top-left,
  .top-right {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .back-link {
    font-size: 0.86rem;
    font-weight: 600;
    color: var(--ink-muted);
  }

  .back-link:hover {
    color: var(--ink);
  }

  .sep {
    width: 1px;
    height: 18px;
    background: var(--border);
  }

  .top-title {
    font-size: 0.9rem;
    font-weight: 700;
  }

  .result-main {
    padding-top: 24px;
    padding-bottom: 56px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .summary-card,
  .eval-card,
  .subtopic-card,
  .review-section,
  .next-exam-card {
    padding: 24px 26px;
  }

  .summary-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 18px;
    flex-wrap: wrap;
    padding-bottom: 18px;
    margin-bottom: 18px;
    border-bottom: 1px solid var(--border);
  }

  .tag-row {
    display: flex;
    gap: 8px;
    margin-bottom: 8px;
  }

  h1 {
    margin: 0 0 6px;
    font-size: 1.4rem;
    letter-spacing: -0.02em;
  }

  .summary-sub {
    margin: 0;
    font-size: 0.88rem;
    color: var(--ink-muted);
  }

  .score-pill {
    padding: 12px 18px;
    border-radius: var(--radius-sm);
    background: var(--ink);
    color: #ffffff;
    text-align: right;
    min-width: 170px;
  }

  .sp-label {
    font-size: 0.72rem;
    color: #b8b6ad;
  }

  .sp-value {
    font-size: 1.75rem;
    font-weight: 600;
    line-height: 1.15;
  }

  .sp-value span {
    font-size: 0.9rem;
    font-weight: 500;
    color: #b8b6ad;
  }

  .section-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
  }

  .section-grid.single {
    grid-template-columns: 1fr;
  }

  .subtest-box {
    padding: 16px 18px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
    background: var(--surface-alt);
  }

  .sb-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    font-size: 0.88rem;
    margin-bottom: 8px;
  }

  .sb-score-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: 8px;
  }

  .sb-num {
    font-size: 1.65rem;
    font-weight: 600;
  }

  .sb-pg {
    font-size: 0.82rem;
    color: var(--ink-muted);
  }

  .bar-track {
    position: relative;
    height: 7px;
    border-radius: 999px;
    background: #e4e3dc;
    margin-bottom: 10px;
  }

  .bar-track.thin {
    height: 6px;
    margin-bottom: 0;
  }

  .bar-fill {
    height: 100%;
    border-radius: 999px;
  }

  .bar-fill.ok {
    background: var(--success);
  }

  .bar-fill.warn {
    background: #ca8a04;
  }

  .bar-fill.bad {
    background: var(--danger);
  }

  .pg-marker {
    position: absolute;
    top: -4px;
    width: 2px;
    height: 15px;
    background: var(--ink);
  }

  .sb-foot {
    display: flex;
    justify-content: space-between;
    font-size: 0.82rem;
    color: var(--ink-muted);
  }

  h2 {
    margin: 0 0 6px;
    font-size: 1.08rem;
  }

  .muted {
    margin: 0;
    font-size: 0.85rem;
    color: var(--ink-soft);
  }

  .headline {
    margin: 6px 0 10px;
    font-size: 0.94rem;
  }

  .time-note {
    margin: 0 0 16px;
    padding: 10px 12px;
    border-radius: var(--radius-sm);
    background: var(--surface-alt);
    border: 1px solid var(--border);
    font-size: 0.86rem;
    color: var(--ink-muted);
  }

  .sw-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    margin-bottom: 14px;
  }

  .sw-box {
    padding: 14px;
    border-radius: var(--radius-sm);
    background: var(--surface-alt);
    border: 1px solid var(--border);
  }

  .sw-box h3,
  .rec-box h3 {
    margin: 0 0 8px;
    font-size: 0.88rem;
  }

  .sw-box ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 5px;
    font-size: 0.86rem;
  }

  .sw-box li {
    display: flex;
    justify-content: space-between;
    gap: 8px;
  }

  .rec-box {
    padding: 14px 16px;
    border-radius: var(--radius-sm);
    background: var(--surface-alt);
    border: 1px solid var(--border);
  }

  .rec-box ol {
    margin: 0;
    padding-left: 18px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    font-size: 0.86rem;
    color: var(--ink-muted);
  }

  .subtopic-grid {
    margin-top: 14px;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 14px 22px;
  }

  .st-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    margin-bottom: 6px;
    font-size: 0.85rem;
  }

  .st-score {
    color: var(--ink-muted);
    font-size: 0.8rem;
  }

  .review-header {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
  }

  .filter-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .review-nav-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(38px, 1fr));
    gap: 6px;
    margin-bottom: 16px;
    padding: 10px;
    background: var(--surface-alt);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
  }

  /* Single crisp 2px border — zero double border */
  .r-num {
    height: 34px;
    border-radius: var(--radius-sm);
    border: 2px solid transparent;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .r-num.chip-perfect {
    background: var(--success-soft);
    color: var(--success);
    border-color: var(--success-border);
  }

  .r-num.chip-mid {
    background: var(--warning-soft);
    color: var(--warning);
    border-color: var(--warning-border);
  }

  .r-num.chip-low {
    background: var(--danger-soft);
    color: var(--danger);
    border-color: var(--danger-border);
  }

  .r-num.current {
    border-color: var(--accent);
    background: var(--accent);
    color: #ffffff;
  }

  .review-card {
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    padding: 20px;
    background: var(--surface);
  }

  .all-review-stack {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .rc-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 12px;
  }

  .rc-tags {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .opt-review-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 16px;
  }

  .opt-review {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 10px 12px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
    background: var(--surface-alt);
    font-size: 0.9rem;
  }

  .opt-review.is-key {
    background: var(--success-soft);
    border-color: var(--success-border);
  }

  .opt-review.is-user-wrong {
    background: var(--danger-soft);
    border-color: var(--danger-border);
  }

  .opt-letter {
    width: 24px;
    height: 24px;
    border-radius: 4px;
    background: var(--surface);
    border: 1px solid var(--border-strong);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    font-size: 0.78rem;
    flex-shrink: 0;
  }

  .opt-body {
    flex: 1;
  }

  .opt-badges {
    display: flex;
    gap: 5px;
    flex-shrink: 0;
    flex-wrap: wrap;
  }

  .mini-tag {
    font-size: 0.72rem;
    font-weight: 600;
    padding: 2px 7px;
    border-radius: 4px;
  }

  .mini-tag.key {
    background: var(--success);
    color: #fff;
  }

  .mini-tag.user {
    background: var(--ink);
    color: #fff;
  }

  .mini-tag.pts {
    background: var(--surface);
    color: var(--ink-muted);
    border: 1px solid var(--border);
  }

  .explain-box {
    background: var(--surface-alt);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    padding: 14px 16px;
  }

  .explain-box h4 {
    margin: 0 0 6px;
    font-size: 0.88rem;
  }

  .explain-box p {
    margin: 0 0 10px;
    font-size: 0.88rem;
    color: var(--ink-muted);
  }

  .tip-box {
    padding: 9px 12px;
    border-radius: var(--radius-sm);
    background: var(--surface);
    border: 1px solid var(--border);
    font-size: 0.84rem;
  }

  .rc-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    margin-top: 16px;
    padding-top: 14px;
    border-top: 1px solid var(--border);
  }

  .empty-review {
    padding: 22px;
    text-align: center;
    color: var(--success);
    font-weight: 600;
  }

  .next-exam-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }

  .next-actions {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  @media (max-width: 840px) {
    .summary-card,
    .eval-card,
    .subtopic-card,
    .review-section,
    .next-exam-card {
      padding: 18px;
    }

    .section-grid,
    .sw-grid,
    .subtopic-grid {
      grid-template-columns: 1fr;
    }

    .score-pill {
      width: 100%;
      text-align: left;
    }

    .top-title,
    .sep {
      display: none;
    }
  }
</style>
