import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { gradeExam, normalizeExamType } from '$lib/server/exam';
import type { AnswerState } from '$lib/types';

export const POST: RequestHandler = async ({ request }) => {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Payload JSON tidak valid.' }, { status: 400 });
  }

  const questionIds = Array.isArray(body.questionIds)
    ? body.questionIds.map(Number).filter((n) => Number.isInteger(n))
    : undefined;

  const result = gradeExam({
    sessionId: typeof body.sessionId === 'string' ? body.sessionId : crypto.randomUUID(),
    examType: normalizeExamType(body.examType),
    participantName: typeof body.participantName === 'string' ? body.participantName : 'Peserta SKD 2027',
    startedAt: Number(body.startedAt) || Date.now(),
    submittedAt: Number(body.submittedAt) || Date.now(),
    questionIds,
    answers:
      body.answers && typeof body.answers === 'object'
        ? (body.answers as Record<string, Partial<AnswerState>>)
        : {}
  });

  return json({ result });
};
