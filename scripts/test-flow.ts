import { getPublicQuestions, gradeExam } from '../src/lib/server/exam';
import { ALL_QUESTIONS } from '../src/lib/server/seed/index';
import type { AnswerState, Section } from '../src/lib/types';

function assert(cond: boolean, msg: string) {
  if (!cond) {
    console.error(`TEST FAIL: ${msg}`);
    process.exit(1);
  }
}

const CASES: { type: Section; count: number; maxScore: number }[] = [
  { type: 'TWK', count: 30, maxScore: 150 },
  { type: 'TIU', count: 35, maxScore: 175 },
  { type: 'TKP', count: 45, maxScore: 225 }
];

for (const tc of CASES) {
  const pub = getPublicQuestions(tc.type);
  assert(pub.length === tc.count, `Expected ${tc.count} public questions for ${tc.type}`);
  assert(pub[0].displayNumber === 1, `First question displayNumber must be 1 for ${tc.type}`);

  // Anti-spoiler check
  for (const q of pub) {
    const raw = q as unknown as Record<string, unknown>;
    assert(q.section === tc.type, `Unexpected section ${q.section}`);
    assert(!('answer' in raw) && !('scores' in raw) && !('explanation' in raw) && !('tip' in raw), `Spoiler leak on Q${q.id}`);
  }

  const answers: Record<number, AnswerState> = {};
  for (const q of ALL_QUESTIONS.filter((item) => item.section === tc.type)) {
    answers[q.id] = { selectedOption: q.answer, isFlagged: false };
  }

  const now = Date.now();
  const result = gradeExam({
    sessionId: `test-${tc.type}`,
    examType: tc.type,
    participantName: `Tester ${tc.type}`,
    startedAt: now - 10 * 60 * 1000,
    submittedAt: now,
    answers
  });

  assert(result.session.totalScore === tc.maxScore, `Expected ${tc.maxScore}, got ${result.session.totalScore}`);
  assert(result.evaluation.overallStatus === 'LULUS', `Expected LULUS for ${tc.type}`);
  assert(result.questions.length === tc.count, `Expected ${tc.count} reviewed questions`);
}

console.log('STATELESS SQLITE GRADING + ANTI-SPOILER TESTS PASSED (TWK, TIU, TKP).');
