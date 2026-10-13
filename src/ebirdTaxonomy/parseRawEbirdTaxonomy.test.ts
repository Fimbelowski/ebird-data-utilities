import { describe, expect, it } from 'vitest';

import parseRawEbirdTaxonomy from './parseRawEbirdTaxonomy';

import rawEbirdTaxonomy from './rawEbirdTaxonomy.txt?raw';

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
    const parsedEbirdTaxonomy = parseRawEbirdTaxonomy(rawEbirdTaxonomy);

    expect(parsedEbirdTaxonomy).toMatchSnapshot();
  });
});
