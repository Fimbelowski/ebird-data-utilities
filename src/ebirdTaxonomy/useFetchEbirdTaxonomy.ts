import { useEffect } from 'react';

import fetchEbirdTaxonomy from './fetchEbirdTaxonomy';
import useBoundStore from '../store/useBoundStore';

let hasFetchedEbirdTaxonomy = false;

export default function useFetchEbirdTaxonomy() {
  const ebirdTaxonomy = useBoundStore((state) => state.ebirdTaxonomy);

  useEffect(() => {
    if (hasFetchedEbirdTaxonomy) {
      return;
    }

    fetchEbirdTaxonomy()
      .then((response) => response.text())
      .then((text) => {
        ebirdTaxonomy.rawEbirdTaxonomy = text;
      });
  }, []);
}
