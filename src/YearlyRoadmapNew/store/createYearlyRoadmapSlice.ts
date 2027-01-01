import { type StateCreator } from 'zustand';

import type { CombinedState } from './useBoundStore';
import type { YearlyRoadmap } from '../../components/YearlyRoadmap/types';

export interface YearlyRoadmapSlice {
  addExcludedSpecies: (speciesToExclude: string) => void;
  excludedSpecies: Set<string>;
  includeLocationCodeInLinks: boolean;
  makeSpeciesNamesLinks: boolean;
  minimumFrequencyThreshold: number;
  minimumWeeksAtOrAboveThreshold: number;
  removeExcludedSpecies: (speciesToInclude: string) => void;
  resetExcludedSpecies: () => void;
  showRankIndicators: boolean;
  topNMonths: number;
  updateIncludeLocationCodeInLinks: (
    newIncludeLocationCodeInLinks: boolean,
  ) => void;
  updateMakeSpeciesNamesLinks: (newMakeSpeciesNamesLinks: boolean) => void;
  updateMinimumFrequencyThreshold: (
    newMinimumFrequencyThreshold: number,
  ) => void;
  updateMinimumWeeksAtOrAboveThreshold: (
    newMinimumWeeksAtOrAboveThresold: number,
  ) => void;
  updateShowRankIndicators: (newShowRankIndicators: boolean) => void;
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
  includeLocationCodeInLinks: true,
  makeSpeciesNamesLinks: true,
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
  showRankIndicators: true,
  topNMonths: 2,
  updateIncludeLocationCodeInLinks: (newIncludeLocationInLinks) =>
    set(() => ({ includeLocationCodeInLinks: newIncludeLocationInLinks })),
  updateMakeSpeciesNamesLinks: (newMakeSpeciesNamesLinks) =>
    set(() => ({ makeSpeciesNamesLinks: newMakeSpeciesNamesLinks })),
  updateMinimumFrequencyThreshold: (newMinimumFrequencyThreshold) =>
    set(() => ({ minimumFrequencyThreshold: newMinimumFrequencyThreshold })),
  updateMinimumWeeksAtOrAboveThreshold: (newMinimumWeeksAtOrAboveThreshold) =>
    set(() => ({
      minimumWeeksAtOrAboveThreshold: newMinimumWeeksAtOrAboveThreshold,
    })),
  updateShowRankIndicators: (newShowRankIndicators) =>
    set(() => ({ showRankIndicators: newShowRankIndicators })),
  updateTopNMonths: (newTopNMonths) =>
    set(() => ({ topNMonths: newTopNMonths })),
  updateYearlyRoadmap: (newYearlyRoadmap) =>
    set(() => ({ yearlyRoadmap: newYearlyRoadmap })),
  yearlyRoadmap: null,
});
