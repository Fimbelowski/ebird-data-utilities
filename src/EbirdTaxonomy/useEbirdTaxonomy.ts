import { useEffect } from 'react';

import EbirdTaxonomy from './EbirdTaxonomy';
import fetchEbirdTaxonomy from './fetchEbirdTaxonomy';
import useBoundStore from '../store/useBoundStore';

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
        updateEbirdTaxonomy(new EbirdTaxonomy(text));
        hasFetchedEbirdTaxonomy = true;
      });
  }, []);

  return {
    ebirdTaxonomy,
  };
}
