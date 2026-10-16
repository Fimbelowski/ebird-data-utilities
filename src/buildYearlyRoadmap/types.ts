interface MonthlySpeciesData {
  species: string;
  frequencies: number[];
}

type MonthlyBucket = MonthlySpeciesData[];

// One element for each month
export type YearlyRoadmap = [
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
