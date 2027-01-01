import { useEffect } from 'react';

import { EbirdTaxonomy } from '../../EbirdTaxonomy/EbirdTaxonomy';
import { fetchEbirdTaxonomy } from '../../EbirdTaxonomy/fetchEbirdTaxonomy';
import { useBoundStore } from '../../store/useBoundStore';

export function useFetchEbirdTaxonomy() {
  const hasFetchedEbirdTaxonomy = useBoundStore(
    (state) => state.hasFetchedTaxonomy,
  );
  const updateEbirdTaxonomy = useBoundStore(
    (state) => state.updateEbirdTaxonomy,
  );
  const updateHasFetchedEbirdTaxonomy = useBoundStore(
    (state) => state.updateHasFetchedEbirdTaxonomy,
  );

  useEffect(() => {
    if (hasFetchedEbirdTaxonomy) {
      return;
    }

    fetchEbirdTaxonomy()
      .then((response) => response.text())
      .then((text) => {
        updateEbirdTaxonomy(new EbirdTaxonomy(text));
        updateHasFetchedEbirdTaxonomy(true);
      })
      // Fail silently
      .catch(() => {});
  }, [
    hasFetchedEbirdTaxonomy,
    updateEbirdTaxonomy,
    updateHasFetchedEbirdTaxonomy,
  ]);
}
