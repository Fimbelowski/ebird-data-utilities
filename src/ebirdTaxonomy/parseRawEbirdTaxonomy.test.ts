import { describe, expect, it } from 'vitest';
import { readFileSync } from 'fs';

import parseRawEbirdTaxonomy from './parseRawEbirdTaxonomy';

const RAW_EBIRD_TAXONOMY_PATH = './src/ebirdTaxonomy/rawEbirdTaxonomy.txt';

describe('parseRawEbirdTaxonomy', () => {
  it('throws when passed a non-string argument', () => {
    // @ts-ignore
    expect(() => parseRawEbirdTaxonomy(0)).toThrow(
      'parseRawEbirdTaxonomy: non-string argument',
    );

    // @ts-ignore
    expect(() => parseRawEbirdTaxonomy(false)).toThrow(
      'parseRawEbirdTaxonomy: non-string argument',
    );

    // @ts-ignore
    expect(() => parseRawEbirdTaxonomy({})).toThrow(
      'parseRawEbirdTaxonomy: non-string argument',
    );

    // @ts-ignore
    expect(() => parseRawEbirdTaxonomy(undefined)).toThrow(
      'parseRawEbirdTaxonomy: non-string argument',
    );
  });

  it('throws when passed an empty string', () => {
    expect(() => parseRawEbirdTaxonomy('')).toThrow(
      'parseRawEbirdTaxonomy: empty string received',
    );
  });

  it('matches the existing snapshot', () => {
    const rawEbirdTaxonomy = readFileSync(RAW_EBIRD_TAXONOMY_PATH, {
      encoding: 'utf-8',
    });
    const parsedEbirdTaxonomy = parseRawEbirdTaxonomy(rawEbirdTaxonomy);

    expect(parsedEbirdTaxonomy).toMatchSnapshot();
  });
});
