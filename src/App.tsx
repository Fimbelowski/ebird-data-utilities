import BarchartError from './components/BarchartError';
import Layout from './components/Layout';
import useFetchEbirdTaxonomy from './hooks/useFetchEbirdTaxonomy';
import YearlyRoadmapForm from './components/YearlyRoadmap/YearlyRoadmapForm';
import YearlyRoadmap from './components/YearlyRoadmap/YearlyRoadmap';

function App() {
  useFetchEbirdTaxonomy();

  return (
    <Layout>
      <YearlyRoadmapForm />
      <BarchartError />
      <YearlyRoadmap />
    </Layout>
  );
}

export default App;
