import { ALL_QUESTIONS } from './seed/index';
import {
  EXAM_CONFIG,
  MAX_SCORES,
  PASSING_GRADES,
  type AnswerState,
  type ExamResultPayload,
  type ExamType,
  type OptionKey,
  type PublicQuestion,
  type QuestionSeed,
  type ReviewedQuestion,
  type Section,
  type SectionResult,
  type SessionSummary,
  type SubtopicStat,
  type TutorEvaluation
} from '../types';

const VALID_OPTIONS = new Set<OptionKey>(['A', 'B', 'C', 'D', 'E']);
const VALID_EXAM_TYPES = new Set<ExamType>(['TKP', 'TIU', 'TWK', 'FULL']);

const SECTION_LABELS: Record<Section, string> = {
  TWK: 'Tes Wawasan Kebangsaan',
  TIU: 'Tes Intelegensi Umum',
  TKP: 'Tes Karakteristik Pribadi'
};

/**
 * Proporsi resmi per subtopik SKD BKN (KepmenPANRB 321/2024):
 * - TWK (30): 6 per pilar × 5 pilar
 * - TIU (35): Verbal 13 (4 Analogi, 5 Silogisme, 4 Analitis) + Numerik 13 (3 Berhitung, 4 Deret, 3 Perbandingan, 3 Soal Cerita) + Figural 9 (3 Analogi, 3 Ketidaksamaan, 3 Serial)
 * - TKP (45): 8 Pelayanan Publik, 7 Jejaring Kerja, 7 Sosial Budaya, 7 TIK, 8 Profesionalisme, 8 Anti Radikalisme
 */
const SUBTOPIC_QUOTAS: Record<Section, [string, number][]> = {
  TWK: [
    ['Nasionalisme', 6],
    ['Integritas', 6],
    ['Bela Negara', 6],
    ['Pilar Negara', 6],
    ['Bahasa Negara', 6]
  ],
  TIU: [
    ['Verbal - Analogi', 4],
    ['Verbal - Silogisme', 5],
    ['Verbal - Analitis', 4],
    ['Numerik - Berhitung', 3],
    ['Numerik - Deret', 4],
    ['Numerik - Perbandingan', 3],
    ['Numerik - Soal Cerita', 3],
    ['Figural - Analogi', 3],
    ['Figural - Ketidaksamaan', 3],
    ['Figural - Serial', 3]
  ],
  TKP: [
    ['Pelayanan Publik', 8],
    ['Jejaring Kerja', 7],
    ['Sosial Budaya', 7],
    ['TIK', 7],
    ['Profesionalisme', 8],
    ['Anti Radikalisme', 8]
  ]
};

const QUESTION_MAP = new Map<number, QuestionSeed>(ALL_QUESTIONS.map((q) => [q.id, q]));

export interface GradeExamInput {
  sessionId: string;
  examType: ExamType;
  participantName: string;
  startedAt: number;
  submittedAt?: number;
  questionIds?: number[];
  answers: Record<string | number, Partial<AnswerState>>;
}

export function normalizeExamType(raw: unknown): ExamType {
  if (typeof raw === 'string' && VALID_EXAM_TYPES.has(raw as ExamType)) {
    return raw as ExamType;
  }
  return 'FULL';
}

