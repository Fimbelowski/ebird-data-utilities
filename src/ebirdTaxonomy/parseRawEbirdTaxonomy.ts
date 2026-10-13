import type { EbirdTaxon } from './types.ts';
import parseRawEbirdTaxon from './parseRawEbirdTaxon.ts';

export default function parseRawEbirdTaxonomy(rawEbirdTaxonomy: string) {
  if (typeof rawEbirdTaxonomy !== 'string') {
    throw new Error(
      `parseRawEbirdTaxonomy: non-string argument "${rawEbirdTaxonomy}" received.`,
    );
  }

  if (rawEbirdTaxonomy === '') {
    throw new Error('parseRawEbirdTaxonomy: empty string received.');
  }

  const speciesCommonNameToEbirdTaxon: Array<[string, EbirdTaxon]> = [];

  const rows = rawEbirdTaxonomy.split('\n').slice(1, -1);
  rows.forEach((row) => {
    const parsedTaxon = parseRawEbirdTaxon(row);
    speciesCommonNameToEbirdTaxon.push([parsedTaxon.commonName, parsedTaxon]);
  });

  return speciesCommonNameToEbirdTaxon;
}
