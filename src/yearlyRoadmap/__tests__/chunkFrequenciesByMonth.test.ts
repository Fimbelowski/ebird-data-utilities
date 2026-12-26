import { describe, expect, it } from 'vitest';

import chunkFrequenciesByMonth from '../chunkFrequenciesByMonth';
import { NUM_WEEKS_PER_MONTH } from '../../constants';

const EXAMPLE_FREQUENCIES = [
  ...Array(NUM_WEEKS_PER_MONTH).fill(0.01),
  ...Array(NUM_WEEKS_PER_MONTH).fill(0.02),
  ...Array(NUM_WEEKS_PER_MONTH).fill(0.03),
  ...Array(NUM_WEEKS_PER_MONTH).fill(0.04),
  ...Array(NUM_WEEKS_PER_MONTH).fill(0.05),
  ...Array(NUM_WEEKS_PER_MONTH).fill(0.06),
  ...Array(NUM_WEEKS_PER_MONTH).fill(0.07),
  ...Array(NUM_WEEKS_PER_MONTH).fill(0.08),
  ...Array(NUM_WEEKS_PER_MONTH).fill(0.09),
  ...Array(NUM_WEEKS_PER_MONTH).fill(0.1),
  ...Array(NUM_WEEKS_PER_MONTH).fill(0.11),
  ...Array(NUM_WEEKS_PER_MONTH).fill(0.12),
];

describe('chunkFrequenciesByMonth', () => {
  it('should return an array that has been correctly chunked', () => {
    expect(chunkFrequenciesByMonth(EXAMPLE_FREQUENCIES)).toEqual([
      Array(NUM_WEEKS_PER_MONTH).fill(0.01),
      Array(NUM_WEEKS_PER_MONTH).fill(0.02),
      Array(NUM_WEEKS_PER_MONTH).fill(0.03),
      Array(NUM_WEEKS_PER_MONTH).fill(0.04),
      Array(NUM_WEEKS_PER_MONTH).fill(0.05),
      Array(NUM_WEEKS_PER_MONTH).fill(0.06),
      Array(NUM_WEEKS_PER_MONTH).fill(0.07),
      Array(NUM_WEEKS_PER_MONTH).fill(0.08),
      Array(NUM_WEEKS_PER_MONTH).fill(0.09),
      Array(NUM_WEEKS_PER_MONTH).fill(0.1),
      Array(NUM_WEEKS_PER_MONTH).fill(0.11),
      Array(NUM_WEEKS_PER_MONTH).fill(0.12),
    ]);
  });
});
