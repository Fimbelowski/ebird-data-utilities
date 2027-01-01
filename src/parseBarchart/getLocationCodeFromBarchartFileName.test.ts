import { describe, expect, it } from 'vitest';

import { getLocationCodeFromBarchartFileName } from './getLocationCodeFromBarchartFileName';

describe('getLocationCodeFromBarchartFileName', () => {
  it('returns a location code from a file name when one is present', () => {
    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_US-NY-029__1900_2026_1_12_barchart(5)',
      ),
    ).toBe('US-NY-029');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_US-NY__1900_2026_1_12_barchart(5)',
      ),
    ).toBe('US-NY');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_US__1900_2026_1_12_barchart(5)',
      ),
    ).toBe('US');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_CN-34__1900_2026_1_12_barchart(5)',
      ),
    ).toBe('CN-34');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_RU-ALT__1900_2026_1_12_barchart(5)',
      ),
    ).toBe('RU-ALT');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_CA-QC-CAN__1900_2026_1_12_barchart(5)',
      ),
    ).toBe('CA-QC-CAN');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_CA-NS-CB__1900_2026_1_12_barchart(5)',
      ),
    ).toBe('CA-NS-CB');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_JP-23__1900_2026_1_12_barchart(5)',
      ),
    ).toBe('JP-23');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_JP-01-11__1900_2026_1_12_barchart(5)',
      ),
    ).toBe('JP-01-11');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_JP-01-142__1900_2026_1_12_barchart(5)',
      ),
    ).toBe('JP-01-142');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_L207765__1900_2026_1_12_barchart(1)',
      ),
    ).toBe('L207765');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_L1__1900_2026_1_12_barchart(1)',
      ),
    ).toBe('L1');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_L10__1900_2026_1_12_barchart(1)',
      ),
    ).toBe('L10');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_L10__1900_2026_1_12_barchart(1)',
      ),
    ).toBe('L10');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_L100__1900_2026_1_12_barchart(1)',
      ),
    ).toBe('L100');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_L1000__1900_2026_1_12_barchart(1)',
      ),
    ).toBe('L1000');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_L10000__1900_2026_1_12_barchart(1)',
      ),
    ).toBe('L10000');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_L100000__1900_2026_1_12_barchart(1)',
      ),
    ).toBe('L100000');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_L1000000__1900_2026_1_12_barchart(1)',
      ),
    ).toBe('L1000000');

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_L10000000__1900_2026_1_12_barchart(1)',
      ),
    ).toBe('L10000000');
  });

  it('returns null when no location code it present in the file name or is in the wrong location', () => {
    expect(getLocationCodeFromBarchartFileName('')).toBeUndefined();

    expect(getLocationCodeFromBarchartFileName('barchart')).toBeUndefined();

    expect(getLocationCodeFromBarchartFileName('US-NY-029')).toBeUndefined();

    expect(
      getLocationCodeFromBarchartFileName('barchart_US-NY-029'),
    ).toBeUndefined();

    expect(
      getLocationCodeFromBarchartFileName(
        'ebird_L100000000__1900_2026_1_12_barchart(1)',
      ),
    ).toBeUndefined();
  });
});
