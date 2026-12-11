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
  TKP: 'Tes Karakteristik Pribadi',
  TIU: 'Tes Intelegensi Umum',
  TWK: 'Tes Wawasan Kebangsaan'
};

export interface GradeExamInput {
  sessionId: string;
  examType: ExamType;
  participantName: string;
  startedAt: number;
  submittedAt?: number;
  answers: Record<string | number, Partial<AnswerState>>;
}

export function normalizeExamType(raw: unknown): ExamType {
  if (typeof raw === 'string' && VALID_EXAM_TYPES.has(raw as ExamType)) {
    return raw as ExamType;
  }
  return 'TWK';
}

function getScopedQuestions(examType: ExamType): QuestionSeed[] {
  if (examType === 'FULL') return ALL_QUESTIONS;
  return ALL_QUESTIONS.filter((q) => q.section === examType);
}

export function getPublicQuestions(examType: ExamType): PublicQuestion[] {
  // Anti-spoiler: hanya kirim data soal publik tanpa answer, scores, explanation, dan tip
  return getScopedQuestions(examType).map((q, index) => ({
    id: q.id,
    displayNumber: index + 1,
    section: q.section,
    subtopic: q.subtopic,
    question: q.question,
    svg: q.svg ?? null,
    options: q.options
  }));
}

export function gradeExam(input: GradeExamInput): ExamResultPayload {
  const examType = normalizeExamType(input.examType);
  const cfg = EXAM_CONFIG[examType];
  const includedSections = cfg.sections;
  const questions = getScopedQuestions(examType);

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
    currentQuestionId: cfg.firstQuestionId,
    tkpScore: sections.TKP ? sections.TKP.earnedScore : null,
    tiuScore: sections.TIU ? sections.TIU.earnedScore : null,
    twkScore: sections.TWK ? sections.TWK.earnedScore : null,
    totalScore,
    maxTotalScore: cfg.maxScore,
    questionCount: cfg.questionCount,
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

  const weakNames = weaknesses.map((w) => `${w.subtopic} (${w.percentage}%)`).join(', ');
  recommendations.push(
    `Materi prioritas untuk dipelajari ulang: ${weakNames}. Klik tombol "Perlu Dipelajari" di bagian pembahasan di bawah untuk membaca penjelasan dan tips cepatnya.`
  );

  let headline = '';
  if (session.examType === 'FULL') {
    headline = allPassed
      ? `Selamat! Anda lulus nilai minimal semua tes dengan total ${total}/${maxTotal}.`
      : `Nilai belum memenuhi batas minimal pada beberapa tes (total ${total}/${maxTotal}).`;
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
