import type { YearlyRoadmap } from '../../YearlyRoadmap/types';
import useYearlyRoadmap from './useYearlyRoadmap';
import YearlyRoadmapTable from './YearlyRoadmapTable';

export default function YearlyRoadmap() {
  const { excludedSpecies, toXlsx, yearlyRoadmap } = useYearlyRoadmap();

  if (yearlyRoadmap === null) {
    return null;
  }

  return (
    <>
      <div>
        Total species: {yearlyRoadmap.acceptableSpeciesCommonNames.size} (
        {excludedSpecies.size} species excluded)
      </div>
      <button onClick={toXlsx}>Export to .xlsx</button>
      <YearlyRoadmapTable />
    </>
  );
}
