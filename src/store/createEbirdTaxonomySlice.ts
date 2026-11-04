import { type StateCreator } from 'zustand';

import type { CombinedState } from './useBoundStore';
import type { EbirdTaxonomy } from '../ebirdTaxonomy/types';
import parseRawEbirdTaxonomy from '../ebirdTaxonomy/parseRawEbirdTaxonomy';
import rawEbirdTaxonomy from '../ebirdTaxonomy/rawEbirdTaxonomy.txt?raw';

export interface EbirdTaxonomySlice {
  ebirdTaxonomy: EbirdTaxonomy;
}

export const createEbirdTaxonomySlice: StateCreator<
  CombinedState,
  [],
  [],
  EbirdTaxonomySlice
> = () => ({
  ebirdTaxonomy: parseRawEbirdTaxonomy(rawEbirdTaxonomy),
});
