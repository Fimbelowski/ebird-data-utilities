import { describe, expect, it } from 'vitest';

import columnNumberToSheetColumnAddress from './columnNumberToSheetColumnAddress';

describe('columnNumberToSheetColumnAddress', () => {
  it('returns the correct column address', () => {
    expect(columnNumberToSheetColumnAddress(0)).toBe('A');
    expect(columnNumberToSheetColumnAddress(1)).toBe('B');
    expect(columnNumberToSheetColumnAddress(25)).toBe('Z');
    expect(columnNumberToSheetColumnAddress(26)).toBe('AA');
    expect(columnNumberToSheetColumnAddress(27)).toBe('AB');
    expect(columnNumberToSheetColumnAddress(52)).toBe('BA');
    expect(columnNumberToSheetColumnAddress(53)).toBe('BB');
    expect(columnNumberToSheetColumnAddress(701)).toBe('ZZ');
    expect(columnNumberToSheetColumnAddress(702)).toBe('AAA');
  });
});
