import { browser } from '$app/environment';
import {
  EXAM_CONFIG,
  type AnswerState,
  type ExamResultPayload,
  type ExamType,
  type OptionKey,
  type SessionSummary
} from './types';

const SESSIONS_KEY = 'cpns_local_sessions_v1';
const MAX_STORED_SESSIONS = 30;

export interface LocalExamSession {
  id: string;
  examType: ExamType;
  participantName: string;
  status: 'in_progress' | 'submitted';
  durationSeconds: number;
  startedAt: number;
  submittedAt: number | null;
  currentQuestionId: number;
  /** Exact question IDs drawn for this attempt so refresh keeps identical questions */
  questionIds?: number[];
  answers: Record<number, AnswerState>;
  result?: ExamResultPayload;
}

function readAll(): LocalExamSession[] {
  if (!browser) return [];
  try {
    const raw = window.localStorage.getItem(SESSIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LocalExamSession[]) : [];
  } catch {
    return [];
  }
}

function writeAll(items: LocalExamSession[]): void {
  if (!browser) return;
  const trimmed = items.slice(0, MAX_STORED_SESSIONS);
  try {
    window.localStorage.setItem(SESSIONS_KEY, JSON.stringify(trimmed));
  } catch {
    try {
      window.localStorage.setItem(SESSIONS_KEY, JSON.stringify(trimmed.slice(0, 10)));
    } catch {
      // Ignore storage failure on restricted private mode
    }
  }
}

export function toSessionSummary(s: LocalExamSession): SessionSummary {
  const cfg = EXAM_CONFIG[s.examType] ?? EXAM_CONFIG.TWK;
  const answeredCount = Object.values(s.answers ?? {}).filter((a) => a?.selectedOption !== null).length;

  if (s.status === 'submitted' && s.result) {
    return s.result.session;
  }

  return {
    id: s.id,
    examType: s.examType,
    participantName: s.participantName,
    status: s.status,
    durationSeconds: s.durationSeconds,
    startedAt: s.startedAt,
    submittedAt: s.submittedAt,
    currentQuestionId: s.currentQuestionId,
    tkpScore: null,
    tiuScore: null,
    twkScore: null,
    totalScore: null,
    maxTotalScore: cfg.maxScore,
    questionCount: cfg.questionCount,
    passed: null,
    answeredCount
  };
}

export function listLocalSessions(): SessionSummary[] {
  return readAll()
    .sort((a, b) => b.startedAt - a.startedAt)
    .map(toSessionSummary);
}

export function getLocalSession(id: string): LocalExamSession | null {
  return readAll().find((s) => s.id === id) ?? null;
}

/** Collect recently seen question IDs for this examType so the next attempt prioritizes fresh questions */
export function getRecentQuestionIds(examType: ExamType): number[] {
  const all = readAll().sort((a, b) => b.startedAt - a.startedAt);
  const matching = all.filter((s) => s.examType === examType || s.examType === 'FULL').slice(0, 2);
  const seen = new Set<number>();
  for (const s of matching) {
    if (Array.isArray(s.questionIds)) {
      for (const id of s.questionIds) seen.add(id);
    } else if (s.result?.questions) {
      for (const q of s.result.questions) seen.add(q.id);
    }
  }
  return Array.from(seen);
}

export function createLocalSession(participantName: string, examType: ExamType = 'FULL'): LocalExamSession {
  const cfg = EXAM_CONFIG[examType] ?? EXAM_CONFIG.FULL;
  const cleanName = participantName.trim().slice(0, 60) || 'Peserta SKD 2027';
  const session: LocalExamSession = {
    id: crypto.randomUUID(),
    examType: cfg.type,
    participantName: cleanName,
    status: 'in_progress',
    durationSeconds: cfg.durationSeconds,
    startedAt: Date.now(),
    submittedAt: null,
    currentQuestionId: 0,
    answers: {}
  };

  const all = readAll();
  writeAll([session, ...all]);
  return session;
}

export function attachQuestionIds(sessionId: string, questionIds: number[]): void {
  const all = readAll();
  const idx = all.findIndex((s) => s.id === sessionId);
  if (idx < 0) return;

  all[idx] = {
    ...all[idx],
    questionIds,
    currentQuestionId:
      all[idx].currentQuestionId && questionIds.includes(all[idx].currentQuestionId)
        ? all[idx].currentQuestionId
        : (questionIds[0] ?? 1)
  };
  writeAll(all);
}

export function updateLocalSessionAnswer(
  sessionId: string,
  questionId: number,
  patch: {
    selectedOption?: OptionKey | null;
    isFlagged?: boolean;
    currentQuestionId?: number;
  }
): void {
  const all = readAll();
  const idx = all.findIndex((s) => s.id === sessionId);
  if (idx < 0 || all[idx].status !== 'in_progress') return;

  const target = all[idx];
  const prev = target.answers[questionId] ?? { selectedOption: null, isFlagged: false };

  target.answers = {
    ...target.answers,
    [questionId]: {
      selectedOption: patch.selectedOption !== undefined ? patch.selectedOption : prev.selectedOption,
      isFlagged: patch.isFlagged !== undefined ? patch.isFlagged : prev.isFlagged
    }
  };

  if (patch.currentQuestionId !== undefined) {
    target.currentQuestionId = patch.currentQuestionId;
  }

  writeAll(all);
}

export function saveLocalSessionResult(sessionId: string, result: ExamResultPayload): void {
  const all = readAll();
  const idx = all.findIndex((s) => s.id === sessionId);
  const questionIds = result.questions.map((q) => q.id);

  if (idx < 0) {
    const newEntry: LocalExamSession = {
      id: result.session.id,
      examType: result.session.examType,
      participantName: result.session.participantName,
      status: 'submitted',
      durationSeconds: result.session.durationSeconds,
      startedAt: result.session.startedAt,
      submittedAt: result.session.submittedAt,
      currentQuestionId: result.session.currentQuestionId,
      questionIds,
      answers: {},
      result
    };
    writeAll([newEntry, ...all]);
    return;
  }

  all[idx] = {
    ...all[idx],
    status: 'submitted',
    submittedAt: result.session.submittedAt,
    questionIds,
    result
  };
  writeAll(all);
}

export function deleteLocalSession(sessionId: string): void {
  const all = readAll().filter((s) => s.id !== sessionId);
  writeAll(all);
}
