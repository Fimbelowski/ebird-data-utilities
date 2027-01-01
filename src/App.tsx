import { BarchartError } from './components/BarchartError';
import { useFetchEbirdTaxonomy } from './hooks/useFetchEbirdTaxonomy';
import { YearlyRoadmapForm } from './components/YearlyRoadmap/YearlyRoadmapForm';
import { YearlyRoadmap } from './components/YearlyRoadmap/YearlyRoadmap';

function App() {
  useFetchEbirdTaxonomy();

  return (
    <>
      <YearlyRoadmapForm />
      <BarchartError />
      <YearlyRoadmap />
    </>
  );
}

export default App;
