import useBoundStore from './store/useBoundStore';
import YearlyRoadmapForm from './components/YearlyRoadmap/YearlyRoadmapForm';
import YearlyRoadmapTable from './components/YearlyRoadmap/YearlyRoadmapTable';

function App() {
  const excludedSpecies = useBoundStore((state) => state.excludedSpecies);
  const resetExcludedSpecies = useBoundStore(
    (state) => state.resetExcludedSpecies,
  );
  const yearlyRoadmap = useBoundStore((state) => state.yearlyRoadmap);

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
