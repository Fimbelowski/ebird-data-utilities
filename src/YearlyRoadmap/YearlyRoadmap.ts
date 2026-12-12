import {
  appendMarkupInsideElement,
  findElement,
  getOrderOfSiblings,
  insertElementMarkupAccordingToOrderOfSiblings,
} from 'write-excel-file/utility';
import type { Feature, Row, SheetData } from 'write-excel-file/browser';
import writeXlsxFile from 'write-excel-file/browser';

import type Barchart from '../parseBarchart/types';
import type EbirdTaxonomy from '../EbirdTaxonomy/EbirdTaxonomy';
import frequenciesComparator from './frequenciesComparator';
import getOrdinalNumber from '../getOrdinalNumber/getOrdinalNumber';
import isBoundedNumberOrThrow from '../inputValidators/isBoundedNumberOrThrow/isBoundedNumberOrThrow';
import isNotNanOrThrow from '../inputValidators/isNotNanOrThrow/isNotNanOrThrow';
import isSafeIntegerOrThrow from '../inputValidators/isSafeIntegerOrThrow/isSafeIntegerOrThrow';
import isValidBarchartOrThrow from '../inputValidators/isValidBarchartOrThrow/isValidBarchartOrThrow';
import { NUM_MONTHS_PER_YEAR, NUM_WEEKS_PER_MONTH } from '../constants';
import pluralize from '../pluralize';

export interface MonthlySpeciesData {
  frequencies: number[];
  monthIndex: number;
  species: string;
}

type MonthlyBucket = MonthlySpeciesData[];

export interface Options {
  excludedSpecies: Set<string>;
  minimumFrequencyThreshold: number;
  minimumWeeksPerMonthAtOrAboveThreshold: number;
  topNMonths: number;
}

const LEGEND_TEXT_COLUMN_SPAN = 7;

const NUM_ROWS_BEFORE_SPECIES_DATA = 6;

const PLACEHOLDER_MONTHLY_SPECIES_DATA: MonthlySpeciesData = {
  frequencies: [],
  monthIndex: 0,
  species: '',
};

// TODO: Add tests
export default class YearlyRoadmap {
  private acceptableSpecies: Set<string> = new Set();
  public monthlyBreakdown: [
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
  ] = [[], [], [], [], [], [], [], [], [], [], [], []];
  private speciesCommonNameToMonthIndexToMonthRank: Map<
    string,
    Map<number, number>
  > = new Map();
  private ebirdTaxonomy: EbirdTaxonomy;
  private topNMonths: number;

  constructor(
    barchart: Barchart,
    ebirdTaxonomy: EbirdTaxonomy,
    {
      excludedSpecies,
      minimumFrequencyThreshold,
      minimumWeeksPerMonthAtOrAboveThreshold,
      topNMonths,
    }: Options,
  ) {
    isValidBarchartOrThrow(barchart);

    isNotNanOrThrow(minimumFrequencyThreshold);
    isBoundedNumberOrThrow(minimumFrequencyThreshold, 0, 1);

    isNotNanOrThrow(minimumWeeksPerMonthAtOrAboveThreshold);
    isSafeIntegerOrThrow(minimumWeeksPerMonthAtOrAboveThreshold);
    isBoundedNumberOrThrow(minimumWeeksPerMonthAtOrAboveThreshold, 1, 4);

    isNotNanOrThrow(topNMonths);
    isSafeIntegerOrThrow(topNMonths);
    isBoundedNumberOrThrow(topNMonths, 1, 12);

    this.ebirdTaxonomy = ebirdTaxonomy;
    this.topNMonths = topNMonths;

    barchart.taxonToFrequencies.forEach((frequencies, taxon) => {
      const ebirdTaxon = this.ebirdTaxonomy.getTaxon(taxon);

      if (ebirdTaxon === undefined) {
        throw new Error(`Unrecognized taxon ${taxon}.`);
      }

      // Only species taxa are valid for a roadmap
      if (ebirdTaxon.category !== 'species') {
        return;
      }

      // Ignore excluded species
      if (excludedSpecies.has(ebirdTaxon.commonName)) {
        return;
      }

      const monthsMeetingCriteria: MonthlySpeciesData[] = [];

      // For every month in the year, determine if that month meets the criteria for an acceptable target.
      // If so, add that month to monthsMeetingCriteria, which is sorted based on cumulativeFrequency.
      for (let i = 0; i < NUM_MONTHS_PER_YEAR; i++) {
        const left = i * NUM_WEEKS_PER_MONTH;
        const right = left + NUM_WEEKS_PER_MONTH;

        const currentMonthFrequencies = frequencies.slice(left, right);

        let numWeeksAtOrAboveThreshold = 0;

        currentMonthFrequencies.forEach((frequency) => {
          if (frequency >= minimumFrequencyThreshold) {
            numWeeksAtOrAboveThreshold++;
          }
        });

        if (
          numWeeksAtOrAboveThreshold >= minimumWeeksPerMonthAtOrAboveThreshold
        ) {
          this.acceptableSpecies.add(taxon);

          const currentMonthData: MonthlySpeciesData = {
            frequencies: currentMonthFrequencies,
            monthIndex: i,
            species: taxon,
          };

          monthsMeetingCriteria.push(currentMonthData);
        }
      }

      monthsMeetingCriteria.sort((a, b) =>
        frequenciesComparator(a.frequencies, b.frequencies),
      );

      // If there are any months that meet the criteria, add the species and frequencies to the appropriate monthly bucket.
      if (monthsMeetingCriteria.length > 0) {
        monthsMeetingCriteria
          .slice(0, topNMonths)
          .forEach(({ frequencies, monthIndex }, monthMeetingCriteriaIndex) => {
            this.monthlyBreakdown[monthIndex].push({
              frequencies,
              monthIndex,
              species: taxon,
            });

            const monthRank = monthMeetingCriteriaIndex + 1;

            const { speciesCommonNameToMonthIndexToMonthRank } = this;

            const monthIndexToMonthRank =
              speciesCommonNameToMonthIndexToMonthRank.has(taxon)
                ? speciesCommonNameToMonthIndexToMonthRank.get(taxon)!
                : new Map([[monthIndex, monthRank]]);

            monthIndexToMonthRank.set(monthIndex, monthRank);
            speciesCommonNameToMonthIndexToMonthRank.set(
              taxon,
              monthIndexToMonthRank,
            );
          });
      }
    });

    this.monthlyBreakdown.forEach((month) => {
      month.sort((a, b) => frequenciesComparator(a.frequencies, b.frequencies));
    });
  }

