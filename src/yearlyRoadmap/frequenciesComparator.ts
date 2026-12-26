export default function frequenciesComparator(
  frequenciesA: number[],
  frequenciesB: number[],
): -1 | 0 | 1 {
  const reducer = (accumulator: number, currentValue: number) =>
    accumulator + currentValue;

  const cumulativeFrequencyA = Math.fround(frequenciesA.reduce(reducer, 0));
  const cumulativeFrequencyB = Math.fround(frequenciesB.reduce(reducer, 0));

  if (cumulativeFrequencyA === cumulativeFrequencyB) {
    return 0;
  } else if (cumulativeFrequencyA > cumulativeFrequencyB) {
    return -1;
  }

  return 1;
}
