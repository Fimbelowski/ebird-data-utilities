import { create } from 'zustand';

import type Barchart from './parseBarchart/types';
import type { EbirdTaxonomy } from './ebirdTaxonomy/types';
import parseRawEbirdTaxonomy from './ebirdTaxonomy/parseRawEbirdTaxonomy';
import rawEbirdTaxonomy from './ebirdTaxonomy/rawEbirdTaxonomy.txt?raw';
import type { YearlyRoadmap } from './buildYearlyRoadmap/types';

interface StoreState {
  addExcludedSpecies: (speciesToExclude: string) => void;
  barchart: Barchart | null;
  deleteBarchart: () => void;
  ebirdTaxonomy: EbirdTaxonomy;
  excludedSpecies: Set<string>;
  minimumFrequencyThreshold: number;
  minimumWeeksAtOrAboveThreshold: number;
  rawBarchart: string | null;
  removeExcludedSpecies: (speciesToInclude: string) => void;
  resetExcludedSpecies: () => void;
  topNMonths: number;
  updateBarchart: (newBarchart: Barchart) => void;
  updateMinimumFrequencyThreshold: (
    newMinimumFrequencyThreshold: number,
  ) => void;
  updateMinimumWeeksAtOrAboveThreshold: (
    newMinimumWeeksAtOrAboveThresold: number,
  ) => void;
  updateRawBarchart: (newRawBarchart: string) => void;
  updateTopNMonths: (newTopNMonths: number) => void;
  updateYearlyRoadmap: (newYearlyRoadmap: YearlyRoadmap | null) => void;
  yearlyRoadmap: YearlyRoadmap | null;
}

export const useStore = create<StoreState>((set) => ({
  addExcludedSpecies: (speciesToExclude) =>
    set((state) => {
      const newExcludedSpecies = new Set(state.excludedSpecies);
      newExcludedSpecies.add(speciesToExclude);

      return { excludedSpecies: newExcludedSpecies };
    }),
  barchart: null,
  deleteBarchart: () => set(() => ({ barchart: null })),
  ebirdTaxonomy: parseRawEbirdTaxonomy(rawEbirdTaxonomy),
  excludedSpecies: new Set(),
  minimumFrequencyThreshold: 5,
  minimumWeeksAtOrAboveThreshold: 3,
  rawBarchart: null,
  removeExcludedSpecies: (speciesToInclude) =>
    set((state) => {
      const newExcludedSpecies = new Set(state.excludedSpecies);
      newExcludedSpecies.delete(speciesToInclude);

      return { excludedSpecies: newExcludedSpecies };
    }),
  resetExcludedSpecies: () =>
    set(() => ({ excludedSpecies: new Set<string>() })),
  topNMonths: 2,
  updateBarchart: (newBarchart) => set(() => ({ barchart: newBarchart })),
  updateMinimumFrequencyThreshold: (newMinimumFrequencyThreshold) =>
    set(() => ({ minimumFrequencyThreshold: newMinimumFrequencyThreshold })),
  updateMinimumWeeksAtOrAboveThreshold: (newMinimumWeeksAtOrAboveThreshold) =>
    set(() => ({
      minimumWeeksAtOrAboveThreshold: newMinimumWeeksAtOrAboveThreshold,
    })),
  updateRawBarchart: (newRawBarchart) =>
    set(() => ({ rawBarchart: newRawBarchart })),
  updateTopNMonths: (newTopNMonths) =>
    set(() => ({ topNMonths: newTopNMonths })),
  updateYearlyRoadmap: (newYearlyRoadmap) =>
    set(() => ({ yearlyRoadmap: newYearlyRoadmap })),
  yearlyRoadmap: null,
}));
