import type { EbirdTaxonomy } from '../../EbirdTaxonomy/types';

const LINK_BASE = 'https://ebird.org/species';

export default function getSpeciesPageLink(
  species: string,
  ebirdTaxonomy: EbirdTaxonomy,
  locationCode: string,
  includeLocationCode: boolean,
) {
  const ebirdSpecies = ebirdTaxonomy.get(species);

  if (ebirdSpecies === undefined) {
    throw new Error(`Unrecognized species: ${species}`);
  }

  let link = `${LINK_BASE}/${ebirdSpecies.speciesCode}`;

  if (includeLocationCode) {
    link = `${link}/${locationCode}`;
  }

  return link;
}
