import { LAWS_PART_1 } from './lawsPart1';
import { LAWS_PART_2 } from './lawsPart2';
import { LAWS_PART_3 } from './lawsPart3';
import { LAWS_PART_4 } from './lawsPart4';
import type { PowerLaw } from '../types/powerBook';

export const ALL_POWER_LAWS: PowerLaw[] = [
  ...LAWS_PART_1,
  ...LAWS_PART_2,
  ...LAWS_PART_3,
  ...LAWS_PART_4,
];
