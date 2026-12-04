import writeXlsxFile from 'write-excel-file/browser';

import insertSpeciesPageLinks from './insertSpeciesPageLinks';
import useBoundStore from '../../store/useBoundStore';
import YearlyRoadmapTable from './YearlyRoadmapTable';

export default function YearlyRoadmap() {
  const excludedSpecies = useBoundStore((state) => state.excludedSpecies);
  const showRankIndicators = useBoundStore((state) => state.showRankIndicators);
  const yearlyRoadmap = useBoundStore((state) => state.yearlyRoadmap);

  function onExportToXlsx() {
    writeXlsxFile(yearlyRoadmap!.toSheetData(showRankIndicators), undefined, {
      features: [insertSpeciesPageLinks],
    }).toFile('Yearly Roadmap.xlsx');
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
      <YearlyRoadmapTable />
    </>
  );
}
