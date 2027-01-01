import { describe, expect, it } from 'vitest';

import { columnIndexToSheetColumnAddress } from '../columnIndexToSheetColumnAddress';

describe('columnNumberToSheetColumnAddress', () => {
  it('returns the correct column address', () => {
    expect(columnIndexToSheetColumnAddress(0)).toBe('A');
    expect(columnIndexToSheetColumnAddress(1)).toBe('B');
    expect(columnIndexToSheetColumnAddress(25)).toBe('Z');
    expect(columnIndexToSheetColumnAddress(26)).toBe('AA');
    expect(columnIndexToSheetColumnAddress(27)).toBe('AB');
    expect(columnIndexToSheetColumnAddress(52)).toBe('BA');
    expect(columnIndexToSheetColumnAddress(53)).toBe('BB');
    expect(columnIndexToSheetColumnAddress(701)).toBe('ZZ');
    expect(columnIndexToSheetColumnAddress(702)).toBe('AAA');
  });
});
