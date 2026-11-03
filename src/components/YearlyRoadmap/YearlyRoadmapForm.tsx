import { type ChangeEvent, useEffect, type RefObject, useRef } from 'react';

import buildYearlyRoadmap from '../../buildYearlyRoadmap/buildYearlyRoadmap';
import FileInput from '../FileInput';
import NumberInput from '../NumberInput';
import parseBarchart from '../../parseBarchart/parseBarchart';
import { useStore } from '../../useStore';

export default function YearlyRoadmapForm() {
  const barchart = useStore((state) => state.barchart);
  const ebirdTaxonomy = useStore((state) => state.ebirdTaxonomy);
  const excludedSpecies = useStore((state) => state.excludedSpecies);
  const minimumFrequencyThreshold = useStore(
    (state) => state.minimumFrequencyThreshold,
  );
  const minimumWeeksAtOrAboveThreshold = useStore(
    (state) => state.minimumWeeksAtOrAboveThreshold,
  );
  const topNMonths = useStore((state) => state.topNMonths);
  const updateBarchart = useStore((state) => state.updateBarchart);
  const updateMinimumFrequencyThreshold = useStore(
    (state) => state.updateMinimumFrequencyThreshold,
  );
  const updateMinimumWeeksAtOrAboveThreshold = useStore(
    (state) => state.updateMinimumWeeksAtOrAboveThreshold,
  );
  const updateRawBarchart = useStore((state) => state.updateRawBarchart);
  const updateTopNMonths = useStore((state) => state.updateTopNMonths);
  const updateYearlyRoadmap = useStore((state) => state.updateYearlyRoadmap);

  const minimumFrequencyThresholdInputRef = useRef<HTMLInputElement>(null);
  const minimumWeeksAtOrAboveThresholdInputRef = useRef<HTMLInputElement>(null);
  const topNMonthsInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (barchart === null) {
      return;
    }

    if (!areAllInputsValid()) {
      return;
    }

    buildNewYearlyRoadmap();
  }, [
    barchart,
    excludedSpecies,
    minimumFrequencyThreshold,
    minimumWeeksAtOrAboveThreshold,
    topNMonths,
  ]);

  function areAllInputsValid() {
    return (
      isInputValid(minimumFrequencyThresholdInputRef) &&
      isInputValid(minimumWeeksAtOrAboveThresholdInputRef) &&
      isInputValid(topNMonthsInputRef)
    );
  }

  function buildNewYearlyRoadmap() {
    const newYearlyRoadmap = buildYearlyRoadmap(barchart!, ebirdTaxonomy, {
      excludedSpecies,
      minimumFrequencyThreshold: minimumFrequencyThreshold / 100,
      minimumWeeksPerMonthAtThreshold: minimumWeeksAtOrAboveThreshold,
      topNMonths,
    });

    updateYearlyRoadmap(newYearlyRoadmap);
  }

  function isInputValid(inputRef: RefObject<HTMLInputElement | null>) {
    return inputRef.current?.validity.valid ?? false;
  }

  function onBarchartChange(event: ChangeEvent<HTMLInputElement>) {
    updateYearlyRoadmap(null);

    const files = event.target.files;

    if (files === null) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const { result } = reader;

      if (typeof result === 'string') {
        try {
          const parsedBarchart = parseBarchart(result);

          updateRawBarchart(result);
          updateBarchart(parsedBarchart);
        } catch (e) {}
      }
    };

    reader.readAsText(files[0]);
  }

  function onMinimumFrequencyThresholdChange(
    event: ChangeEvent<HTMLInputElement>,
  ) {
    const valueAsNumber = parseFloat(event.target.value);
    updateMinimumFrequencyThreshold(valueAsNumber);
  }

  function onMinimumWeeksPerMonthAtOrAboveThresholdChange(
    event: ChangeEvent<HTMLInputElement>,
  ) {
    const valueAsNumber = parseInt(event.target.value, 10);
    updateMinimumWeeksAtOrAboveThreshold(valueAsNumber);
  }

  function onTopNMonthsChange(event: ChangeEvent<HTMLInputElement>) {
    const valueAsNumber = parseInt(event.target.value, 10);
    updateTopNMonths(valueAsNumber);
  }

  return (
    <form>
      <FileInput
        accept=".txt"
        id="barchart-input"
        label="Select a barchart:"
        onChange={onBarchartChange}
      />
      <NumberInput
        id="frequency_threshold"
        label="Minimum Frequency Threshold"
        max={100}
        min={0}
        onChange={onMinimumFrequencyThresholdChange}
        ref={minimumFrequencyThresholdInputRef}
        required
        step={0.1}
        value={minimumFrequencyThreshold.toString()}
      />
      <NumberInput
        id="min_weeks_per_month"
        label="Minimum Weeks Per Month At or Above Threshold"
        max={4}
        min={1}
        onChange={onMinimumWeeksPerMonthAtOrAboveThresholdChange}
        ref={minimumWeeksAtOrAboveThresholdInputRef}
        required
        value={minimumWeeksAtOrAboveThreshold.toString()}
      />
      <NumberInput
        id="top_n_months"
        label="Top N Months"
        max={12}
        min={1}
        onChange={onTopNMonthsChange}
        ref={topNMonthsInputRef}
        required
        value={topNMonths.toString()}
      />
    </form>
  );
}
