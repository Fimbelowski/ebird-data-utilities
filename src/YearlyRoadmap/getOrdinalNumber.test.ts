import { describe, expect, it } from 'vitest';

import { getOrdinalNumber } from './getOrdinalNumber';

describe('getOrdinalNumberSuffix', () => {
  it('returns the correct number for aughts', () => {
    expect(getOrdinalNumber(0)).toBe('0th');
    expect(getOrdinalNumber(1)).toBe('1st');
    expect(getOrdinalNumber(2)).toBe('2nd');
    expect(getOrdinalNumber(3)).toBe('3rd');
    expect(getOrdinalNumber(4)).toBe('4th');
    expect(getOrdinalNumber(5)).toBe('5th');
    expect(getOrdinalNumber(6)).toBe('6th');
    expect(getOrdinalNumber(7)).toBe('7th');
    expect(getOrdinalNumber(8)).toBe('8th');
    expect(getOrdinalNumber(9)).toBe('9th');
  });

  it('returns the correct number for numbers greater than or equal to 20', () => {
    expect(getOrdinalNumber(20)).toBe('20th');
    expect(getOrdinalNumber(21)).toBe('21st');
    expect(getOrdinalNumber(22)).toBe('22nd');
    expect(getOrdinalNumber(23)).toBe('23rd');
    expect(getOrdinalNumber(24)).toBe('24th');

    expect(getOrdinalNumber(99)).toBe('99th');
    expect(getOrdinalNumber(100)).toBe('100th');
    expect(getOrdinalNumber(1000)).toBe('1000th');
    expect(getOrdinalNumber(1001)).toBe('1001st');
  });

  it('returns the correct number for 11, 12, and 13', () => {
    expect(getOrdinalNumber(11)).toBe('11th');
    expect(getOrdinalNumber(12)).toBe('12th');
    expect(getOrdinalNumber(13)).toBe('13th');
  });
});
