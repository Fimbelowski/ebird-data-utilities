import type { ReactNode } from 'react';

export default function mapArbitraryNumberOfElements(
  numElements: number,
  mapFn: (index: number) => ReactNode,
) {
  return Array(numElements)
    .fill(null)
    .map((_, index) => mapFn(index));
}
