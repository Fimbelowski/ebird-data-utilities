import { useEffect } from 'react';

import fetchEbirdTaxonomy from './fetchEbirdTaxonomy';
import useBoundStore from '../store/useBoundStore';

const SPECIES_PAGE_LINK_BASE = 'https://ebird.org/species';

let hasFetchedEbirdTaxonomy = false;

export default function useEbirdTaxonomy() {
  const ebirdTaxonomy = useBoundStore((state) => state.ebirdTaxonomy);
  const updateEbirdTaxonomy = useBoundStore(
    (state) => state.updateEbirdTaxonomy,
  );

  useEffect(() => {
    if (hasFetchedEbirdTaxonomy) {
      return;
    }

    fetchEbirdTaxonomy()
      .then((response) => response.text())
      .then((text) => {
        updateEbirdTaxonomy(text);
      });
  }, []);

  function getSpeciesPageLink(
    speciesCommonName: string,
    locationCode: string,
    includeLocationCode: boolean,
  ) {
    const ebirdSpecies = getTaxonOrThrow(speciesCommonName);

    let link = `${SPECIES_PAGE_LINK_BASE}/${ebirdSpecies.speciesCode}`;

    if (includeLocationCode) {
      link = `${link}/${locationCode}`;
    }

    return link;
  }

  function getTaxonOrThrow(taxonCommonName: string) {
    const taxon = ebirdTaxonomy.get(taxonCommonName);

    if (taxon === undefined) {
      throw new Error(`Unrecognized taxon: ${taxonCommonName}`);
    }

    return taxon;
  }

  return {
    getSpeciesPageLink,
  };
}
