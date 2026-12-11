import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import {
  drawPublicQuestions,
  getBankStats,
  getPublicQuestionsByIds,
  normalizeExamType
} from '$lib/server/exam';

export const GET: RequestHandler = ({ url }) => {
  const examType = normalizeExamType(url.searchParams.get('examType'));
  const drawn = drawPublicQuestions(examType, []);
  return json({
    examType,
    questionIds: drawn.questionIds,
    questions: drawn.questions,
    bankStats: getBankStats()
  });
};

export const POST: RequestHandler = async ({ request }) => {
  let body: Record<string, unknown> = {};
  try {
    body = await request.json();
  } catch {
    // Allow empty body
  }

  const examType = normalizeExamType(body.examType);

  // Resume existing session with exact saved questionIds
  if (Array.isArray(body.questionIds) && body.questionIds.length > 0) {
    const ids = body.questionIds.map(Number).filter((n) => Number.isInteger(n));
    const resumed = getPublicQuestionsByIds(examType, ids);
    if (resumed.length > 0) {
      return json({
        examType,
        questionIds: resumed.map((q) => q.id),
        questions: resumed,
        bankStats: getBankStats()
      });
    }
  }

  // Fresh stratified random draw prioritizing unseen questions
  const excludeIds = Array.isArray(body.excludeIds)
    ? body.excludeIds.map(Number).filter((n) => Number.isInteger(n))
    : [];

  const drawn = drawPublicQuestions(examType, excludeIds);
  return json({
    examType,
    questionIds: drawn.questionIds,
    questions: drawn.questions,
    bankStats: getBankStats()
  });
};
