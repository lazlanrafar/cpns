import type { QuestionSeed } from '../../types';
import { TKP_QUESTIONS } from './tkp';
import { TIU_QUESTIONS } from './tiu';
import { TWK_QUESTIONS } from './twk';
import { TWK_EXTRA_QUESTIONS } from './twk-extra';
import { TIU_EXTRA_QUESTIONS } from './tiu-extra';
import { TKP_EXTRA_QUESTIONS } from './tkp-extra';

/**
 * Bank soal SKD CPNS 2027: 330 soal unik (3x paket penuh CAT BKN):
 * - TWK: 90 soal (IDs 81-110, 111-170)
 * - TIU: 105 soal (IDs 46-80, 171-240) termasuk 27 Figural SVG
 * - TKP: 135 soal (IDs 1-45, 241-330)
 */
export const ALL_QUESTIONS: QuestionSeed[] = [
  ...TKP_QUESTIONS,
  ...TIU_QUESTIONS,
  ...TWK_QUESTIONS,
  ...TWK_EXTRA_QUESTIONS,
  ...TIU_EXTRA_QUESTIONS,
  ...TKP_EXTRA_QUESTIONS
];
