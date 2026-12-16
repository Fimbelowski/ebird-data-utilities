import type { YearlyRoadmap } from '../../YearlyRoadmap/types';
import useYearlyRoadmap from './useYearlyRoadmap';
import YearlyRoadmapTable from './YearlyRoadmapTable';

export default function YearlyRoadmap() {
  const { excludedSpecies, showRankIndicators, yearlyRoadmap } =
    useYearlyRoadmap();

  function onExportToXlsx() {
    yearlyRoadmap?.toXlsx(showRankIndicators);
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
