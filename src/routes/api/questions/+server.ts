import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getPublicQuestions, normalizeExamType } from '$lib/server/exam';

export const GET: RequestHandler = ({ url }) => {
  const examType = normalizeExamType(url.searchParams.get('examType'));
  return json({
    examType,
    questions: getPublicQuestions(examType)
  });
};
