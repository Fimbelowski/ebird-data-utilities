import { type StateCreator } from 'zustand';

import type { CombinedState } from './useBoundStore';
import EbirdTaxonomy from '../EbirdTaxonomy/EbirdTaxonomy';

export interface EbirdTaxonomySlice {
  ebirdTaxonomy: EbirdTaxonomy;
}

export const createEbirdTaxonomySlice: StateCreator<
  CombinedState,
  [],
  [],
  EbirdTaxonomySlice
> = () => ({
  ebirdTaxonomy: new EbirdTaxonomy(),
});
