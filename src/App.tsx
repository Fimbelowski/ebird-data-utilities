import { type ChangeEvent, useEffect, useState } from 'react';

import buildYearlyRoadmap from './buildYearlyRoadmap/buildYearlyRoadmap';
import FileInput from './components/FileInput';
import NumberInput from './components/NumberInput';
import parseBarchart from './parseBarchart/parseBarchart';
import { useStore } from './useStore';
import type { YearlyRoadmap } from './buildYearlyRoadmap/types';
import YearlyRoadmapTable from './components/YearlyRoadmapTable/YearlyRoadmapTable';

function App() {
  const barchart = useStore((state) => state.barchart);
  const ebirdTaxonomy = useStore((state) => state.ebirdTaxonomy);
  const updateBarchart = useStore((state) => state.updateBarchart);

  const [frequencyThreshold, setFrequencyThreshold] = useState(5);
  const [yearlyRoadmap, setYearlyRoadmap] = useState<YearlyRoadmap>();

  useEffect(() => {
    if (barchart !== null) {
      setYearlyRoadmap(
        buildYearlyRoadmap(barchart, ebirdTaxonomy, {
          minimumFrequencyThreshold: frequencyThreshold / 100,
          minimumWeeksPerMonthAtThreshold: 2,
          topNMonths: 2,
        }),
      );
    }
  }, [barchart, frequencyThreshold]);

  function onBarchartSelected(event: ChangeEvent<HTMLInputElement>) {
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
  }

  function onFrequencyThresholdChange(event: ChangeEvent<HTMLInputElement>) {
    const valueAsNumber = parseFloat(event.target.value);
    setFrequencyThreshold(valueAsNumber);
  }

  return (
    <>
      <FileInput
        accept=".txt"
        id="barchart-input"
        label="Select a barchart:"
        onChange={onBarchartSelected}
      />
      <NumberInput
        id="frequency_threshold"
        label="Frequency Threshold"
        max={100}
        min={0}
        onChange={onFrequencyThresholdChange}
        step={0.1}
        value={frequencyThreshold.toString()}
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
