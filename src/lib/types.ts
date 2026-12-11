export type Section = 'TKP' | 'TIU' | 'TWK';
export type ExamType = Section | 'FULL';
export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';
export type SessionStatus = 'in_progress' | 'submitted';

export interface QuestionSeed {
  id: number;
  section: Section;
  subtopic: string;
  question: string;
  svg?: string;
  options: Record<OptionKey, string>;
  answer: OptionKey;
  scores?: Record<OptionKey, number>;
  explanation: string;
  tip: string;
}

/** Public question shape sent to client DURING exam (zero spoiler: no key/scores/explanation) */
export interface PublicQuestion {
  id: number;
  displayNumber: number;
  section: Section;
  subtopic: string;
  question: string;
  svg: string | null;
  options: Record<OptionKey, string>;
}

/** Full question shape sent ONLY AFTER session is submitted */
export interface ReviewedQuestion extends PublicQuestion {
  answer: OptionKey;
  scores: Record<OptionKey, number> | null;
  explanation: string;
  tip: string;
  selectedOption: OptionKey | null;
  isFlagged: boolean;
  earnedScore: number;
  maxScore: number;
}

export interface AnswerState {
  selectedOption: OptionKey | null;
  isFlagged: boolean;
}

export interface SessionSummary {
  id: string;
  examType: ExamType;
  participantName: string;
  status: SessionStatus;
  durationSeconds: number;
  startedAt: number;
  submittedAt: number | null;
  currentQuestionId: number;
  tkpScore: number | null;
  tiuScore: number | null;
  twkScore: number | null;
  totalScore: number | null;
  maxTotalScore: number;
  questionCount: number;
  passed: boolean | null;
  answeredCount: number;
}

export interface SubtopicStat {
  section: Section;
  subtopic: string;
  questionCount: number;
  earnedScore: number;
  maxScore: number;
  percentage: number;
  perfectCount: number;
}

export interface SectionResult {
  section: Section;
  label: string;
  questionCount: number;
  answeredCount: number;
  earnedScore: number;
  maxScore: number;
  passingGrade: number;
  passed: boolean;
  correctOrMaxCount: number;
}

export interface TutorEvaluation {
  headline: string;
  overallStatus: 'LULUS' | 'BELUM_LULUS';
  timeUsedSeconds: number;
  avgSecondsPerQuestion: number;
  timeFeedback: string;
  strengths: SubtopicStat[];
  weaknesses: SubtopicStat[];
  recommendations: string[];
}

export interface ExamResultPayload {
  session: SessionSummary;
  includedSections: Section[];
  sections: Partial<Record<Section, SectionResult>>;
  subtopics: SubtopicStat[];
  evaluation: TutorEvaluation;
  questions: ReviewedQuestion[];
}

export const PASSING_GRADES = {
  TKP: 166,
  TIU: 80,
  TWK: 65
} as const;

export const MAX_SCORES = {
  TKP: 225,
  TIU: 175,
  TWK: 150,
  FULL: 550
} as const;

/**
 * Acuan resmi CAT BKN (KepmenPANRB 321/2024): total 100 menit untuk 110 soal gabungan.
 * Saat dipisah per tes, durasi mengikuti rekomendasi alokasi ideal tutor SKD (35 + 40 + 25 = 100 menit).
 */
export const EXAM_CONFIG: Record<
  ExamType,
  {
    type: ExamType;
    title: string;
    shortTitle: string;
    questionCount: number;
    durationMinutes: number;
    durationSeconds: number;
    maxScore: number;
    passingGrade: number | null;
    firstQuestionId: number;
    sections: Section[];
  }
> = {
  TKP: {
    type: 'TKP',
    title: 'Tes Karakteristik Pribadi (TKP)',
    shortTitle: 'Ujian TKP',
    questionCount: 45,
    durationMinutes: 35,
    durationSeconds: 35 * 60,
    maxScore: MAX_SCORES.TKP,
    passingGrade: PASSING_GRADES.TKP,
    firstQuestionId: 1,
    sections: ['TKP']
  },
  TIU: {
    type: 'TIU',
    title: 'Tes Intelegensi Umum (TIU)',
    shortTitle: 'Ujian TIU',
    questionCount: 35,
    durationMinutes: 40,
    durationSeconds: 40 * 60,
    maxScore: MAX_SCORES.TIU,
    passingGrade: PASSING_GRADES.TIU,
    firstQuestionId: 46,
    sections: ['TIU']
  },
  TWK: {
    type: 'TWK',
    title: 'Tes Wawasan Kebangsaan (TWK)',
    shortTitle: 'Ujian TWK',
    questionCount: 30,
    durationMinutes: 25,
    durationSeconds: 25 * 60,
    maxScore: MAX_SCORES.TWK,
    passingGrade: PASSING_GRADES.TWK,
    firstQuestionId: 81,
    sections: ['TWK']
  },
  FULL: {
    type: 'FULL',
    title: 'Simulasi Lengkap SKD (TKP + TIU + TWK)',
    shortTitle: 'Paket Lengkap',
    questionCount: 110,
    durationMinutes: 100,
    durationSeconds: 100 * 60,
    maxScore: MAX_SCORES.FULL,
    passingGrade: null,
    firstQuestionId: 1,
    sections: ['TKP', 'TIU', 'TWK']
  }
};
