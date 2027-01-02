import { BarchartError } from './YearlyRoadmap/components/BarchartError';
import { useFetchEbirdTaxonomy } from './YearlyRoadmap/hooks/useFetchEbirdTaxonomy';
import { YearlyRoadmapForm } from './YearlyRoadmap/components/YearlyRoadmap/YearlyRoadmapForm';
import { YearlyRoadmap } from './YearlyRoadmap/components/YearlyRoadmap/YearlyRoadmap';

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
