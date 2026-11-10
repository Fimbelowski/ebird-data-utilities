import writeXlsxFile from 'write-excel-file/browser';

import convertYearlyRoadmapToSheetData from './convertYearlyRoadmapToSheetData';
import useBoundStore from '../../store/useBoundStore';
import YearlyRoadmapTable from './YearlyRoadmapTable';

export default function YearlyRoadmap() {
  const excludedSpecies = useBoundStore((state) => state.excludedSpecies);
  const yearlyRoadmap = useBoundStore((state) => state.yearlyRoadmap);

  function onExportToXlsx() {
    writeXlsxFile(convertYearlyRoadmapToSheetData(yearlyRoadmap!)).toFile(
      'Yearly Roadmap.xlsx',
    );
  }

  if (yearlyRoadmap === null) {
    return null;
  }

  return (
    <>
      <div>
        Total species: {yearlyRoadmap.numTotalSpecies} ({excludedSpecies.size}{' '}
        species excluded)
      </div>
      <button onClick={onExportToXlsx}>Export to .xlsx</button>
      <YearlyRoadmapTable yearlyRoadmap={yearlyRoadmap} />
    </>
  );
}
