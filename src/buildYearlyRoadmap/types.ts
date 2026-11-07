export interface MonthlySpeciesData {
  species: string;
  frequencies: number[];
}

type MonthlyBucket = MonthlySpeciesData[];

export interface YearlyRoadmap {
  numTotalSpecies: number;
  // One bucket for each month
  monthlyBreakdown: [
    MonthlyBucket,
    MonthlyBucket,
    MonthlyBucket,
    MonthlyBucket,
    MonthlyBucket,
    MonthlyBucket,
    MonthlyBucket,
    MonthlyBucket,
    MonthlyBucket,
    MonthlyBucket,
    MonthlyBucket,
    MonthlyBucket,
  ];
  speciesCommonNameToMonthIndexToMonthRank: Map<string, Map<number, number>>;
}
