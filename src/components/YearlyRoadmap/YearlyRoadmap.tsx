import useBoundStore from '../../store/useBoundStore';
import YearlyRoadmapTable from './YearlyRoadmapTable';

export default function YearlyRoadmap() {
  const excludedSpecies = useBoundStore((state) => state.excludedSpecies);
  const yearlyRoadmap = useBoundStore((state) => state.yearlyRoadmap);

  if (yearlyRoadmap === null) {
    return null;
  }

  return (
    <>
      <div>
        Total species: {yearlyRoadmap.numTotalSpecies} ({excludedSpecies.size}{' '}
        species excluded)
      </div>
      <YearlyRoadmapTable yearlyRoadmap={yearlyRoadmap} />
    </>
  );
}
