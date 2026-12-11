import { drawPublicQuestions, getBankStats, getPublicQuestionsByIds, gradeExam } from '../src/lib/server/exam';
import { ALL_QUESTIONS } from '../src/lib/server/seed/index';
import type { AnswerState, ExamType } from '../src/lib/types';

function assert(cond: boolean, msg: string) {
  if (!cond) {
    console.error(`TEST FAIL: ${msg}`);
    process.exit(1);
  }
}

const stats = getBankStats();
assert(stats.total === 330 && stats.TWK === 90 && stats.TIU === 105 && stats.TKP === 135, `Unexpected bank stats: ${JSON.stringify(stats)}`);

const QUESTION_MAP = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));

const CASES: { type: ExamType; count: number; maxScore: number }[] = [
  { type: 'FULL', count: 110, maxScore: 550 },
  { type: 'TWK', count: 30, maxScore: 150 },
  { type: 'TIU', count: 35, maxScore: 175 },
  { type: 'TKP', count: 45, maxScore: 225 }
];

for (const tc of CASES) {
  // Attempt 1 draw
  const draw1 = drawPublicQuestions(tc.type, []);
  assert(draw1.questions.length === tc.count, `Expected ${tc.count} questions for ${tc.type}`);
  assert(draw1.questionIds.length === tc.count, `Expected ${tc.count} IDs for ${tc.type}`);
  assert(new Set(draw1.questionIds).size === tc.count, `Duplicate IDs drawn in ${tc.type}`);
  assert(draw1.questions[0].displayNumber === 1, `First displayNumber must be 1 for ${tc.type}`);

  // FULL order check: 1-30 TWK, 31-65 TIU, 66-110 TKP
  if (tc.type === 'FULL') {
    for (let i = 0; i < 30; i++) assert(draw1.questions[i].section === 'TWK', `FULL #${i + 1} must be TWK`);
    for (let i = 30; i < 65; i++) assert(draw1.questions[i].section === 'TIU', `FULL #${i + 1} must be TIU`);
    for (let i = 65; i < 110; i++) assert(draw1.questions[i].section === 'TKP', `FULL #${i + 1} must be TKP`);
  }

  // Anti-spoiler check
  for (const q of draw1.questions) {
    const raw = q as unknown as Record<string, unknown>;
    assert(!('answer' in raw) && !('scores' in raw) && !('explanation' in raw) && !('tip' in raw), `Spoiler leak on Q${q.id}`);
  }

  // Resume check by exact IDs
  const resumed = getPublicQuestionsByIds(tc.type, draw1.questionIds);
  assert(resumed.length === tc.count, `Resume length mismatch for ${tc.type}`);
  assert(resumed[0].id === draw1.questionIds[0], `Resume order mismatch for ${tc.type}`);

  // Attempt 2 draw excluding Attempt 1 IDs -> MUST return 100% disjoint brand-new questions (bank is 3x size!)
  const draw2 = drawPublicQuestions(tc.type, draw1.questionIds);
  const set1 = new Set(draw1.questionIds);
  const overlap12 = draw2.questionIds.filter((id) => set1.has(id)).length;
  assert(overlap12 === 0, `Expected 0 overlap between attempt 1 & 2 for ${tc.type}, got ${overlap12}`);

  // Attempt 3 draw excluding Attempt 1 + 2 IDs -> ALSO 0 overlap (3 full disjoint sets!)
  const draw3 = drawPublicQuestions(tc.type, [...draw1.questionIds, ...draw2.questionIds]);
  const set12 = new Set([...draw1.questionIds, ...draw2.questionIds]);
  const overlap3 = draw3.questionIds.filter((id) => set12.has(id)).length;
  assert(overlap3 === 0, `Expected 0 overlap on attempt 3 for ${tc.type}, got ${overlap3}`);

  // Grade attempt 1 with optimal answers -> exact max score & LULUS
  const answers: Record<number, AnswerState> = {};
  for (const id of draw1.questionIds) {
    const q = QUESTION_MAP.get(id)!;
    answers[id] = { selectedOption: q.answer, isFlagged: false };
  }

  const now = Date.now();
  const result = gradeExam({
    sessionId: `test-${tc.type}`,
    examType: tc.type,
    participantName: `Tester ${tc.type}`,
    startedAt: now - 25 * 60 * 1000,
    submittedAt: now,
    questionIds: draw1.questionIds,
    answers
  });

  assert(result.session.totalScore === tc.maxScore, `Expected ${tc.maxScore}, got ${result.session.totalScore}`);
  assert(result.evaluation.overallStatus === 'LULUS', `Expected LULUS for ${tc.type}`);
  assert(result.questions.length === tc.count, `Expected ${tc.count} reviewed questions`);
}

console.log('ALL TESTS PASSED: 330-QUESTION BANK, 3 DISJOINT RANDOMIZED SETS, FULL 110-Q MODE, ANTI-SPOILER, & GRADING.');
