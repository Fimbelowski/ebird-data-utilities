import type { EbirdTaxon } from './types.ts';
import parseRawEbirdTaxon from './parseRawEbirdTaxon.ts';

export default function parseEbirdTaxonomy(rawEbirdTaxonomy: string) {
  const speciesCommonNameToEbirdTaxon: Array<[string, EbirdTaxon]> = [];

  const rows = rawEbirdTaxonomy.split('\n').slice(1, -1);
  rows.forEach((row) => {
    const parsedTaxon = parseRawEbirdTaxon(row);
    speciesCommonNameToEbirdTaxon.push([parsedTaxon.commonName, parsedTaxon]);
  });

  return speciesCommonNameToEbirdTaxon;
}
