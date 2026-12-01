import useFetchEbirdTaxonomy from './ebirdTaxonomy/useFetchEbirdTaxonomy';
import YearlyRoadmapForm from './components/YearlyRoadmap/YearlyRoadmapForm';
import YearlyRoadmap from './components/YearlyRoadmap/YearlyRoadmap';

function App() {
  useFetchEbirdTaxonomy();

  return (
    <>
      <YearlyRoadmapForm />
      <YearlyRoadmap />
    </>
  );
}

export default App;
