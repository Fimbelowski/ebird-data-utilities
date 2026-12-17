import { NUM_MONTHS_PER_YEAR, NUM_WEEKS_PER_MONTH } from '../../constants';

export default function chunkFrequenciesByMonth(frequencies: number[]) {
  const chunkedFrequencies: number[][] = [];

  for (let i = 0; i < NUM_MONTHS_PER_YEAR; i++) {
    const left = i * NUM_WEEKS_PER_MONTH;
    const right = left + NUM_WEEKS_PER_MONTH;

    chunkedFrequencies.push([...frequencies.slice(left, right)]);
  }

  return chunkedFrequencies;
}
