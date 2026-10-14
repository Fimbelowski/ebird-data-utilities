import type { EbirdTaxon } from './types.ts';
import isNonEmptyStringOrThrow from '../isNonEmptyStringOrThrow/isNonEmptyStringOrThrow.ts';
import isTypeOrThrow from '../isTypeOrThrow/isTypeOrThrow.ts';
import parseRawEbirdTaxon from './parseRawEbirdTaxon.ts';

export default function parseRawEbirdTaxonomy(rawEbirdTaxonomy: string) {
  isTypeOrThrow(rawEbirdTaxonomy, 'string');
  isNonEmptyStringOrThrow(rawEbirdTaxonomy);

  const speciesCommonNameToEbirdTaxon: Map<string, EbirdTaxon> = new Map();

  const rows = rawEbirdTaxonomy.split('\n').slice(1, -1);
  rows.forEach((row) => {
    const parsedTaxon = parseRawEbirdTaxon(row);
    speciesCommonNameToEbirdTaxon.set(parsedTaxon.commonName, parsedTaxon);
  });

  return speciesCommonNameToEbirdTaxon;
}
