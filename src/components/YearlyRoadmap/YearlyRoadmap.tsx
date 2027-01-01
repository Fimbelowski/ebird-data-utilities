import type { Feature } from 'write-excel-file/browser';
import writeXlsxFile from 'write-excel-file/browser';

import { buildSheetData } from '../../yearlyRoadmap/spreadsheet/buildSheetData';
import { buildSheetLinkFeature } from '../../yearlyRoadmap/spreadsheet/buildSheetLinkFeature';
import { buildSpeciesCommonNameToCellAddresses } from '../../yearlyRoadmap/spreadsheet/buildSpeciesCommonNameToCellAddresses';
import { Button } from '../Button/Button';
import { useBoundStore } from '../../YearlyRoadmapNew/store/useBoundStore';
import type { YearlyRoadmap } from './types';
import { YearlyRoadmapTable } from './YearlyRoadmapTable';

export function YearlyRoadmap() {
  const ebirdTaxonomy = useBoundStore((state) => state.ebirdTaxonomy);
  const excludedSpecies = useBoundStore((state) => state.excludedSpecies);
  const includeLocationCodeInLinks = useBoundStore(
    (state) => state.includeLocationCodeInLinks,
  );
  const locationCode = useBoundStore((state) => state.locationCode);
  const makeSpeciesNamesLinks = useBoundStore(
    (state) => state.makeSpeciesNamesLinks,
  );
  const showRankIndicators = useBoundStore((state) => state.showRankIndicators);
  const topNMonths = useBoundStore((state) => state.topNMonths);
  const yearlyRoadmap = useBoundStore((state) => state.yearlyRoadmap);

  function onExportToXlsx() {
    if (yearlyRoadmap === null) {
      return;
    }

    const sheetData = buildSheetData(
      yearlyRoadmap,
      topNMonths,
      showRankIndicators,
      makeSpeciesNamesLinks,
    );

    const speciesCommonNamesToCellAddresses =
      buildSpeciesCommonNameToCellAddresses(yearlyRoadmap.monthlyBreakdown);

    const features: Feature<any>[] = [];

    if (makeSpeciesNamesLinks) {
      const sheetLinkFeature = buildSheetLinkFeature(
        ebirdTaxonomy,
        speciesCommonNamesToCellAddresses,
        locationCode,
        includeLocationCodeInLinks,
        yearlyRoadmap.acceptableSpeciesCommonNames,
      );

      features.push(sheetLinkFeature);
    }

    writeXlsxFile(sheetData, undefined, {
      features,
    }).toFile('Yearly Roadmap.xlsx');
  }

  if (yearlyRoadmap === null) {
    return null;
  }

  return (
    <div className="bg-white border mt-4 rounded-lg p-4 shadow-lg">
      <div>
        Total species: {yearlyRoadmap.acceptableSpeciesCommonNames.size} (
        {excludedSpecies.size} species excluded)
      </div>
      <Button onClick={onExportToXlsx}>Export to .xlsx</Button>
      <YearlyRoadmapTable />
    </div>
  );
}
