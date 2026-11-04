import { type StateCreator } from 'zustand';

import type { CombinedState } from './useBoundStore';
import type { YearlyRoadmap } from '../buildYearlyRoadmap/types';

export interface YearlyRoadmapSlice {
  addExcludedSpecies: (speciesToExclude: string) => void;
  excludedSpecies: Set<string>;
  minimumFrequencyThreshold: number;
  minimumWeeksAtOrAboveThreshold: number;
  removeExcludedSpecies: (speciesToInclude: string) => void;
  resetExcludedSpecies: () => void;
  topNMonths: number;
  updateMinimumFrequencyThreshold: (
    newMinimumFrequencyThreshold: number,
  ) => void;
  updateMinimumWeeksAtOrAboveThreshold: (
    newMinimumWeeksAtOrAboveThresold: number,
  ) => void;
  updateTopNMonths: (newTopNMonths: number) => void;
  updateYearlyRoadmap: (newYearlyRoadmap: YearlyRoadmap | null) => void;
  yearlyRoadmap: YearlyRoadmap | null;
}

export const createYearlyRoadmapSlice: StateCreator<
  CombinedState,
  [],
  [],
  YearlyRoadmapSlice
> = (set) => ({
  addExcludedSpecies: (speciesToExclude) =>
    set((state) => {
      const newExcludedSpecies = new Set(state.excludedSpecies);
      newExcludedSpecies.add(speciesToExclude);

      return { excludedSpecies: newExcludedSpecies };
    }),
  excludedSpecies: new Set(),
  minimumFrequencyThreshold: 5,
  minimumWeeksAtOrAboveThreshold: 3,
  removeExcludedSpecies: (speciesToInclude) =>
    set((state) => {
      const newExcludedSpecies = new Set(state.excludedSpecies);
      newExcludedSpecies.delete(speciesToInclude);

      return { excludedSpecies: newExcludedSpecies };
    }),
  resetExcludedSpecies: () =>
    set(() => ({ excludedSpecies: new Set<string>() })),
  topNMonths: 2,
  updateMinimumFrequencyThreshold: (newMinimumFrequencyThreshold) =>
    set(() => ({ minimumFrequencyThreshold: newMinimumFrequencyThreshold })),
  updateMinimumWeeksAtOrAboveThreshold: (newMinimumWeeksAtOrAboveThreshold) =>
    set(() => ({
      minimumWeeksAtOrAboveThreshold: newMinimumWeeksAtOrAboveThreshold,
    })),
  updateTopNMonths: (newTopNMonths) =>
    set(() => ({ topNMonths: newTopNMonths })),
  updateYearlyRoadmap: (newYearlyRoadmap) =>
    set(() => ({ yearlyRoadmap: newYearlyRoadmap })),
  yearlyRoadmap: null,
});
