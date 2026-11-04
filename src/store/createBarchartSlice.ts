import { type StateCreator } from 'zustand';

import type Barchart from '../parseBarchart/types';
import type { CombinedState } from './useBoundStore';

export interface BarchartSlice {
  barchart: Barchart | null;
  deleteBarchart: () => void;
  updateBarchart: (newBarchart: Barchart) => void;
}

export const createBarchartSlice: StateCreator<
  CombinedState,
  [],
  [],
  BarchartSlice
> = (set) => ({
  barchart: null,
  deleteBarchart: () => set(() => ({ barchart: null })),
  updateBarchart: (newBarchart) => set(() => ({ barchart: newBarchart })),
});
