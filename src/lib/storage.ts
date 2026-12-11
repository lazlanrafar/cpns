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
    // Jika kuota localStorage penuh, buang sesi terlama lalu coba simpan ulang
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

export function createLocalSession(participantName: string, examType: ExamType = 'TWK'): LocalExamSession {
  const cfg = EXAM_CONFIG[examType] ?? EXAM_CONFIG.TWK;
  const cleanName = participantName.trim().slice(0, 60) || 'Peserta SKD 2027';
  const session: LocalExamSession = {
    id: crypto.randomUUID(),
    examType: cfg.type,
    participantName: cleanName,
    status: 'in_progress',
    durationSeconds: cfg.durationSeconds,
    startedAt: Date.now(),
    submittedAt: null,
    currentQuestionId: cfg.firstQuestionId,
    answers: {}
  };

  const all = readAll();
  writeAll([session, ...all]);
  return session;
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
    result
  };
  writeAll(all);
}

export function deleteLocalSession(sessionId: string): void {
  const all = readAll().filter((s) => s.id !== sessionId);
  writeAll(all);
}