  private buildSheetData(showRankIndicators: boolean): SheetData {
    const sheetData: SheetData = [];

    const numTotalSpeciesRow: Row = [
      { fontWeight: 'bold', value: 'Total Number of Species' },
      this.numTotalSpecies,
    ];

    sheetData.push(numTotalSpeciesRow);

    // Add an empty row
    sheetData.push([]);

    // Add two rows for legend content
    sheetData.push([
      {
        columnSpan: LEGEND_TEXT_COLUMN_SPAN,
        value: YearlyRoadmap.legendMonthRankDescription,
      },
    ]);
    sheetData.push([
      {
        columnSpan: LEGEND_TEXT_COLUMN_SPAN,
        value: this.legendFewerThanTopNMonthsDescription,
      },
    ]);

    const monthTitlesRow: Row = [];

    for (let i = 0; i < NUM_MONTHS_PER_YEAR; i++) {
      monthTitlesRow.push(
        {
          align: 'center',
          columnSpan: NUM_WEEKS_PER_MONTH + 1,
          fontWeight: 'bold',
          value: YearlyRoadmap.getLocaleMonthNameLong(i),
        },
        null,
        null,
        null,
        null,
      );
    }

    sheetData.push(monthTitlesRow);

    const weekTitlesRow: Row = [];

    for (let i = 0; i < NUM_MONTHS_PER_YEAR * (NUM_WEEKS_PER_MONTH + 1); i++) {
      weekTitlesRow.push({
        align: 'center',
        fontWeight: 'bold',
        value: YearlyRoadmap.getWeekTitle(i, 1),
      });
    }

    sheetData.push(weekTitlesRow);

    for (let i = 0; i < this.numTotalRows; i++) {
      const speciesRow: Row = [];

      for (let j = 0; j < NUM_MONTHS_PER_YEAR; j++) {
        const { frequencies, species } =
          this.monthlyBreakdown[j][i] ?? PLACEHOLDER_MONTHLY_SPECIES_DATA;

        let cellValue = species;

        if (species !== '' && showRankIndicators && this.topNMonths > 1) {
          cellValue = `${cellValue} (${getOrdinalNumber(this.getSpeciesMonthRank(species, j))})`;

          const numAcceptableMonths =
            this.getSpeciesNumAcceptableMonths(species);

          if (numAcceptableMonths < this.topNMonths) {
            cellValue = `${cellValue} (!)`;
          }
        }

        speciesRow.push({
          value: cellValue,
        });

        for (let k = 0; k < NUM_WEEKS_PER_MONTH; k++) {
          const frequency = frequencies[k];

          speciesRow.push({
            format: frequency === undefined ? undefined : '0.0%',
            value: frequencies[k],
          });
        }
      }

      sheetData.push(speciesRow);
    }

    return sheetData;
  }

