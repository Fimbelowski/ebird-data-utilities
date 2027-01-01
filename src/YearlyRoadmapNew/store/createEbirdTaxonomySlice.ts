import { type StateCreator } from 'zustand';

import type { CombinedState } from './useBoundStore';
import { EbirdTaxonomy } from '../../EbirdTaxonomy/EbirdTaxonomy';

export interface EbirdTaxonomySlice {
  ebirdTaxonomy: EbirdTaxonomy;
  hasFetchedTaxonomy: boolean;
  updateEbirdTaxonomy: (newEbirdTaxonomy: EbirdTaxonomy) => void;
  updateHasFetchedEbirdTaxonomy: (newHasFetchedTaxonomy: boolean) => void;
}

export const createEbirdTaxonomySlice: StateCreator<
  CombinedState,
  [],
  [],
  EbirdTaxonomySlice
> = (set) => ({
  ebirdTaxonomy: new EbirdTaxonomy(),
  hasFetchedTaxonomy: false,
  updateEbirdTaxonomy: (newEbirdTaxonomy) =>
    set(() => ({
      ebirdTaxonomy: newEbirdTaxonomy,
    })),
  updateHasFetchedEbirdTaxonomy: (newHasFetchedTaxonomy) =>
    set(() => ({ hasFetchedTaxonomy: newHasFetchedTaxonomy })),
});
