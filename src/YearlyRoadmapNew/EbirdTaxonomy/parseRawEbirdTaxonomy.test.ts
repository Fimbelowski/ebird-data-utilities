import { describe, expect, it } from 'vitest';

import { parseRawEbirdTaxonomy } from '../../YearlyRoadmapNew/EbirdTaxonomy/parseRawEbirdTaxonomy';
import rawEbirdTaxonomy from '../EbirdTaxonomy/rawEbirdTaxonomy.txt?raw';

describe('parseRawEbirdTaxonomy', () => {
  it('throws when passed a non-string argument', () => {
    // @ts-ignore
    expect(() => parseRawEbirdTaxonomy(0)).toThrow();

    // @ts-ignore
    expect(() => parseRawEbirdTaxonomy(false)).toThrow();

    // @ts-ignore
    expect(() => parseRawEbirdTaxonomy({})).toThrow();

    // @ts-ignore
    expect(() => parseRawEbirdTaxonomy(undefined)).toThrow();
  });

  it('throws when passed an empty string', () => {
    expect(() => parseRawEbirdTaxonomy('')).toThrow();
  });

  it('matches the existing snapshot', () => {
    const parsedEbirdTaxonomy = parseRawEbirdTaxonomy(rawEbirdTaxonomy);

    expect(parsedEbirdTaxonomy).toMatchSnapshot();
  });
});
