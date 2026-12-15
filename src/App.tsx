import BarchartError from './components/BarchartError';
import useEbirdTaxonomy from './EbirdTaxonomy/useEbirdTaxonomy';
import YearlyRoadmapForm from './components/YearlyRoadmap/YearlyRoadmapForm';
import YearlyRoadmap from './components/YearlyRoadmap/YearlyRoadmap';

function App() {
  useEbirdTaxonomy();

  return (
    <>
      <YearlyRoadmapForm />
      <BarchartError />
      <YearlyRoadmap />
    </>
  );
}

export default App;
