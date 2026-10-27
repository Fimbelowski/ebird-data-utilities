import { useStore } from './useStore';
import YearlyRoadmapForm from './components/YearlyRoadmap/YearlyRoadmapForm';
import YearlyRoadmapTable from './components/YearlyRoadmap/YearlyRoadmapTable';

function App() {
  const yearlyRoadmap = useStore((state) => state.yearlyRoadmap);

  return (
    <>
      <YearlyRoadmapForm />
      {yearlyRoadmap !== null && (
        <>
          <div>Total species: {yearlyRoadmap.numTotalSpecies}</div>
          <YearlyRoadmapTable yearlyRoadmap={yearlyRoadmap} />
        </>
      )}
    </>
  );
}

export default App;
