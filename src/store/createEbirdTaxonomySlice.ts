import { type StateCreator } from 'zustand';

import type { CombinedState } from './useBoundStore';
import EbirdTaxonomy from '../EbirdTaxonomy/EbirdTaxonomy';

export interface EbirdTaxonomySlice {
  ebirdTaxonomy: EbirdTaxonomy;
  updateEbirdTaxonomy: (newEbirdTaxonomy: EbirdTaxonomy) => void;
}

export const createEbirdTaxonomySlice: StateCreator<
  CombinedState,
  [],
  [],
  EbirdTaxonomySlice
> = (set) => ({
  ebirdTaxonomy: new EbirdTaxonomy(),
  updateEbirdTaxonomy: (newEbirdTaxonomy) =>
    set(() => ({
      ebirdTaxonomy: newEbirdTaxonomy,
    })),
});
