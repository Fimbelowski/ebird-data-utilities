import { useEffect, useState } from 'react';

import buildYearlyRoadmap from './buildYearlyRoadmap/buildYearlyRoadmap';
import parseBarchart from './parseBarchart/parseBarchart';
import { useStore } from './useStore';
import type { YearlyRoadmap } from './buildYearlyRoadmap/types';
import YearlyRoadmapTable from './components/YearlyRoadmapTable/YearlyRoadmapTable';

function App() {
  const barchart = useStore((state) => state.barchart);
  const ebirdTaxonomy = useStore((state) => state.ebirdTaxonomy);
  const updateBarchart = useStore((state) => state.updateBarchart);

  const [yearlyRoadmap, setYearlyRoadmap] = useState<YearlyRoadmap>();

  useEffect(() => {
    if (barchart !== null) {
      setYearlyRoadmap(
        buildYearlyRoadmap(barchart, ebirdTaxonomy, {
          minimumFrequencyThreshold: 0.05,
          minimumWeeksPerMonthAtThreshold: 2,
          topNMonths: 2,
        }),
      );
    }
  }, [barchart]);

  return (
    <>
      <input
        accept=".txt"
        onChange={(event) => {
          const files = event.target.files;

          if (files === null) {
            return;
          }

          const reader = new FileReader();
          reader.onload = () => {
            const { result } = reader;

            if (typeof result === 'string') {
              updateBarchart(parseBarchart(result));
            }
          };

          reader.readAsText(files[0]);
        }}
        type="file"
      />
      {yearlyRoadmap !== undefined && (
        <>
          <div>Total species: {yearlyRoadmap.numTotalSpecies}</div>
          <YearlyRoadmapTable yearlyRoadmap={yearlyRoadmap} />
        </>
      )}
    </>
  );
}

export default App;
