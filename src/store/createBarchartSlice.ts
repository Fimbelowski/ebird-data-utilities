import { type StateCreator } from 'zustand';

import type Barchart from '../parseBarchart/types';
import type { CombinedState } from './useBoundStore';

export interface BarchartSlice {
  barchart: Barchart | null;
  deleteBarchart: () => void;
  errorMessage: string | null;
  isError: boolean;
  locationCode: string;
  updateBarchart: (newBarchart: Barchart) => void;
  updateErrorMessage: (newErrorMessage: string | null) => void;
  updateIsError: (newIsError: boolean) => void;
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
  errorMessage: null,
  isError: false,
  locationCode: '',
  updateBarchart: (newBarchart) => set(() => ({ barchart: newBarchart })),
  updateErrorMessage: (newErrorMessage) =>
    set(() => ({ errorMessage: newErrorMessage })),
  updateIsError: (newIsError) => set(() => ({ isError: newIsError })),
  updateLocationCode: (newLocationCode) =>
    set(() => ({ locationCode: newLocationCode })),
});
