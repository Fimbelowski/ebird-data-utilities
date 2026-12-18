import writeXlsxFile from 'write-excel-file/browser';

import buildSheetData from './buildSheetData';
import useYearlyRoadmap from './useYearlyRoadmap';
import type { YearlyRoadmap } from './types';
import YearlyRoadmapTable from './YearlyRoadmapTable';

export default function YearlyRoadmap() {
  const { excludedSpecies, showRankIndicators, topNMonths, yearlyRoadmap } =
    useYearlyRoadmap();

  function onExportToXlsx() {
    if (yearlyRoadmap === null) {
      return;
    }

    const sheetData = buildSheetData(
      yearlyRoadmap,
      topNMonths,
      showRankIndicators,
    );

    writeXlsxFile(sheetData, undefined, {
      features: [],
    }).toFile('Yearly Roadmap.xlsx');
  }

  if (yearlyRoadmap === null) {
    return null;
  }

  return (
    <>
      <div>
        Total species: {yearlyRoadmap.acceptableSpeciesCommonNames.size} (
        {excludedSpecies.size} species excluded)
      </div>
      <button onClick={onExportToXlsx}>Export to .xlsx</button>
      <YearlyRoadmapTable />
    </>
  );
}
