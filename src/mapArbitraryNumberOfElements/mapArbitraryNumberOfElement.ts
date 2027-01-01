import type { ReactNode } from 'react';

export function mapArbitraryNumberOfElements(
  numElements: number,
  mapFn: (index: number) => ReactNode,
) {
  return Array(numElements)
    .fill(null)
    .map((_, index) => mapFn(index));
}
