import { type StateCreator } from 'zustand';

import type { CombinedState } from './useBoundStore';
import type { EbirdTaxonomy } from '../EbirdTaxonomy/types';
import parseRawEbirdTaxonomy from '../EbirdTaxonomy/parseRawEbirdTaxonomy';
import rawEbirdTaxonomy from '../ebirdTaxonomy/rawEbirdTaxonomy.txt?raw';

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
  ebirdTaxonomy: parseRawEbirdTaxonomy(rawEbirdTaxonomy),
  updateEbirdTaxonomy: (newEbirdTaxonomy) =>
    set(() => ({
      ebirdTaxonomy: newEbirdTaxonomy,
    })),
});
