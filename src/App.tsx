import { BarchartError } from './components/BarchartError';
import { useFetchEbirdTaxonomy } from './YearlyRoadmapNew/hooks/useFetchEbirdTaxonomy';
import { YearlyRoadmapForm } from './components/YearlyRoadmap/YearlyRoadmapForm';
import { YearlyRoadmap } from './components/YearlyRoadmap/YearlyRoadmap';

export function App() {
  useFetchEbirdTaxonomy();

  return (
    <>
      <YearlyRoadmapForm />
      <BarchartError />
      <YearlyRoadmap />
    </>
  );
}
