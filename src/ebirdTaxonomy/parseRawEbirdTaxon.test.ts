import { describe, expect, it } from 'vitest';

import parseRawEbirdTaxon from './parseRawEbirdTaxon';

const COMMON_OSTRICH_RAW_TAXON =
  'Struthio camelus,Common Ostrich,ostric2,species,2.0,COOS,STCA,,Struthioniformes,Ostriches,Struthionidae,,,,struth1';

describe('parseRawEbirdTaxon', () => {
  it('throws when passed a non-string value', () => {
    // @ts-ignore
    expect(() => parseRawEbirdTaxon(0)).toThrow('Non-string argument');

    // @ts-ignore
    expect(() => parseRawEbirdTaxon(true)).toThrow('Non-string argument');

    // @ts-ignore
    expect(() => parseRawEbirdTaxon({})).toThrow('Non-string argument');

    // @ts-ignore
    expect(() => parseRawEbirdTaxon(undefined)).toThrow('Non-string argument');
  });

  it('throws when passed an empty string', () => {
    expect(() => parseRawEbirdTaxon('')).toThrow('Empty string received');
  });

  it('correctly parses a raw taxon', () => {
    expect(parseRawEbirdTaxon(COMMON_OSTRICH_RAW_TAXON)).toStrictEqual({
      bandingCodes: undefined,
      category: 'species',
      commonName: 'Common Ostrich',
      commonNameCodes: ['COOS'],
      extinct: false,
      extinctYear: undefined,
      familyCode: 'struth1',
      familyCommonName: 'Ostriches',
      familyScientificName: 'Struthionidae',
      order: 'Struthioniformes',
      reportAs: undefined,
      scientificName: 'Struthio camelus',
      scientificNameCodes: ['STCA'],
      speciesCode: 'ostric2',
      taxonOrder: 2,
    });
  });

  it('correctly parses a raw taxon when banding codes are not present', () => {
    expect(parseRawEbirdTaxon(COMMON_OSTRICH_RAW_TAXON)).toMatchObject({
      bandingCodes: undefined,
    });
  });

  it('correctly parses a raw taxon when banding codes are present', () => {
    expect(
      parseRawEbirdTaxon(
        'Nothocercus bonapartei,Highland Tinamou,higtin1,species,119.0,,NOBO,HITI,Tinamiformes,Tinamous,Tinamidae,,,,tinami1',
      ),
    ).toMatchObject({
      bandingCodes: ['HITI'],
    });
  });

  it('correctly parses a raw taxon when common name codes are not present', () => {
    expect(
      parseRawEbirdTaxon(
        'Apteryx sp.,kiwi sp.,kiwi1,spuh,30.0,,,,Apterygiformes,Kiwis,Apterygidae,,,,aptery1',
      ),
    ).toMatchObject({
      commonNameCodes: undefined,
    });
  });

  it('correctly parses a raw taxon when common name codes are present', () => {
    expect(parseRawEbirdTaxon(COMMON_OSTRICH_RAW_TAXON)).toMatchObject({
      commonNameCodes: ['COOS'],
    });
  });

  it('correctly parses a raw taxon when extinct is true', () => {
    expect(
      parseRawEbirdTaxon(
        'Tadorna cristata,Crested Shelduck,creshe1,species,428.0,CRSH,TACR,,Anseriformes,"Ducks, Geese, and Waterfowl",Anatidae,,true,1916,anatid1',
      ),
    ).toMatchObject({ extinct: true, extinctYear: 1916 });
  });

  it('correctly parses a raw taxon when extinct is false', () => {
    expect(parseRawEbirdTaxon(COMMON_OSTRICH_RAW_TAXON)).toMatchObject({
      extinct: false,
      extinctYear: undefined,
    });
  });

  it('correctly parses a raw taxon when family common name is not present', () => {
    expect(
      parseRawEbirdTaxon(
        'Charadriiformes sp. (shorebird sp.),shorebird sp.,shoreb1,spuh,6356.0,,,,Charadriiformes,,,,,,',
      ),
    ).toMatchObject({
      familyCommonName: undefined,
    });
  });

  it('correctly parses a raw taxon when family common name is present', () => {
    expect(parseRawEbirdTaxon(COMMON_OSTRICH_RAW_TAXON)).toMatchObject({
      familyCommonName: 'Ostriches',
    });
  });

  it('correctly parses a raw taxon when family common name is present and contains commas', () => {
    expect(
      parseRawEbirdTaxon(
        'Cerorhinca monocerata,Rhinoceros Auklet,rhiauk,species,6377.0,,CEMO,RHAU,Charadriiformes,"Auks, Murres, and Puffins",Alcidae,,,,alcida1',
      ),
    ).toMatchObject({
      familyCommonName: 'Auks, Murres, and Puffins',
    });
  });

  it('correctly parses a raw taxon when family scientific name is not present', () => {
    expect(
      parseRawEbirdTaxon(
        'Charadriiformes sp. (shorebird sp.),shorebird sp.,shoreb1,spuh,6356.0,,,,Charadriiformes,,,,,,',
      ),
    ).toMatchObject({
      familyScientificName: undefined,
    });
  });

  it('correctly parses a raw taxon when family scientific name is present', () => {
    expect(parseRawEbirdTaxon(COMMON_OSTRICH_RAW_TAXON)).toMatchObject({
      familyScientificName: 'Struthionidae',
    });
  });

  it('correctly parses a raw taxon when order is not present', () => {
    expect(
      parseRawEbirdTaxon(
        'Accipitriformes/Falconiformes sp.,diurnal raptor sp.,diurap1,spuh,12142.0,,,,,,,,,,',
      ),
    ).toMatchObject({
      order: undefined,
    });
  });

  it('correctly parses a raw taxon when order is present', () => {
    expect(parseRawEbirdTaxon(COMMON_OSTRICH_RAW_TAXON)).toMatchObject({
      order: 'Struthioniformes',
    });
  });

  it('correctly parses a raw taxon when report as is not present', () => {
    expect(parseRawEbirdTaxon(COMMON_OSTRICH_RAW_TAXON)).toMatchObject({
      reportAs: undefined,
    });
  });

  it('correctly parses a raw taxon when report as is present', () => {
    expect(
      parseRawEbirdTaxon(
        'Apteryx australis australis,Southern Brown Kiwi (South I.),sobkiw2,issf,22.0,SBKI,APAU,,Apterygiformes,Kiwis,Apterygidae,sobkiw1,,,aptery1',
      ),
    ).toMatchObject({
      reportAs: 'sobkiw1',
    });
  });

  it('correctly parses a raw taxon when scientific name codes are not present', () => {
    expect(
      parseRawEbirdTaxon(
        'Apteryx sp.,kiwi sp.,kiwi1,spuh,30.0,,,,Apterygiformes,Kiwis,Apterygidae,,,,aptery1',
      ),
    ).toMatchObject({
      scientificNameCodes: undefined,
    });
  });

  it('correctly parses a raw taxon when scientific name codes are present', () => {
    expect(parseRawEbirdTaxon(COMMON_OSTRICH_RAW_TAXON)).toMatchObject({
      scientificNameCodes: ['STCA'],
    });
  });
});
