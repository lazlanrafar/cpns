import type { QuestionSeed } from '../../types';
import { TKP_QUESTIONS } from './tkp';
import { TIU_QUESTIONS } from './tiu';
import { TWK_QUESTIONS } from './twk';

/**
 * Urutan resmi simulasi: Mulai dari TKP (1-45), lalu TIU (46-80), lalu TWK (81-110).
 * Total: 110 soal sesuai SKD CPNS acuan 2024 (KepmenPANRB 321/2024).
 */
export const ALL_QUESTIONS: QuestionSeed[] = [
  ...TKP_QUESTIONS,
  ...TIU_QUESTIONS,
  ...TWK_QUESTIONS
];
