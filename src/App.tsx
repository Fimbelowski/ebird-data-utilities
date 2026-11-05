import useBoundStore from './store/useBoundStore';
import YearlyRoadmapForm from './components/YearlyRoadmap/YearlyRoadmapForm';
import YearlyRoadmapTable from './components/YearlyRoadmap/YearlyRoadmapTable';

function App() {
  const excludedSpecies = useBoundStore((state) => state.excludedSpecies);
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
          <YearlyRoadmapTable yearlyRoadmap={yearlyRoadmap} />
        </>
      )}
    </>
  );
}

export default App;