export function getBankStats(): { total: number; TWK: number; TIU: number; TKP: number } {
  let TWK = 0;
  let TIU = 0;
  let TKP = 0;
  for (const q of ALL_QUESTIONS) {
    if (q.section === 'TWK') TWK++;
    else if (q.section === 'TIU') TIU++;
    else TKP++;
  }
  return { total: ALL_QUESTIONS.length, TWK, TIU, TKP };
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function toPublicQuestion(q: QuestionSeed, index: number): PublicQuestion {
  // Anti-spoiler: strip answer, scores, explanation, tip
  return {
    id: q.id,
    displayNumber: index + 1,
    section: q.section,
    subtopic: q.subtopic,
    question: q.question,
    svg: q.svg ?? null,
    options: q.options
  };
}

function pickForSection(section: Section, excludeSet: Set<number>): QuestionSeed[] {
  const sectionPool = ALL_QUESTIONS.filter((q) => q.section === section);
  const quotas = SUBTOPIC_QUOTAS[section];
  const chosen: QuestionSeed[] = [];
  const chosenIds = new Set<number>();

  for (const [subtopic, need] of quotas) {
    const candidates = sectionPool.filter((q) => q.subtopic === subtopic && !chosenIds.has(q.id));
    const fresh = shuffle(candidates.filter((q) => !excludeSet.has(q.id)));
    const seen = shuffle(candidates.filter((q) => excludeSet.has(q.id)));
    const picked = [...fresh, ...seen].slice(0, need);

    for (const q of picked) {
      chosen.push(q);
      chosenIds.add(q.id);
    }
  }

  // Fallback fill if any subtopic has fewer items than quota
  const targetCount = EXAM_CONFIG[section].questionCount;
  if (chosen.length < targetCount) {
    const remaining = shuffle(sectionPool.filter((q) => !chosenIds.has(q.id)));
    for (const q of remaining.slice(0, targetCount - chosen.length)) {
      chosen.push(q);
      chosenIds.add(q.id);
    }
  }

  // Shuffle within section so subtopics are mixed naturally like real CAT BKN
  return shuffle(chosen);
}

/**
 * Draw a fresh randomized question set matching official BKN proportions.
 * For FULL mode, sections follow official order: TWK (1-30) -> TIU (31-65) -> TKP (66-110).
 */
export function drawPublicQuestions(
  examType: ExamType,
  excludeIds: number[] = []
): { questionIds: number[]; questions: PublicQuestion[] } {
  const excludeSet = new Set(excludeIds);
  const sections = EXAM_CONFIG[examType].sections;
  const drawn: QuestionSeed[] = [];

  for (const sec of sections) {
    drawn.push(...pickForSection(sec, excludeSet));
  }

  return {
    questionIds: drawn.map((q) => q.id),
    questions: drawn.map((q, idx) => toPublicQuestion(q, idx))
  };
}

export function getPublicQuestionsByIds(examType: ExamType, ids: number[]): PublicQuestion[] {
  const allowedSections = new Set(EXAM_CONFIG[examType].sections);
  const seen = new Set<number>();
  const resolved: QuestionSeed[] = [];

  for (const id of ids) {
    if (seen.has(id)) continue;
    const q = QUESTION_MAP.get(id);
    if (q && allowedSections.has(q.section)) {
      resolved.push(q);
      seen.add(id);
    }
  }

  return resolved.map((q, idx) => toPublicQuestion(q, idx));
}

function resolveQuestionsForGrading(examType: ExamType, questionIds?: number[]): QuestionSeed[] {
  const allowedSections = new Set(EXAM_CONFIG[examType].sections);
  const expectedCount = EXAM_CONFIG[examType].questionCount;

  if (Array.isArray(questionIds) && questionIds.length > 0) {
    const seen = new Set<number>();
    const resolved: QuestionSeed[] = [];
    for (const id of questionIds) {
      if (seen.has(id)) continue;
      const q = QUESTION_MAP.get(id);
      if (q && allowedSections.has(q.section)) {
        resolved.push(q);
        seen.add(id);
      }
    }
    if (resolved.length === expectedCount) {
      return resolved;
    }
  }

  // Fallback for legacy sessions without stored questionIds
  const fallback: QuestionSeed[] = [];
  for (const sec of EXAM_CONFIG[examType].sections) {
    const pool = ALL_QUESTIONS.filter((q) => q.section === sec);
    fallback.push(...pool.slice(0, EXAM_CONFIG[sec].questionCount));
  }
  return fallback;
}

export function gradeExam(input: GradeExamInput): ExamResultPayload {
  const examType = normalizeExamType(input.examType);
  const cfg = EXAM_CONFIG[examType];
  const includedSections = cfg.sections;
  const questions = resolveQuestionsForGrading(examType, input.questionIds);

  const now = Date.now();
  const startedAt = Number.isFinite(input.startedAt) && input.startedAt > 0 ? input.startedAt : now;
  const rawSubmitted =
    input.submittedAt && Number.isFinite(input.submittedAt) ? input.submittedAt : now;
  const submittedAt = Math.max(startedAt, Math.min(rawSubmitted, startedAt + cfg.durationSeconds * 1000));
  const cleanName = String(input.participantName ?? '').trim().slice(0, 60) || 'Peserta SKD 2027';

  const sections: Partial<Record<Section, SectionResult>> = {};
  for (const sec of includedSections) {
    sections[sec] = {
      section: sec,
      label: SECTION_LABELS[sec],
      questionCount: EXAM_CONFIG[sec].questionCount,
      answeredCount: 0,
      earnedScore: 0,
      maxScore: MAX_SCORES[sec],
      passingGrade: PASSING_GRADES[sec],
      passed: false,
      correctOrMaxCount: 0
    };
  }

  const subtopicMap = new Map<string, SubtopicStat>();
  const reviewedQuestions: ReviewedQuestion[] = [];
  let totalAnswered = 0;

  questions.forEach((q, idx) => {
    const rawAns = input.answers?.[q.id] ?? input.answers?.[String(q.id)];
    const rawOpt = rawAns?.selectedOption ?? null;
    const selectedOption: OptionKey | null =
      rawOpt && VALID_OPTIONS.has(rawOpt as OptionKey) ? (rawOpt as OptionKey) : null;
    const isFlagged = Boolean(rawAns?.isFlagged);
    const scores = q.scores ?? null;
    const secBucket = sections[q.section]!;

    let earnedScore = 0;
    if (selectedOption) {
      totalAnswered++;
      secBucket.answeredCount++;
      if (q.section === 'TKP' && scores) {
        earnedScore = scores[selectedOption] ?? 0;
      } else if (selectedOption === q.answer) {
        earnedScore = 5;
      }
    }

    secBucket.earnedScore += earnedScore;
    if (earnedScore === 5) {
      secBucket.correctOrMaxCount++;
    }

    const key = `${q.section}::${q.subtopic}`;
    const stat = subtopicMap.get(key) ?? {
      section: q.section,
      subtopic: q.subtopic,
      questionCount: 0,
      earnedScore: 0,
      maxScore: 0,
      percentage: 0,
      perfectCount: 0
    };
    stat.questionCount++;
    stat.earnedScore += earnedScore;
    stat.maxScore += 5;
    if (earnedScore === 5) stat.perfectCount++;
    stat.percentage = Math.round((stat.earnedScore / stat.maxScore) * 100);
    subtopicMap.set(key, stat);

    reviewedQuestions.push({
      id: q.id,
      displayNumber: idx + 1,
      section: q.section,
      subtopic: q.subtopic,
      question: q.question,
      svg: q.svg ?? null,
      options: q.options,
      answer: q.answer,
      scores,
      explanation: q.explanation,
      tip: q.tip,
      selectedOption,
      isFlagged,
      earnedScore,
      maxScore: 5
    });
  });

  for (const sec of includedSections) {
    const bucket = sections[sec]!;
    bucket.passed = bucket.earnedScore >= bucket.passingGrade;
  }

  const totalScore = includedSections.reduce((sum, sec) => sum + (sections[sec]?.earnedScore ?? 0), 0);
  const allPassed = includedSections.every((sec) => sections[sec]?.passed);

  const session: SessionSummary = {
    id: String(input.sessionId || crypto.randomUUID()),
    examType,
    participantName: cleanName,
    status: 'submitted',
    durationSeconds: cfg.durationSeconds,
    startedAt,
    submittedAt,
    currentQuestionId: questions[0]?.id ?? cfg.firstQuestionId,
    tkpScore: sections.TKP ? sections.TKP.earnedScore : null,
    tiuScore: sections.TIU ? sections.TIU.earnedScore : null,
    twkScore: sections.TWK ? sections.TWK.earnedScore : null,
    totalScore,
    maxTotalScore: cfg.maxScore,
    questionCount: questions.length,
    passed: allPassed,
    answeredCount: totalAnswered
  };

  const subtopics = Array.from(subtopicMap.values());
  const evaluation = buildTutorEvaluation(session, includedSections, sections, subtopics);

  return {
    session,
    includedSections,
    sections,
    subtopics,
    evaluation,
    questions: reviewedQuestions
  };
}

function buildTutorEvaluation(
  session: SessionSummary,
  includedSections: Section[],
  sections: Partial<Record<Section, SectionResult>>,
  subtopics: SubtopicStat[]
): TutorEvaluation {
  const allPassed = includedSections.every((sec) => sections[sec]?.passed);
  const total = session.totalScore ?? 0;
  const maxTotal = session.maxTotalScore;
  const cfg = EXAM_CONFIG[session.examType];

  const timeUsedSeconds = Math.max(
    1,
    Math.min(
      session.durationSeconds,
      Math.round(((session.submittedAt ?? Date.now()) - session.startedAt) / 1000)
    )
  );
  const answered = Math.max(1, session.answeredCount);
  const avgSecondsPerQuestion = Math.round(timeUsedSeconds / answered);
  const blankCount = cfg.questionCount - session.answeredCount;

  let timeFeedback = '';
  if (blankCount > 0) {
    timeFeedback = `Masih ada ${blankCount} soal yang belum diisi. Pada ujian CPNS tidak ada pengurangan nilai untuk jawaban salah — pastikan semua soal terisi penuh sebelum waktu habis.`;
  } else if (timeUsedSeconds < session.durationSeconds * 0.35) {
    timeFeedback = `Pengerjaan sangat cepat (${Math.round(timeUsedSeconds / 60)} dari ${cfg.durationMinutes} menit, rata-rata ${avgSecondsPerQuestion} detik/soal). Pastikan tetap teliti membaca kata kunci soal agar tidak terkecoh.`;
  } else if (timeUsedSeconds <= session.durationSeconds * 0.92) {
    timeFeedback = `Pembagian waktu sangat baik (${Math.round(timeUsedSeconds / 60)} dari ${cfg.durationMinutes} menit, rata-rata ${avgSecondsPerQuestion} detik/soal). Ritme ini ideal untuk menghadapi ujian CAT BKN 100 menit.`;
  } else {
    timeFeedback = `Waktu pengerjaan mendekati batas ${cfg.durationMinutes} menit. Latih mempercepat baca soal yang panjang dan gunakan tombol Ragu-ragu agar tidak tertahan di satu nomor.`;
  }

  const sorted = [...subtopics].sort((a, b) => b.percentage - a.percentage);
  const pickCount = Math.min(3, Math.max(1, Math.floor(sorted.length / 2)));
  const strengths = sorted.slice(0, pickCount);
  const weaknesses = [...sorted].reverse().slice(0, pickCount);

  const recommendations: string[] = [];

  if (sections.TWK) {
    const twk = sections.TWK;
    if (!twk.passed) {
      recommendations.push(
        `TWK (${twk.earnedScore}/150, batas lulus ${PASSING_GRADES.TWK}): Soal BKN terbaru mengutamakan penalaran studi kasus. Pelajari beda Nasionalisme vs Chauvinisme, 9 Nilai Integritas KPK, 5 Nilai Bela Negara, Pasal UUD kontekstual, dan EYD V (gaya Sang Tutor & Viracun).`
      );
    } else if (twk.earnedScore < 105) {
      recommendations.push(
        `TWK sudah lulus (${twk.earnedScore}). Asah penalaran pengamalan Sila 2 vs Sila 5, kalimat efektif, dan gagasan utama paragraf untuk mencapai skor aman ≥105.`
      );
    }
  }

  if (sections.TIU) {
    const tiu = sections.TIU;
    if (!tiu.passed) {
      recommendations.push(
        `TIU (${tiu.earnedScore}/175, batas lulus ${PASSING_GRADES.TIU}): Kuasai dulu penyumbang skor cepat ala Privat Al Faiz — Deret Angka, Pola Gambar (Figural), Silogisme dasar, dan pecahan istimewa (12,5%–87,5%).`
      );
    } else if (tiu.earnedScore < 120) {
      recommendations.push(
        `TIU sudah lulus (${tiu.earnedScore}). Naikkan skor ke 125+ dengan melatih Analogi Kalimat, Perbandingan Berbalik Nilai, dan soal cerita kecepatan/diskon.`
      );
    }
  }

  if (sections.TKP) {
    const tkp = sections.TKP;
    if (!tkp.passed) {
      recommendations.push(
        `TKP (${tkp.earnedScore}/225, batas lulus ${PASSING_GRADES.TKP}): Fokus kenali kata kunci tiap aspek (Pelayanan = solutif & patuh aturan; TIK = aman & mau belajar; Anti Radikalisme = dialog & lapor resmi). Hindari memilih sikap pasif atau sepihak.`
      );
    } else if (tkp.earnedScore < 195) {
      recommendations.push(
        `TKP sudah lulus batas minimal (${tkp.earnedScore}). Untuk aman bersaing di peringkat formasi, targetkan ≥195 poin dengan membedakan jawaban poin 5 (berdampak positif ke tim/publik) dari poin 4.`
      );
    }
  }

  const weakNames = weaknesses.map((w) => `${w.section} · ${w.subtopic} (${w.percentage}%)`).join(', ');
  recommendations.push(
    `Materi prioritas untuk dipelajari ulang: ${weakNames}. Klik tombol "Perlu Dipelajari" di bagian pembahasan di bawah untuk membaca penjelasan dan tips cepatnya.`
  );

  let headline = '';
  if (session.examType === 'FULL') {
    const failedSecs = includedSections.filter((s) => !sections[s]?.passed);
    if (allPassed && total >= 420) {
      headline = `Luar biasa! Anda lulus ambang batas semua subtes dengan skor kompetitif ${total}/${maxTotal} — kuat untuk bersaing di perankingan SKB.`;
    } else if (allPassed) {
      headline = `Selamat! Anda lulus nilai minimal semua subtes (${total}/${maxTotal}). Tingkatkan skor menuju ≥410 agar makin aman di perankingan formasi.`;
    } else {
      headline = `Belum lulus ambang batas pada subtes: ${failedSecs.join(', ')} (Total ${total}/${maxTotal}). Pelajari pembahasan di bawah lalu coba lagi dengan paket soal baru.`;
    }
  } else {
    const sec = sections[session.examType]!;
    if (sec.passed && sec.earnedScore >= Math.round(sec.maxScore * 0.82)) {
      headline = `Hasil sangat kuat pada ${cfg.title}! Nilai ${sec.earnedScore}/${sec.maxScore} (batas lulus ${sec.passingGrade}) — siap bersaing di peringkat atas.`;
    } else if (sec.passed) {
      headline = `Selamat! Anda lulus nilai minimal ${cfg.title} dengan skor ${sec.earnedScore}/${sec.maxScore} (batas lulus ${sec.passingGrade}).`;
    } else {
      headline = `Nilai ${cfg.title} Anda (${sec.earnedScore}/${sec.maxScore}) masih kurang ${sec.passingGrade - sec.earnedScore} poin dari batas lulus (${sec.passingGrade}). Pelajari pembahasannya lalu coba ulang.`;
    }
  }

  return {
    headline,
    overallStatus: allPassed ? 'LULUS' : 'BELUM_LULUS',
    timeUsedSeconds,
    avgSecondsPerQuestion,
    timeFeedback,
    strengths,
    weaknesses,
    recommendations
  };
}
