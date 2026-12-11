<script lang="ts">
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';
  import { goto } from '$app/navigation';
  import MemeWidget from '$lib/components/MemeWidget.svelte';
  import { memeStore } from '$lib/meme.svelte';
  import { createLocalSession, deleteLocalSession, listLocalSessions } from '$lib/storage';
  import { EXAM_CONFIG, type ExamType, type SessionSummary } from '$lib/types';

  let sessions = $state<SessionSummary[]>([]);
  let hydrated = $state(false);
  let participantName = $state(browser ? (window.localStorage.getItem('cpns_participant_name') ?? '') : '');
  let startingType = $state<ExamType | null>(null);
  let errorMsg = $state('');

  onMount(() => {
    sessions = listLocalSessions();
    hydrated = true;
  });

  $effect(() => {
    if (browser) {
      window.localStorage.setItem('cpns_participant_name', participantName);
    }
  });

  const SEPARATE_EXAMS: {
    type: 'TWK' | 'TIU' | 'TKP';
    order: string;
    description: string;
    scoring: string;
    primary?: boolean;
  }[] = [
    {
      type: 'TWK',
      order: 'Tes 1 · Mulai dari sini',
      description:
        'Nasionalisme, integritas, bela negara, pilar negara (Pancasila, UUD 1945, NKRI), dan bahasa baku.',
      scoring: 'Benar +5, salah/kosong 0',
      primary: true
    },
    {
      type: 'TIU',
      order: 'Tes 2',
      description:
        'Analogi kalimat, silogisme, analitis, berhitung cepat, deret, perbandingan, soal cerita, dan figural.',
      scoring: 'Benar +5, salah/kosong 0'
    },
    {
      type: 'TKP',
      order: 'Tes 3',
      description:
        'Pelayanan publik, jejaring kerja, sosial budaya, TIK, profesionalisme, dan anti radikalisme.',
      scoring: 'Skor tiap pilihan 1–5 (kosong 0)'
    }
  ];

  async function startExam(examType: ExamType) {
    if (startingType) return;
    startingType = examType;
    errorMsg = '';

    try {
      const session = createLocalSession(participantName.trim() || 'Peserta SKD 2027', examType);
      await goto(`/simulasi/${session.id}`);
    } catch {
      errorMsg = 'Gagal memulai ujian di browser ini.';
    } finally {
      startingType = null;
    }
  }

  function removeSession(id: string) {
    deleteLocalSession(id);
    sessions = listLocalSessions();
  }

  function formatDate(ts: number): string {
    return new Date(ts).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
</script>

<header class="topbar">
  <div class="container topbar-inner">
    <div class="brand">
      <span class="brand-code mono">SKD</span>
      <span class="brand-name">Simulasi CPNS 2027</span>
    </div>

    <div class="topbar-right">
      <span class="topbar-info mono">Total 330 Soal · Soal Acak</span>
      <button
        type="button"
        class="meme-toggle {memeStore.enabled ? 'on' : ''}"
        aria-pressed={memeStore.enabled}
        onclick={() => memeStore.toggle()}
      >
        <span class="meme-dot"></span>
        Mode Meme: {memeStore.enabled ? 'ON' : 'OFF'}
      </button>
    </div>
  </div>
</header>

<main class="container page-body">
  <!-- Header Halaman + Input Nama -->
  <section class="intro">
    <h1>Latihan SKD CPNS 2027</h1>
    <p class="lead">
      Tersedia <strong>total 330 soal</strong> (90 TWK, 105 TIU, 135 TKP) mengacu kisi-kisi BKN
      2024 (Sang Tutor, Al Faiz, Viracun). Pilih <strong>Simulasi Penuh 110 soal</strong> atau
      latihan terpisah per tes — kunci jawaban baru dibuka setelah selesai.
    </p>

    <div class="card trust-strip">
      <div class="ts-item">
        <strong>Total 330 Soal Tersedia</strong>
        <span>90 TWK · 105 TIU (27 figural) · 135 TKP, setara 3 paket ujian penuh.</span>
      </div>
      <div class="ts-item">
        <strong>Soal Muncul Acak Setiap Tes</strong>
        <span>Setiap percobaan baru otomatis mengacak soal dan mendahulukan soal yang belum pernah keluar.</span>
      </div>
      <div class="ts-item">
        <strong>Data Anda Aman &amp; Privat</strong>
        <span>Nama, jawaban, dan nilai hanya tersimpan di <code>localStorage</code> browser Anda sendiri — tidak disimpan di server dan tidak tercampur dengan pengguna lain.</span>
      </div>
    </div>

    <div class="card participant-bar">
      <div class="pb-input-wrap">
        <label class="pb-label" for="participant-name">Nama Peserta</label>
        <input
          id="participant-name"
          type="text"
          bind:value={participantName}
          placeholder="Contoh: Budi Santoso (opsional)"
          maxlength="60"
        />
      </div>

      <div class="pb-divider" aria-hidden="true"></div>

      <ol class="pb-steps">
        <li><span class="mono">1</span> Pilih tes</li>
        <li><span class="mono">2</span> Jawab A–E</li>
        <li><span class="mono">3</span> Lihat nilai &amp; pembahasan</li>
      </ol>
    </div>

    {#if errorMsg}
      <p class="err">{errorMsg}</p>
    {/if}
  </section>

  <!-- Mode Simulasi Penuh (TWK + TIU + TKP Sekaligus) -->
  <section class="block">
    <div class="block-head">
      <h2>Simulasi Penuh CAT BKN</h2>
      <span class="muted">Gabungan TWK + TIU + TKP tanpa dipisah · Soal diacak baru setiap percobaan</span>
    </div>

    <article class="card full-exam-card">
      <div class="fec-left">
        <div class="fec-tags">
          <span class="tag tag-dark">Mode Resmi CAT BKN</span>
          <span class="mono fec-pill">110 Soal Acak (dari 330) · 100 Menit</span>
        </div>
        <h3>Tes Sekaligus: TWK (1–30) → TIU (31–65) → TKP (66–110)</h3>
        <p class="fec-desc">
          Simulasi utuh dengan 100 menit non-stop dan navigasi bebas lintas subtes. Ambang batas
          kelulusan: <strong>TWK ≥ 65</strong>, <strong>TIU ≥ 80</strong>, dan
          <strong>TKP ≥ 166</strong> (total skor maksimal 550).
        </p>
      </div>
      <div class="fec-right">
        <button
          type="button"
          class="btn btn-accent full-cta"
          disabled={startingType !== null}
          onclick={() => startExam('FULL')}
        >
          {startingType === 'FULL'
            ? 'Mengacak 110 soal baru...'
            : 'Mulai Simulasi Penuh (100 Menit)'}
        </button>
        <span class="fec-note">Soal otomatis berbeda dari percobaan sebelumnya</span>
      </div>
    </article>
  </section>

  <!-- 3 Kartu Ujian Terpisah -->
  <section class="block">
    <div class="block-head">
      <h2>Atau Latihan Terpisah per Tes</h2>
      <span class="muted">Alokasi waktu ideal: TWK 25m → TIU 40m → TKP 35m (diacak dari bank 330 soal)</span>
    </div>

    <div class="exam-grid">
      {#each SEPARATE_EXAMS as item (item.type)}
        {@const cfg = EXAM_CONFIG[item.type]}
        <article class="card exam-card {item.primary ? 'primary-card' : ''}">
          <div class="ec-head">
            <span class="ec-order">{item.order}</span>
            <span class="mono ec-dur">{cfg.durationMinutes} menit</span>
          </div>

          <h3>{cfg.title}</h3>
          <p class="ec-desc">{item.description}</p>

          <dl class="ec-specs">
            <div>
              <dt>Soal per Tes</dt>
              <dd class="mono">{cfg.questionCount} <span class="pool-sub">/ {cfg.questionCount * 3} acak</span></dd>
            </div>
            <div>
              <dt>Batas Lulus</dt>
              <dd class="mono">{cfg.passingGrade} / {cfg.maxScore}</dd>
            </div>
          </dl>

          <p class="ec-scoring">{item.scoring}</p>

          <button
            type="button"
            class="btn {item.primary ? 'btn-accent' : 'btn-primary'} full"
            disabled={startingType !== null}
            onclick={() => startExam(item.type)}
          >
            {startingType === item.type
              ? `Menyiapkan ${cfg.shortTitle}...`
              : `Mulai ${cfg.shortTitle}`}
          </button>
        </article>
      {/each}
    </div>
  </section>

  <!-- Riwayat Latihan -->
  <section class="block">
    <div class="block-head">
      <h2>Riwayat Latihan</h2>
      <span class="muted">Disimpan privat di browser Anda — tidak tercampur dengan pengguna lain</span>
    </div>

    {#if !hydrated}
      <div class="card empty-box">Memuat riwayat browser Anda...</div>
    {:else if sessions.length === 0}
      <div class="card empty-box">
        Belum ada latihan tersimpan. Klik <strong>Mulai Ujian TWK</strong> untuk mencoba pertama kali.
      </div>
    {:else}
      <div class="history-list">
        {#each sessions as s (s.id)}
          {@const cfg = EXAM_CONFIG[s.examType]}
          <div class="card history-row">
            <div class="hr-info">
              <div class="hr-top">
                <span class="tag tag-dark">{cfg.shortTitle}</span>
                <strong>{s.participantName}</strong>
                {#if s.status === 'in_progress'}
                  <span class="tag tag-warning">Belum Selesai</span>
                {:else if s.passed}
                  <span class="tag tag-success">Lulus</span>
                {:else}
                  <span class="tag tag-danger">Belum Lulus</span>
                {/if}
              </div>
              <div class="hr-meta">
                <span>{formatDate(s.startedAt)}</span>
                <span>·</span>
                <span class="mono">{s.answeredCount}/{s.questionCount} soal</span>
                {#if s.status === 'submitted'}
                  <span>·</span>
                  <span>Nilai <strong class="mono">{s.totalScore}/{s.maxTotalScore}</strong></span>
                {/if}
              </div>
            </div>

            <div class="hr-actions">
              <a
                class="btn btn-sm {s.status === 'in_progress' ? 'btn-accent' : 'btn-secondary'}"
                href={`/simulasi/${s.id}`}
              >
                {s.status === 'in_progress' ? 'Lanjutkan' : 'Pembahasan'}
              </a>
              <button
                type="button"
                class="btn btn-sm btn-ghost"
                onclick={() => removeSession(s.id)}
              >
                Hapus
              </button>
            </div>
          </div>
        {/each}
      </div>
    {/if}
  </section>
</main>

<MemeWidget mood="home" />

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

  .brand {
    display: flex;
    align-items: center;
    gap: 9px;
  }

  .brand-code {
    background: var(--ink);
    color: #ffffff;
    font-size: 0.74rem;
    font-weight: 600;
    padding: 3px 7px;
    border-radius: 4px;
  }

  .brand-name {
    font-weight: 700;
    font-size: 0.95rem;
  }

  .topbar-right {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .topbar-info {
    font-size: 0.78rem;
    color: var(--ink-soft);
  }

  .page-body {
    padding-top: 28px;
    padding-bottom: 56px;
    display: flex;
    flex-direction: column;
    gap: 28px;
  }

  .intro {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  h1 {
    margin: 0;
    font-size: 1.65rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.25;
  }

  .lead {
    margin: 0;
    font-size: 0.94rem;
    color: var(--ink-muted);
    max-width: 780px;
  }

  .lead strong {
    color: var(--ink);
  }

  .trust-strip {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    overflow: hidden;
  }

  .ts-item {
    padding: 13px 16px;
    display: flex;
    flex-direction: column;
    gap: 3px;
    border-right: 1px solid var(--border);
  }

  .ts-item:last-child {
    border-right: none;
  }

  .ts-item strong {
    font-size: 0.84rem;
    color: var(--ink);
  }

  .ts-item span {
    font-size: 0.79rem;
    color: var(--ink-muted);
    line-height: 1.45;
  }

  .ts-item code {
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-size: 0.74rem;
    background: var(--surface-alt);
    border: 1px solid var(--border);
    padding: 0 4px;
    border-radius: 3px;
    color: var(--ink);
  }

  .pool-sub {
    font-size: 0.74rem;
    font-weight: 500;
    color: var(--ink-soft);
  }

  .participant-bar {
    padding: 12px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
  }

  .pb-input-wrap {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .pb-label {
    font-size: 0.84rem;
    font-weight: 600;
    color: var(--ink);
    white-space: nowrap;
  }

  .pb-input-wrap input {
    flex: 1;
    min-width: 0;
    height: 38px;
    padding: 0 12px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
    background: var(--surface-alt);
    color: var(--ink);
    font-size: 0.9rem;
    transition: border-color 0.12s ease, background-color 0.12s ease, box-shadow 0.12s ease;
  }

  .pb-input-wrap input::placeholder {
    color: var(--ink-soft);
  }

  .pb-input-wrap input:focus {
    outline: none;
    background: var(--surface);
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.12);
  }

  .pb-divider {
    width: 1px;
    height: 24px;
    background: var(--border);
    flex-shrink: 0;
  }

  .pb-steps {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 0.82rem;
    color: var(--ink-muted);
    white-space: nowrap;
  }

  .pb-steps li {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .pb-steps span {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--surface-alt);
    border: 1px solid var(--border-strong);
    color: var(--ink);
    font-size: 0.72rem;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .err {
    margin: 0;
    color: var(--danger);
    font-size: 0.86rem;
    font-weight: 600;
  }

  .block {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .block-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 10px;
    flex-wrap: wrap;
  }

  h2 {
    margin: 0;
    font-size: 1.08rem;
    font-weight: 700;
  }

  .muted {
    font-size: 0.84rem;
    color: var(--ink-soft);
  }

  .full-exam-card {
    padding: 22px 24px;
    border-color: var(--accent);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 24px;
    flex-wrap: wrap;
  }

  .fec-left {
    flex: 1;
    min-width: 280px;
  }

  .fec-tags {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 8px;
  }

  .fec-pill {
    font-size: 0.76rem;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 4px;
    background: var(--accent-soft);
    border: 1px solid var(--accent-border);
    color: var(--accent);
  }

  .full-exam-card h3 {
    margin: 0 0 6px;
    font-size: 1.08rem;
  }

  .fec-desc {
    margin: 0;
    font-size: 0.87rem;
    color: var(--ink-muted);
    max-width: 620px;
  }

  .fec-desc strong {
    color: var(--ink);
  }

  .fec-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 6px;
    min-width: 240px;
  }

  .full-cta {
    width: 100%;
    padding: 12px 18px;
  }

  .fec-note {
    font-size: 0.76rem;
    color: var(--ink-soft);
  }

  .exam-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  .exam-card {
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .exam-card.primary-card {
    border-color: var(--accent);
  }

  .ec-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }

  .ec-order {
    font-size: 0.76rem;
    font-weight: 700;
    color: var(--accent);
  }

  .exam-card:not(.primary-card) .ec-order {
    color: var(--ink-soft);
  }

  .ec-dur {
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--ink);
    background: var(--surface-alt);
    border: 1px solid var(--border);
    padding: 2px 7px;
    border-radius: 4px;
  }

  .exam-card h3 {
    margin: 0;
    font-size: 1rem;
    line-height: 1.3;
  }

  .ec-desc {
    margin: 0;
    font-size: 0.85rem;
    color: var(--ink-muted);
    flex: 1;
  }

  .ec-specs {
    margin: 4px 0 0;
    padding: 10px 0;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  .ec-specs dt {
    font-size: 0.72rem;
    color: var(--ink-soft);
  }

  .ec-specs dd {
    margin: 2px 0 0;
    font-size: 0.92rem;
    font-weight: 600;
  }

  .ec-scoring {
    margin: 0;
    font-size: 0.78rem;
    color: var(--ink-soft);
  }

  .full {
    width: 100%;
    padding: 10px 14px;
  }

  .empty-box {
    padding: 22px 16px;
    text-align: center;
    font-size: 0.88rem;
    color: var(--ink-muted);
  }

  .history-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .history-row {
    padding: 13px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
  }

  .hr-top {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 3px;
  }

  .hr-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    font-size: 0.82rem;
    color: var(--ink-muted);
  }

  .hr-actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  @media (max-width: 860px) {
    .trust-strip {
      grid-template-columns: 1fr;
    }

    .ts-item {
      border-right: none;
      border-bottom: 1px solid var(--border);
    }

    .ts-item:last-child {
      border-bottom: none;
    }

    .participant-bar {
      flex-direction: column;
      align-items: stretch;
      gap: 12px;
    }

    .pb-input-wrap {
      flex-direction: column;
      align-items: stretch;
      gap: 6px;
    }

    .pb-divider {
      display: none;
    }

    .pb-steps {
      flex-wrap: wrap;
      gap: 10px 14px;
    }

    .fec-right {
      width: 100%;
      align-items: stretch;
    }

    .exam-grid {
      grid-template-columns: 1fr;
    }

    .topbar-info {
      display: none;
    }
  }
</style>
