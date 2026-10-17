import { useState } from 'react';

import buildYearlyRoadmap from './buildYearlyRoadmap/buildYearlyRoadmap';
import parseBarchart from './parseBarchart/parseBarchart';
import { useStore } from './useStore';
import type { YearlyRoadmap } from './buildYearlyRoadmap/types';
import YearlyRoadmapTable from './components/YearlyRoadmapTable/YearlyRoadmapTable';

function App() {
  const ebirdTaxonomy = useStore((state) => state.ebirdTaxonomy);

  const [yearlyRoadmap, setYearlyRoadmap] = useState<YearlyRoadmap>();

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
              const parsedBarchart = parseBarchart(result);
              setYearlyRoadmap(
                buildYearlyRoadmap(parsedBarchart, ebirdTaxonomy, {
                  minimumFrequencyThreshold: 0.05,
                  minimumWeeksPerMonthAtThreshold: 3,
                  topNMonths: 2,
                }),
              );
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
