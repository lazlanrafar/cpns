import { ALL_QUESTIONS } from '../src/lib/server/seed/index';
import type { OptionKey, Section } from '../src/lib/types';

const KEYS: OptionKey[] = ['A', 'B', 'C', 'D', 'E'];

let errors = 0;
function assert(cond: boolean, msg: string) {
  if (!cond) {
    console.error(`FAIL: ${msg}`);
    errors++;
  }
}

assert(ALL_QUESTIONS.length === 110, `Expected 110 questions, got ${ALL_QUESTIONS.length}`);

const counts: Record<Section, number> = { TKP: 0, TIU: 0, TWK: 0 };
const keyDist: Record<Section, Record<OptionKey, number>> = {
  TKP: { A: 0, B: 0, C: 0, D: 0, E: 0 },
  TIU: { A: 0, B: 0, C: 0, D: 0, E: 0 },
  TWK: { A: 0, B: 0, C: 0, D: 0, E: 0 }
};

ALL_QUESTIONS.forEach((q, idx) => {
  const expectedId = idx + 1;
  assert(q.id === expectedId, `Question at index ${idx} has id ${q.id}, expected ${expectedId}`);

  if (q.id <= 45) assert(q.section === 'TKP', `Q${q.id} must be TKP`);
  else if (q.id <= 80) assert(q.section === 'TIU', `Q${q.id} must be TIU`);
  else assert(q.section === 'TWK', `Q${q.id} must be TWK`);

  counts[q.section]++;
  assert(KEYS.includes(q.answer), `Q${q.id} invalid answer ${q.answer}`);
  keyDist[q.section][q.answer]++;

  for (const k of KEYS) {
    assert(typeof q.options[k] === 'string' && q.options[k].trim().length > 0, `Q${q.id} option ${k} empty`);
  }

  assert(q.question.trim().length > 10, `Q${q.id} question too short`);
  assert(q.explanation.trim().length > 15, `Q${q.id} explanation too short`);
  assert(q.tip.trim().length > 5, `Q${q.id} tip too short`);

  if (q.section === 'TKP') {
    assert(Boolean(q.scores), `TKP Q${q.id} missing scores`);
    if (q.scores) {
      const vals = KEYS.map((k) => q.scores![k]).sort((a, b) => a - b);
      assert(
        JSON.stringify(vals) === JSON.stringify([1, 2, 3, 4, 5]),
        `TKP Q${q.id} scores must be permutation of 1..5, got ${JSON.stringify(vals)}`
      );
      assert(q.scores[q.answer] === 5, `TKP Q${q.id} answer ${q.answer} does not have score 5`);
    }
  } else {
    assert(!q.scores, `${q.section} Q${q.id} should not have TKP scores`);
  }

  if (q.svg) {
    assert(q.svg.includes('<svg') && q.svg.includes('</svg>'), `Q${q.id} invalid SVG`);
  }
});

assert(counts.TKP === 45, `Expected 45 TKP, got ${counts.TKP}`);
assert(counts.TIU === 35, `Expected 35 TIU, got ${counts.TIU}`);
assert(counts.TWK === 30, `Expected 30 TWK, got ${counts.TWK}`);

console.log('Counts:', counts);
console.log('Answer key distribution:', keyDist);

if (errors > 0) {
  console.error(`Validation failed with ${errors} errors.`);
  process.exit(1);
}
console.log('ALL 110 QUESTIONS VALIDATED SUCCESSFULLY.');
