import { useStore } from './useStore';
import YearlyRoadmapForm from './components/YearlyRoadmap/YearlyRoadmapForm';
import YearlyRoadmapTable from './components/YearlyRoadmap/YearlyRoadmapTable';

function App() {
  const excludedSpecies = useStore((state) => state.excludedSpecies);
  const resetExcludedSpecies = useStore((state) => state.resetExcludedSpecies);
  const yearlyRoadmap = useStore((state) => state.yearlyRoadmap);

  return (
    <>
      <YearlyRoadmapForm />
      {yearlyRoadmap !== null && (
        <>
          <div>
            Total species: {yearlyRoadmap.numTotalSpecies} (
            {excludedSpecies.size} species excluded)
          </div>
          <button onClick={resetExcludedSpecies}>Reset excluded species</button>
          <YearlyRoadmapTable yearlyRoadmap={yearlyRoadmap} />
        </>
      )}
    </>
  );
}

export default App;
