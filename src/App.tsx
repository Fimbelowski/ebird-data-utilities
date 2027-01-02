import { BarchartError } from './YearlyRoadmapNew/components/BarchartError';
import { useFetchEbirdTaxonomy } from './YearlyRoadmapNew/hooks/useFetchEbirdTaxonomy';
import { YearlyRoadmapForm } from './YearlyRoadmapNew/components/YearlyRoadmap/YearlyRoadmapForm';
import { YearlyRoadmap } from './YearlyRoadmapNew/components/YearlyRoadmap/YearlyRoadmap';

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
