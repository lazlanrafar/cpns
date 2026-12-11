<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import MemeWidget from '$lib/components/MemeWidget.svelte';
  import QuestionPrompt from '$lib/components/QuestionPrompt.svelte';
  import ResultView from '$lib/components/ResultView.svelte';
  import { memeStore, type MemeMood } from '$lib/meme.svelte';
  import {
    attachQuestionIds,
    getLocalSession,
    getRecentQuestionIds,
    saveLocalSessionResult,
    updateLocalSessionAnswer,
    type LocalExamSession
  } from '$lib/storage';
  import {
    EXAM_CONFIG,
    type AnswerState,
    type ExamResultPayload,
    type OptionKey,
    type PublicQuestion,
    type Section
  } from '$lib/types';

  let loadState = $state<'loading' | 'not_found' | 'exam' | 'result' | 'error'>('loading');
  let loadError = $state('');

  let localSession = $state<LocalExamSession | null>(null);
  let resultPayload = $state<ExamResultPayload | null>(null);
  let questions = $state<PublicQuestion[]>([]);
  let answers = $state<Record<number, AnswerState>>({});
  let currentId = $state<number>(1);
  let remainingSeconds = $state<number>(0);

  let sheetTab = $state<'ALL' | Section>('ALL');
  let showSubmitModal = $state(false);
  let submitting = $state(false);
  let submitError = $state('');

  const OPTIONS: OptionKey[] = ['A', 'B', 'C', 'D', 'E'];
  const examConfig = $derived(localSession ? EXAM_CONFIG[localSession.examType] : EXAM_CONFIG.TWK);

  const currentIndex = $derived.by(() => {
    const idx = questions.findIndex((q) => q.id === currentId);
    return idx >= 0 ? idx : 0;
  });

  const currentQuestion = $derived<PublicQuestion | null>(questions[currentIndex] ?? null);

  const currentAnswer = $derived<AnswerState>(
    currentQuestion
      ? (answers[currentQuestion.id] ?? { selectedOption: null, isFlagged: false })
      : { selectedOption: null, isFlagged: false }
  );

  const activeMemeMood = $derived.by<MemeMood>(() => {
    if (remainingSeconds > 0 && remainingSeconds <= 300) return 'panik';
    if (currentAnswer.isFlagged) return 'ragu';
    if (currentQuestion?.section === 'TIU') return 'tiu';
    if (currentQuestion?.section === 'TWK') return 'twk';
    return 'tkp';
  });

  const stats = $derived.by(() => {
    let answered = 0;
    let flagged = 0;
    const bySection: Record<Section, { answered: number; total: number }> = {
      TKP: { answered: 0, total: 45 },
      TIU: { answered: 0, total: 35 },
      TWK: { answered: 0, total: 30 }
    };

    for (const q of questions) {
      const a = answers[q.id];
      if (a?.selectedOption) {
        answered++;
        bySection[q.section].answered++;
      }
      if (a?.isFlagged) flagged++;
    }

    return { answered, flagged, blank: questions.length - answered, bySection };
  });

  const sheetQuestions = $derived.by(() => {
    if (!localSession || localSession.examType !== 'FULL' || sheetTab === 'ALL') return questions;
    return questions.filter((q) => q.section === sheetTab);
  });

  const formattedTime = $derived.by(() => {
    const mins = Math.floor(remainingSeconds / 60);
    const secs = remainingSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  });

  const timerSeverity = $derived(
    remainingSeconds <= 180 ? 'critical' : remainingSeconds <= 300 ? 'warn' : 'normal'
  );

  async function initSession(sessionId: string) {
    loadState = 'loading';
    loadError = '';
    resultPayload = null;
    questions = [];
    showSubmitModal = false;
    submitError = '';

    const stored = getLocalSession(sessionId);
    if (!stored) {
      localSession = null;
      loadState = 'not_found';
      return;
    }

    localSession = stored;

    if (stored.status === 'submitted' && stored.result) {
      resultPayload = stored.result;
      loadState = 'result';
      return;
    }

    answers = { ...(stored.answers ?? {}) };
    currentId = stored.currentQuestionId;

    const elapsed = Math.floor((Date.now() - stored.startedAt) / 1000);
    const left = Math.max(0, stored.durationSeconds - elapsed);
    remainingSeconds = left;

    if (left <= 0) {
      await finalizeExam(stored, answers);
      return;
    }

    try {
      const payload =
        Array.isArray(stored.questionIds) && stored.questionIds.length > 0
          ? { examType: stored.examType, questionIds: stored.questionIds }
          : { examType: stored.examType, excludeIds: getRecentQuestionIds(stored.examType) };

      const res = await fetch('/api/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      if (!res.ok || !Array.isArray(json.questions) || json.questions.length === 0) {
        loadError = 'Gagal memuat daftar soal dari server.';
        loadState = 'error';
        return;
      }

      const drawnIds: number[] = Array.isArray(json.questionIds)
        ? json.questionIds
        : json.questions.map((q: PublicQuestion) => q.id);

      if (!stored.questionIds || stored.questionIds.length === 0) {
        attachQuestionIds(stored.id, drawnIds);
        localSession = {
          ...stored,
          questionIds: drawnIds,
          currentQuestionId: drawnIds[0]
        };
      }

      questions = json.questions;
      const validCurr =
        stored.currentQuestionId && questions.some((q) => q.id === stored.currentQuestionId)
          ? stored.currentQuestionId
          : questions[0].id;
      currentId = validCurr;

      if (stored.examType === 'FULL') {
        const startQ = questions.find((q) => q.id === validCurr);
        sheetTab = startQ ? startQ.section : 'TWK';
      } else {
        sheetTab = 'ALL';
      }
      loadState = 'exam';
    } catch {
      loadError = 'Koneksi ke server terputus saat memuat soal.';
      loadState = 'error';
    }
  }

  $effect(() => {
    const id = page.params.id;
    if (id) {
      void initSession(id);
    }
  });

  function chooseOption(opt: OptionKey | null) {
    if (!currentQuestion || !localSession) return;
    const prev = answers[currentQuestion.id] ?? { selectedOption: null, isFlagged: false };
    answers = {
      ...answers,
      [currentQuestion.id]: { ...prev, selectedOption: opt }
    };
    updateLocalSessionAnswer(localSession.id, currentQuestion.id, {
      selectedOption: opt,
      currentQuestionId: currentQuestion.id
    });
  }

  function toggleFlag() {
    if (!currentQuestion || !localSession) return;
    const prev = answers[currentQuestion.id] ?? { selectedOption: null, isFlagged: false };
    const nextFlag = !prev.isFlagged;
    answers = {
      ...answers,
      [currentQuestion.id]: { ...prev, isFlagged: nextFlag }
    };
    if (nextFlag) memeStore.nudge();
    updateLocalSessionAnswer(localSession.id, currentQuestion.id, {
      isFlagged: nextFlag,
      currentQuestionId: currentQuestion.id
    });
  }

  function goToQuestionByIndex(idx: number) {
    const target = questions[idx];
    if (!target || !localSession) return;
    currentId = target.id;
    if (localSession.examType === 'FULL' && sheetTab !== 'ALL' && sheetTab !== target.section) {
      sheetTab = target.section;
    }
    updateLocalSessionAnswer(localSession.id, target.id, { currentQuestionId: target.id });
  }

  function goToQuestionById(id: number) {
    const idx = questions.findIndex((q) => q.id === id);
    if (idx >= 0) goToQuestionByIndex(idx);
  }

  function switchSheetTab(tab: 'ALL' | Section) {
    sheetTab = tab;
    if (tab !== 'ALL' && currentQuestion && currentQuestion.section !== tab) {
      const firstInSection = questions.find((q) => q.section === tab);
      if (firstInSection) goToQuestionById(firstInSection.id);
    }
  }

  async function finalizeExam(
    targetSession: LocalExamSession | null = localSession,
    targetAnswers: Record<number, AnswerState> = answers
  ) {
    if (!targetSession || submitting) return;
    submitting = true;
    submitError = '';
    try {
      const res = await fetch('/api/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: targetSession.id,
          examType: targetSession.examType,
          participantName: targetSession.participantName,
          startedAt: targetSession.startedAt,
          submittedAt: Date.now(),
          questionIds: targetSession.questionIds,
          answers: targetAnswers
        })
      });
      const json = await res.json();
      if (!res.ok || !json.result) {
        submitError = json.error ?? 'Gagal menghitung nilai.';
        return;
      }
      saveLocalSessionResult(targetSession.id, json.result);
      resultPayload = json.result;
      loadState = 'result';
      showSubmitModal = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      submitError = 'Koneksi gagal saat menilai jawaban. Jawaban Anda tetap aman di browser.';
    } finally {
      submitting = false;
    }
  }

  onMount(() => {
    const timer = window.setInterval(() => {
      if (loadState !== 'exam') return;
      if (remainingSeconds <= 1) {
        remainingSeconds = 0;
        void finalizeExam();
      } else {
        remainingSeconds -= 1;
      }
    }, 1000);

    const onKeyDown = (e: KeyboardEvent) => {
      if (loadState !== 'exam' || showSubmitModal) return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      const key = e.key.toUpperCase();
      if (['A', 'B', 'C', 'D', 'E'].includes(key)) {
        chooseOption(key as OptionKey);
      } else if (e.key === 'ArrowRight' && currentIndex < questions.length - 1) {
        goToQuestionByIndex(currentIndex + 1);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        goToQuestionByIndex(currentIndex - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  });
</script>

{#if loadState === 'loading'}
  <main class="container state-page">
    <div class="card state-card">
      <p>Memuat soal ujian...</p>
    </div>
  </main>
{:else if loadState === 'not_found'}
  <main class="container state-page">
    <div class="card state-card">
      <h2>Sesi tidak ditemukan di browser ini</h2>
      <p>
        Riwayat simulasi disimpan privat di perangkat masing-masing. Mulai ujian baru dari halaman
        beranda.
      </p>
      <a class="btn btn-accent" href="/">Kembali ke Beranda</a>
    </div>
  </main>
{:else if loadState === 'error'}
  <main class="container state-page">
    <div class="card state-card">
      <h2>Gagal memuat ujian</h2>
      <p>{loadError}</p>
      <div class="state-actions">
        <button type="button" class="btn btn-accent" onclick={() => page.params.id && initSession(page.params.id)}>
          Coba Lagi
        </button>
        <a class="btn btn-secondary" href="/">Kembali ke Beranda</a>
      </div>
    </div>
  </main>
{:else if loadState === 'result' && resultPayload}
  <ResultView result={resultPayload} />
{:else if loadState === 'exam' && currentQuestion && localSession}
  <!-- Topbar sejajar persis dengan container konten -->
  <header class="exam-bar">
    <div class="container bar-inner">
      <div class="bar-left">
        <a href="/" class="back-link">← Beranda</a>
        <span class="sep"></span>
        <div class="bar-title-wrap">
          <span class="exam-title">{examConfig.shortTitle} · {localSession.participantName}</span>
          <span class="exam-sub">Tersimpan privat di browser Anda</span>
        </div>
      </div>

      <div class="bar-right">
        <button
          type="button"
          class="meme-toggle {memeStore.enabled ? 'on' : ''}"
          aria-pressed={memeStore.enabled}
          onclick={() => memeStore.toggle()}
        >
          <span class="meme-dot"></span>
          Meme: {memeStore.enabled ? 'ON' : 'OFF'}
        </button>

        <div class="timer-box {timerSeverity}" aria-live="polite">
          <span class="timer-lbl">Waktu</span>
          <strong class="mono">{formattedTime}</strong>
        </div>

        <button type="button" class="btn btn-primary btn-sm" onclick={() => (showSubmitModal = true)}>
          Selesai
        </button>
      </div>
    </div>
  </header>

  <main class="container exam-layout">
    <!-- Panel Kiri: Soal -->
    <section class="card question-panel">
      <div class="q-header">
        <div class="q-tags">
          <span class="tag tag-dark">{currentQuestion.section}</span>
          <span class="q-subtopic">{currentQuestion.subtopic}</span>
          {#if currentAnswer.isFlagged}
            <span class="tag tag-warning">Ragu-ragu</span>
          {/if}
        </div>
        <div class="q-right-meta">
          <span class="shortcut-hint">Keyboard: <kbd>A–E</kbd> <kbd>←/→</kbd></span>
          <span class="mono q-counter">
            {currentQuestion.displayNumber}<span>/{questions.length}</span>
          </span>
        </div>
      </div>

      <div class="q-body">
        <QuestionPrompt question={currentQuestion.question} subtopic={currentQuestion.subtopic} />

        {#if currentQuestion.svg}
          <div class="svg-box">{@html currentQuestion.svg}</div>
        {/if}

        <div class="options-list" role="radiogroup" aria-label={`Pilihan soal ${currentQuestion.displayNumber}`}>
          {#each OPTIONS as key (key)}
            {@const isSelected = currentAnswer.selectedOption === key}
            {@const isShortMath = currentQuestion.subtopic.startsWith('Numerik') && currentQuestion.options[key].length <= 24}
            <button
              type="button"
              role="radio"
              aria-checked={isSelected}
              class="option-card {isSelected ? 'selected' : ''}"
              onclick={() => chooseOption(key)}
            >
              <span class="opt-key mono">{key}</span>
              <span class="opt-text {isShortMath ? 'mono opt-math' : ''}">{currentQuestion.options[key]}</span>
            </button>
          {/each}
        </div>

        <div class="helper-row">
          {#if currentAnswer.selectedOption}
            <button type="button" class="clear-link" onclick={() => chooseOption(null)}>
              Hapus pilihan nomor ini
            </button>
          {:else}
            <span></span>
          {/if}
          <span class="lock-note">Kunci jawaban dibuka setelah ujian selesai</span>
        </div>
      </div>

      <div class="q-footer">
        <div class="footer-group">
          <button
            type="button"
            class="btn btn-secondary"
            disabled={currentIndex <= 0}
            onclick={() => goToQuestionByIndex(currentIndex - 1)}
          >
            ← Sebelumnya
          </button>
          <button
            type="button"
            class="btn btn-warning {currentAnswer.isFlagged ? 'active' : ''}"
            onclick={toggleFlag}
          >
            {currentAnswer.isFlagged ? 'Ditandai Ragu' : 'Tandai Ragu-ragu'}
          </button>
        </div>

        <div class="footer-group">
          {#if currentIndex < questions.length - 1}
            <button
              type="button"
              class="btn btn-accent"
              onclick={() => goToQuestionByIndex(currentIndex + 1)}
            >
              Lanjut Nomor {currentQuestion.displayNumber + 1} →
            </button>
          {:else}
            <button
              type="button"
              class="btn btn-accent"
              onclick={() => (showSubmitModal = true)}
            >
              Selesai &amp; Lihat Nilai
            </button>
          {/if}
        </div>
      </div>
    </section>

    <!-- Panel Kanan: Lembar Jawaban -->
    <aside class="right-col">
      <div class="card sheet-panel">
        <div class="sheet-head">
          <div>
            <h2>Lembar Jawaban</h2>
            <p class="sheet-help">Klik nomor untuk pindah soal</p>
          </div>
          <div class="sheet-progress mono">{stats.answered}/{questions.length}</div>
        </div>

        <div class="legend">
          <span><i class="swatch answered"></i> Diisi ({stats.answered})</span>
          <span><i class="swatch flagged"></i> Ragu ({stats.flagged})</span>
          <span><i class="swatch blank"></i> Kosong ({stats.blank})</span>
        </div>

        {#if localSession.examType === 'FULL'}
          <div class="sheet-tabs">
            <button type="button" class="tab-btn {sheetTab === 'TWK' ? 'active' : ''}" onclick={() => switchSheetTab('TWK')}>
              TWK ({stats.bySection.TWK.answered}/30)
            </button>
            <button type="button" class="tab-btn {sheetTab === 'TIU' ? 'active' : ''}" onclick={() => switchSheetTab('TIU')}>
              TIU ({stats.bySection.TIU.answered}/35)
            </button>
            <button type="button" class="tab-btn {sheetTab === 'TKP' ? 'active' : ''}" onclick={() => switchSheetTab('TKP')}>
              TKP ({stats.bySection.TKP.answered}/45)
            </button>
            <button type="button" class="tab-btn {sheetTab === 'ALL' ? 'active' : ''}" onclick={() => switchSheetTab('ALL')}>
              Semua
            </button>
          </div>
        {/if}

        <div class="ljk-scroll">
          <div class="ljk-grid">
            {#each sheetQuestions as q (q.id)}
              {@const a = answers[q.id]}
              {@const stateClass = a?.isFlagged ? 'flagged' : a?.selectedOption ? 'answered' : 'blank'}
              <button
                type="button"
                class="ljk-btn mono {stateClass} {q.id === currentQuestion.id ? 'active' : ''}"
                onclick={() => goToQuestionById(q.id)}
                title={`Nomor ${q.displayNumber} ${a?.selectedOption ? '· Jawaban: ' + a.selectedOption : '· Kosong'}`}
              >
                {a?.selectedOption ? `${q.displayNumber}${a.selectedOption}` : q.displayNumber}
              </button>
            {/each}
          </div>
        </div>

        <button type="button" class="btn btn-primary full-btn" onclick={() => (showSubmitModal = true)}>
          Selesai &amp; Buka Pembahasan
        </button>
      </div>
    </aside>
  </main>

  <MemeWidget mood={activeMemeMood} seed={currentQuestion.displayNumber} />

  <!-- Modal Konfirmasi -->
  {#if showSubmitModal}
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="submit-title">
      <div class="card modal-box">
        <h2 id="submit-title">Selesaikan {examConfig.shortTitle}?</h2>
        <p class="modal-desc">
          Jawaban akan dinilai dan kunci jawaban, pembahasan, serta evaluasi tutor langsung dibuka.
        </p>

        <div class="modal-stats">
          <div>
            <span>Diisi</span>
            <strong class="mono">{stats.answered}</strong>
          </div>
          <div>
            <span>Ragu-ragu</span>
            <strong class="mono">{stats.flagged}</strong>
          </div>
          <div>
            <span>Kosong</span>
            <strong class="mono {stats.blank > 0 ? 'text-danger' : ''}">{stats.blank}</strong>
          </div>
        </div>

        {#if stats.blank > 0}
          <div class="warn-banner">
            Masih ada <strong>{stats.blank} soal kosong</strong>. Jawaban salah bernilai 0 (tidak
            minus), sebaiknya isi semua nomor sebelum selesai.
          </div>
        {/if}

        {#if submitError}
          <p class="text-danger">{submitError}</p>
        {/if}

        <div class="modal-actions">
          <button
            type="button"
            class="btn btn-secondary"
            disabled={submitting}
            onclick={() => (showSubmitModal = false)}
          >
            Kembali
          </button>
          <button
            type="button"
            class="btn btn-accent"
            disabled={submitting}
            onclick={() => finalizeExam()}
          >
            {submitting ? 'Menilai...' : 'Ya, Selesai & Buka Nilai'}
          </button>
        </div>
      </div>
    </div>
  {/if}
{/if}

<style>
  .state-page {
    padding-top: 64px;
    padding-bottom: 64px;
  }

  .state-card {
    max-width: 480px;
    margin: 0 auto;
    padding: 28px;
    text-align: center;
  }

  .state-card h2 {
    margin: 0 0 8px;
    font-size: 1.12rem;
  }

  .state-card p {
    margin: 0 0 18px;
    color: var(--ink-muted);
    font-size: 0.9rem;
  }

  .state-actions {
    display: flex;
    justify-content: center;
    gap: 8px;
  }

  .exam-bar {
    position: sticky;
    top: 0;
    z-index: 30;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
  }

  .bar-inner {
    min-height: 58px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding-top: 8px;
    padding-bottom: 8px;
    flex-wrap: wrap;
  }

  .bar-left {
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
    height: 20px;
    background: var(--border);
  }

  .bar-title-wrap {
    display: flex;
    flex-direction: column;
    line-height: 1.2;
  }

  .exam-title {
    font-weight: 700;
    font-size: 0.9rem;
  }

  .exam-sub {
    font-size: 0.74rem;
    color: var(--ink-soft);
  }

  .bar-right {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .timer-box {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 5px 10px;
    border-radius: var(--radius-sm);
    background: var(--surface-alt);
    border: 1px solid var(--border);
  }

  .timer-box.warn {
    background: var(--warning-soft);
    border-color: var(--warning-border);
    color: var(--warning);
  }

  .timer-box.critical {
    background: var(--danger-soft);
    border-color: var(--danger-border);
    color: var(--danger);
  }

  .timer-lbl {
    font-size: 0.74rem;
    color: var(--ink-soft);
  }

  .timer-box strong {
    font-size: 0.96rem;
  }

  .exam-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 310px;
    gap: 20px;
    padding-top: 22px;
    padding-bottom: 48px;
    align-items: start;
  }

  .question-panel {
    padding: 24px 26px;
    display: flex;
    flex-direction: column;
    min-height: 520px;
  }

  .q-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    padding-bottom: 14px;
    border-bottom: 1px solid var(--border);
  }

  .q-tags {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .q-subtopic {
    font-size: 0.84rem;
    font-weight: 500;
    color: var(--ink-muted);
  }

  .q-right-meta {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .shortcut-hint {
    font-size: 0.76rem;
    color: var(--ink-soft);
  }

  kbd {
    padding: 1px 5px;
    background: var(--surface-alt);
    border: 1px solid var(--border);
    border-radius: 4px;
    font-size: 0.72rem;
    font-family: inherit;
    color: var(--ink);
  }

  .q-counter {
    font-size: 0.94rem;
    font-weight: 600;
  }

  .q-counter span {
    color: var(--ink-soft);
    font-weight: 500;
  }

  .q-body {
    flex: 1;
    padding: 20px 0 16px;
  }

  .opt-math {
    font-size: 0.98rem;
    font-weight: 500;
  }

  .options-list {
    display: flex;
    flex-direction: column;
    gap: 9px;
  }

  .option-card {
    width: 100%;
    text-align: left;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 13px 14px;
    border-radius: var(--radius-sm);
    border: 1.5px solid var(--border);
    background: var(--surface);
    cursor: pointer;
    transition: border-color 0.12s ease, background-color 0.12s ease;
  }

  .option-card:hover {
    border-color: var(--border-strong);
    background: var(--surface-alt);
  }

  .option-card.selected {
    border-color: var(--accent);
    background: var(--accent-soft);
  }

  .opt-key {
    width: 28px;
    height: 28px;
    border-radius: 5px;
    border: 1px solid var(--border-strong);
    background: var(--surface-alt);
    color: var(--ink);
    font-weight: 600;
    font-size: 0.84rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .option-card.selected .opt-key {
    background: var(--accent);
    border-color: var(--accent);
    color: #ffffff;
  }

  .opt-text {
    flex: 1;
    font-size: 0.94rem;
    line-height: 1.55;
    padding-top: 2px;
  }

  .helper-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    margin-top: 14px;
  }

  .clear-link {
    background: none;
    border: none;
    padding: 0;
    color: var(--ink-soft);
    font-size: 0.82rem;
    cursor: pointer;
    text-decoration: underline;
  }

  .clear-link:hover {
    color: var(--danger);
  }

  .lock-note {
    font-size: 0.78rem;
    color: var(--ink-soft);
  }

  .q-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    padding-top: 16px;
    border-top: 1px solid var(--border);
  }

  .footer-group {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .right-col {
    position: sticky;
    top: 78px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .sheet-panel {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .sheet-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 10px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--border);
  }

  .sheet-head h2 {
    margin: 0 0 2px;
    font-size: 0.92rem;
  }

  .sheet-help {
    margin: 0;
    font-size: 0.76rem;
    color: var(--ink-soft);
  }

  .sheet-progress {
    font-size: 0.92rem;
    font-weight: 600;
    color: var(--ink);
  }

  .legend {
    display: flex;
    justify-content: space-between;
    font-size: 0.74rem;
    color: var(--ink-muted);
  }

  .legend span {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  .swatch {
    width: 10px;
    height: 10px;
    border-radius: 3px;
    display: inline-block;
  }

  .swatch.answered {
    background: var(--ink);
  }

  .swatch.flagged {
    background: var(--warning-bg);
  }

  .swatch.blank {
    background: var(--surface);
    border: 1px solid var(--border-strong);
  }

  .sheet-tabs {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 6px;
  }

  .tab-btn {
    padding: 6px 8px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
    background: var(--surface-alt);
    font-size: 0.76rem;
    font-weight: 600;
    color: var(--ink-muted);
    cursor: pointer;
  }

  .tab-btn.active {
    background: var(--ink);
    border-color: var(--ink);
    color: #ffffff;
  }

  .ljk-scroll {
    max-height: 44vh;
    overflow-y: auto;
  }

  .ljk-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 6px;
  }

  .ljk-btn {
    position: relative;
    height: 36px;
    border-radius: var(--radius-sm);
    border: 2px solid var(--border);
    background: var(--surface);
    color: var(--ink-muted);
    font-size: 0.78rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background-color 0.1s ease, border-color 0.1s ease, color 0.1s ease;
  }

  .ljk-btn:hover {
    background: var(--surface-alt);
  }

  .ljk-btn.answered {
    background: var(--ink);
    border-color: var(--ink);
    color: #ffffff;
  }

  .ljk-btn.flagged {
    background: var(--warning-soft);
    border-color: #eab308;
    color: #854d0e;
  }

  .ljk-btn.active {
    border-color: var(--accent);
    background: var(--accent-soft);
    color: var(--accent);
  }

  .ljk-btn.flagged.active {
    border-color: var(--accent);
    background: #fef08a;
    color: var(--ink);
  }

  .ljk-btn.answered.active {
    background: var(--accent);
    border-color: var(--accent);
    color: #ffffff;
  }

  .full-btn {
    width: 100%;
  }

  .modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 60;
    background: rgba(22, 22, 20, 0.45);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  .modal-box {
    max-width: 430px;
    width: 100%;
    padding: 22px 24px;
  }

  .modal-box h2 {
    margin: 0 0 8px;
    font-size: 1.08rem;
  }

  .modal-desc {
    margin: 0 0 16px;
    font-size: 0.88rem;
    color: var(--ink-muted);
  }

  .modal-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-bottom: 14px;
  }

  .modal-stats > div {
    background: var(--surface-alt);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    padding: 10px;
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .modal-stats span {
    font-size: 0.74rem;
    color: var(--ink-soft);
  }

  .modal-stats strong {
    font-size: 1.15rem;
  }

  .warn-banner {
    background: var(--warning-soft);
    border: 1px solid var(--warning-border);
    color: #854d0e;
    border-radius: var(--radius-sm);
    padding: 10px 12px;
    font-size: 0.84rem;
    margin-bottom: 14px;
  }

  .text-danger {
    color: var(--danger);
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }

  @media (max-width: 900px) {
    .exam-layout {
      grid-template-columns: 1fr;
    }

    .right-col {
      position: static;
    }

    .ljk-grid {
      grid-template-columns: repeat(8, 1fr);
    }

    .shortcut-hint,
    .timer-lbl {
      display: none;
    }
  }

  @media (max-width: 560px) {
    .question-panel {
      padding: 18px 16px;
    }

    .ljk-grid {
      grid-template-columns: repeat(5, 1fr);
    }

    .q-footer {
      flex-direction: column;
      align-items: stretch;
    }

    .footer-group {
      justify-content: space-between;
    }
  }
</style>
