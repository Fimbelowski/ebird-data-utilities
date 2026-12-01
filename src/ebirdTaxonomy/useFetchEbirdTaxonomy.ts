import { useEffect } from 'react';

import fetchEbirdTaxonomy from './fetchEbirdTaxonomy';
import parseRawEbirdTaxonomy from './parseRawEbirdTaxonomy';
import useBoundStore from '../store/useBoundStore';

let hasFetchedEbirdTaxonomy = false;

export default function useFetchEbirdTaxonomy() {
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
        const parsedEbirdTaxonomy = parseRawEbirdTaxonomy(text);
        updateEbirdTaxonomy(parsedEbirdTaxonomy);
      });
  }, []);
}
