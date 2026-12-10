export type TaxonomyCategory =
  | 'domestic'
  | 'form'
  | 'hybrid'
  | 'intergrade'
  | 'issf'
  | 'slash'
  | 'species'
  | 'spuh';

export const ALL_TAXONOMY_CATEGORIES: TaxonomyCategory[] = [
  'domestic',
  'form',
  'hybrid',
  'intergrade',
  'issf',
  'slash',
  'species',
  'spuh',
];

export interface EbirdTaxonBase {
  bandingCodes?: string[];
  category: TaxonomyCategory;
  commonName: string;
  commonNameCodes?: string[];
  familyCode?: string;
  familyCommonName?: string;
  familyScientificName?: string;
  order?: string;
  reportAs?: string;
  scientificName: string;
  scientificNameCodes?: string[];
  speciesCode: string;
  taxonOrder: number;
}

interface ExtantEbirdTaxon extends EbirdTaxonBase {
  extinct: false;
  extinctYear: undefined;
}

interface ExtinctEbirdTaxon extends EbirdTaxonBase {
  extinct: true;
  extinctYear: number;
}

export type EbirdTaxon = ExtantEbirdTaxon | ExtinctEbirdTaxon;

export type EbirdTaxonomy = Map<string, EbirdTaxon>;
