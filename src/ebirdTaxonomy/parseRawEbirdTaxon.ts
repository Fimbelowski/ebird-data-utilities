import type { EbirdTaxon, EbirdTaxonBase } from './types';
import isNonEmptyStringOrThrow from '../isNonEmptyStringOrThrow/isNonEmptyStringOrThrow.ts';
import isTaxonomyCategory from './isTaxonomyCategory.ts';
import isTypeOrThrow from '../isTypeOrThrow/isTypeOrThrow.ts';

const NUM_SAFE_ELEMENTS_AT_START = 9;
const NUM_SAFE_ELEMENTS_AT_END = 5;

export default function parseRawEbirdTaxon(rawEbirdTaxon: string): EbirdTaxon {
  isTypeOrThrow(rawEbirdTaxon, 'string');
  isNonEmptyStringOrThrow(rawEbirdTaxon);

  const columns = rawEbirdTaxon.split(',');
  const [
    scientificName,
    commonName,
    speciesCode,
    category,
    taxonOrderAsString,
    rawCommonNameCodes,
    rawScientificNameCodes,
    rawBandingCodes,
    rawOrder,
  ] = columns.slice(0, NUM_SAFE_ELEMENTS_AT_START);

  if (!isTaxonomyCategory(category)) {
    throw new Error(`Unrecognized category: ${category}`);
  }

  const taxonOrder = parseInt(taxonOrderAsString, 10);
  const commonNameCodes =
    rawCommonNameCodes === '' ? undefined : rawCommonNameCodes.split(' ');
  const scientificNameCodes =
    rawScientificNameCodes === ''
      ? undefined
      : rawScientificNameCodes.split(' ');
  const bandingCodes =
    rawBandingCodes === '' ? undefined : rawBandingCodes.split(' ');
  const order = rawOrder === '' ? undefined : rawOrder;

  const rawFamilyCommonName = columns.slice(
    NUM_SAFE_ELEMENTS_AT_START,
    columns.length - NUM_SAFE_ELEMENTS_AT_END,
  );

  let familyCommonName;

  if (rawFamilyCommonName.length === 1 && rawFamilyCommonName[0] !== '') {
    familyCommonName = rawFamilyCommonName[0];
  } else if (rawFamilyCommonName.length > 1) {
    familyCommonName = rawFamilyCommonName.join(',').slice(1, -1);
  }

  const [
    rawFamilyScientificName,
    rawReportAs,
    rawExtinct,
    rawExtinctYear,
    rawFamilyCode,
  ] = columns.slice(columns.length - NUM_SAFE_ELEMENTS_AT_END);

  const familyScientificName =
    rawFamilyScientificName === '' ? undefined : rawFamilyScientificName;
  const reportAs = rawReportAs === '' ? undefined : rawReportAs;
  const extinct = rawExtinct === 'true';
  const familyCode = rawFamilyCode === '' ? undefined : rawFamilyCode;

  const taxonBase: EbirdTaxonBase = {
    bandingCodes,
    category,
    commonName,
    commonNameCodes,
    familyCode,
    familyCommonName,
    familyScientificName,
    order,
    reportAs,
    scientificName,
    scientificNameCodes,
    speciesCode,
    taxonOrder,
  };

  if (extinct) {
    return {
      ...taxonBase,
      extinct,
      extinctYear: parseInt(rawExtinctYear, 10),
    };
  } else {
    return {
      ...taxonBase,
      extinct,
      extinctYear: undefined,
    };
  }
}
