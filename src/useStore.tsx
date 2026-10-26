import { create } from 'zustand';

import type Barchart from './parseBarchart/types';
import type { EbirdTaxonomy } from './ebirdTaxonomy/types';
import parseRawEbirdTaxonomy from './ebirdTaxonomy/parseRawEbirdTaxonomy';
import rawEbirdTaxonomy from './ebirdTaxonomy/rawEbirdTaxonomy.txt?raw';

interface StoreState {
  barchart: Barchart | null;
  deleteBarchart: () => void;
  ebirdTaxonomy: EbirdTaxonomy;
  updateBarchart: (newBarchart: Barchart) => void;
}

export const useStore = create<StoreState>((set) => ({
  barchart: null,
  deleteBarchart: () => set(() => ({ barchart: null })),
  ebirdTaxonomy: parseRawEbirdTaxonomy(rawEbirdTaxonomy),
  updateBarchart: (newBarchart) => set(() => ({ barchart: newBarchart })),
}));
