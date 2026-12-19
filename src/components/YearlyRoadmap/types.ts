export type MonthlyBreakdown = [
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

type MonthlyBucket = MonthlySpeciesData[];

export interface MonthlySpeciesData {
  frequencies: number[];
  monthIndex: number;
  species: string;
}

export interface YearlyRoadmap {
  acceptableSpeciesCommonNames: Set<string>;
  monthlyBreakdown: MonthlyBreakdown;
  speciesCommonNameToMonthIndexToMonthRank: Map<string, Map<number, number>>;
}
