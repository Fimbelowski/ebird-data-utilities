import { type StateCreator } from 'zustand';

import type { CombinedState } from './useBoundStore';
import parseRawEbirdTaxonomy from '../EbirdTaxonomy/parseRawEbirdTaxonomy';
import rawEbirdTaxonomy from '../EbirdTaxonomy/rawEbirdTaxonomy.txt';

export interface EbirdTaxonomySlice {
  ebirdTaxonomy: ReturnType<typeof parseRawEbirdTaxonomy>;
  updateEbirdTaxonomy: (newRawEbirdTaxonomy: string) => void;
}

export const createEbirdTaxonomySlice: StateCreator<
  CombinedState,
  [],
  [],
  EbirdTaxonomySlice
> = (set) => ({
  ebirdTaxonomy: parseRawEbirdTaxonomy(rawEbirdTaxonomy),
  updateEbirdTaxonomy: (newRawEbirdTaxonomy) =>
    set(() => ({
      ebirdTaxonomy: parseRawEbirdTaxonomy(newRawEbirdTaxonomy),
    })),
});