  private buildSpeciesLinkRelationshipXml(
    speciesNumber: number,
    speciesCommonName: string,
    locationCode: string,
    includeLocationCode: boolean,
  ) {
    const speciesPageLink = this.ebirdTaxonomy.getSpeciesPageLink(
      speciesCommonName,
      locationCode,
      includeLocationCode,
    );

    return `<Relationship Id="rId-speciesLinks-${speciesNumber}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${speciesPageLink}" TargetMode="External"/>`;
  }

  private buildSpeciesLinkFeature(
    locationCode: string,
    includeLocationCode: boolean,
  ): Feature<any> {
    return {
      files: {
        transform: {
          'xl/worksheets/sheet{id}.xml': {
            transform: (xml) => {
              let hyperlinksContent = '';

              const orderOfElements = getOrderOfSiblings(
                'xl/worksheets/sheet{id}.xml',
                'worksheet',
              );

              if (orderOfElements === undefined) {
                throw new Error('Order of elements could not be established.');
              }

              const appendedXml = insertElementMarkupAccordingToOrderOfSiblings(
                xml,
                '<hyperlinks></hyperlinks>',
                orderOfElements,
                'worksheet',
              );

              return appendedXml;
            },
          },
          'xl/worksheets/_rels/sheet{id}.xml.rels': {
            transform: (xml) => {
              const relationshipsElement = findElement(xml, 'Relationships');

              if (relationshipsElement === undefined) {
                throw new Error('Could not find Relationships tag.');
              }

              const allSpeciesPageLinksRelationships = Array.from(
                this.acceptableSpecies,
              ).reduce(
                (allRelationships, currentSpecies, currentSpeciesIndex) => {
                  const relationshipXml = this.buildSpeciesLinkRelationshipXml(
                    currentSpeciesIndex + 1,
                    currentSpecies,
                    locationCode,
                    includeLocationCode,
                  );

                  return `${allRelationships}${relationshipXml}`;
                },
                '',
              );

              const xmlWithAllRelationships = appendMarkupInsideElement(
                xml,
                relationshipsElement,
                allSpeciesPageLinksRelationships,
              );

              return xmlWithAllRelationships;
            },
          },
        },
      },
    };
  }

  public get legendFewerThanTopNMonthsDescription() {
    return `(!) = Species has fewer than "Top N Months" (${this.topNMonths}) qualifying ${pluralize('month', 'months', this.topNMonths)}`;
  }

  public static get legendMonthRankDescription() {
    return '(1st), (2nd), (3rd), etc = The rank of that month for the given species';
  }

  public static getLocaleMonthNameLong(monthIndex: number) {
    return new Date(0, monthIndex).toLocaleString('default', { month: 'long' });
  }

  public static getWeekTitle(columnIndex: number, numSkippedColumns: number) {
    const numColumnsPerMonth = NUM_WEEKS_PER_MONTH + numSkippedColumns;

    const remainder = columnIndex % numColumnsPerMonth;

    if (remainder < numSkippedColumns) {
      return '';
    }

    const weekNumber = remainder - numSkippedColumns + 1;

    return `W${weekNumber}`;
  }

  public get numTotalRows() {
    return this.monthlyBreakdown.reduce(
      (currentNumTotalRows, currentMonthlyBreakdown) =>
        Math.max(currentNumTotalRows, currentMonthlyBreakdown.length),
      0,
    );
  }

  public get numTotalSpecies() {
    return this.acceptableSpecies.size;
  }

  public getSpeciesMonthRank(species: string, monthIndex: number) {
    const monthIndexToMonthRank =
      this.speciesCommonNameToMonthIndexToMonthRank.get(species);

    if (monthIndexToMonthRank === undefined) {
      throw new Error(
        `Species "${species}" not found when looking for month rank.`,
      );
    }

    const monthRank = monthIndexToMonthRank.get(monthIndex);

    if (monthRank === undefined) {
      throw new Error(
        `Month with index ${monthIndex} not found for species "${species}".`,
      );
    }

    return monthRank;
  }

  public getSpeciesNumAcceptableMonths(species: string) {
    const monthIndexToMonthRank =
      this.speciesCommonNameToMonthIndexToMonthRank.get(species);

    if (monthIndexToMonthRank === undefined) {
      throw new Error(
        `Species "${species}" not found when looking for month rank.`,
      );
    }

    return monthIndexToMonthRank.size;
  }

  public toXlsx(showRankIndicators: boolean) {
    const sheetData = this.buildSheetData(showRankIndicators);

    writeXlsxFile(sheetData, undefined, {
      features: [this.buildSpeciesLinkFeature('', false)],
    }).toFile('Yearly Roadmap.xlsx');
  }
}
