import { create } from 'zustand';

import { type BarchartSlice, createBarchartSlice } from './createBarchartSlice';
import {
  createEbirdTaxonomySlice,
  type EbirdTaxonomySlice,
} from './createEbirdTaxonomySlice';
import {
  createYearlyRoadmapSlice,
  type YearlyRoadmapSlice,
} from './createYearlyRoadmapSlice';

export type CombinedState = BarchartSlice &
  EbirdTaxonomySlice &
  YearlyRoadmapSlice;

export const useBoundStore = create<CombinedState>()((...a) => ({
  ...createBarchartSlice(...a),
  ...createEbirdTaxonomySlice(...a),
  ...createYearlyRoadmapSlice(...a),
}));
