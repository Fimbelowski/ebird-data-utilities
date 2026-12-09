import { describe, expect, it } from 'vitest';

import getSpeciesPageLink from './getSpeciesPageLink';
import parseRawEbirdTaxonomy from '../../EbirdTaxonomy/parseRawEbirdTaxonomy';
import rawEbirdTaxonomy from '../../ebirdTaxonomy/rawEbirdTaxonomy.txt?raw';

const EBIRD_TAXONOMY = parseRawEbirdTaxonomy(rawEbirdTaxonomy);
const EXAMPLE_LOCATION_CODE = 'US-NY-029';

describe('getSpeciesPageLink', () => {
  it('returns the correct link when location codes are included', () => {
    expect(
      getSpeciesPageLink(
        'Mallard',
        EBIRD_TAXONOMY,
        EXAMPLE_LOCATION_CODE,
        true,
      ),
    ).toBe('https://ebird.org/species/mallar3/US-NY-029');

    expect(
      getSpeciesPageLink(
        'Bald Eagle',
        EBIRD_TAXONOMY,
        EXAMPLE_LOCATION_CODE,
        true,
      ),
    ).toBe('https://ebird.org/species/baleag/US-NY-029');
  });

  it('returns the correct link when location codes are NOT included', () => {
    expect(
      getSpeciesPageLink(
        'Pied-billed Grebe',
        EBIRD_TAXONOMY,
        EXAMPLE_LOCATION_CODE,
        false,
      ),
    ).toBe('https://ebird.org/species/pibgre');

    expect(
      getSpeciesPageLink(
        'Yellow-rumped Warbler',
        EBIRD_TAXONOMY,
        EXAMPLE_LOCATION_CODE,
        false,
      ),
    ).toBe('https://ebird.org/species/yerwar');
  });

  it('throws when an unrecognized species is passed in', () => {
    expect(() =>
      getSpeciesPageLink(
        'Willet',
        EBIRD_TAXONOMY,
        EXAMPLE_LOCATION_CODE,
        false,
      ),
    ).toThrow();
  });
});
