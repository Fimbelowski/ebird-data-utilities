import { type StateCreator } from 'zustand';

import type Barchart from '../parseBarchart/types';
import type { CombinedState } from './useBoundStore';

export interface BarchartSlice {
  barchart: Barchart | null;
  deleteBarchart: () => void;
  locationCode: string;
  updateBarchart: (newBarchart: Barchart) => void;
  updateLocationCode: (newLocationCode: string) => void;
}

export const createBarchartSlice: StateCreator<
  CombinedState,
  [],
  [],
  BarchartSlice
> = (set) => ({
  barchart: null,
  deleteBarchart: () => set(() => ({ barchart: null })),
  locationCode: '',
  updateBarchart: (newBarchart) => set(() => ({ barchart: newBarchart })),
  updateLocationCode: (newLocationCode) =>
    set(() => ({ locationCode: newLocationCode })),
});
