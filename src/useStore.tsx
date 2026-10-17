import { create } from 'zustand';

import type { EbirdTaxonomy } from './ebirdTaxonomy/types';
import parseRawEbirdTaxonomy from './ebirdTaxonomy/parseRawEbirdTaxonomy';
import rawEbirdTaxonomy from './ebirdTaxonomy/rawEbirdTaxonomy.txt?raw';

interface StoreState {
  ebirdTaxonomy: EbirdTaxonomy;
}

export const useStore = create<StoreState>(() => ({
  ebirdTaxonomy: parseRawEbirdTaxonomy(rawEbirdTaxonomy),
}));
