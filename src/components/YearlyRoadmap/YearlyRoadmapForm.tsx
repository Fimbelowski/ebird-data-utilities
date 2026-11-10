import { type ChangeEvent, useEffect, type RefObject, useRef } from 'react';

import buildYearlyRoadmap from '../../buildYearlyRoadmap/buildYearlyRoadmap';
import CheckboxInput from '../CheckboxInput';
import FileInput from '../FileInput';
import getLocationCodeFromBarchartFileName from '../../parseBarchart/getLocationCodeFromBarchartFileName';
import NumberInput from '../NumberInput';
import parseBarchart from '../../parseBarchart/parseBarchart';
import TextInput from '../TextInput';
import useBoundStore from '../../store/useBoundStore';

export default function YearlyRoadmapForm() {
  const barchart = useBoundStore((state) => state.barchart);
  const ebirdTaxonomy = useBoundStore((state) => state.ebirdTaxonomy);
  const excludedSpecies = useBoundStore((state) => state.excludedSpecies);
  const includeLocationCodeInLinks = useBoundStore(
    (state) => state.includeLocationCodeInLinks,
  );
  const locationCode = useBoundStore((state) => state.locationCode);
  const makeSpeciesNamesLinks = useBoundStore(
    (state) => state.makeSpeciesNamesLinks,
  );
  const minimumFrequencyThreshold = useBoundStore(
    (state) => state.minimumFrequencyThreshold,
  );
  const minimumWeeksAtOrAboveThreshold = useBoundStore(
    (state) => state.minimumWeeksAtOrAboveThreshold,
  );
  const resetExcludedSpecies = useBoundStore(
    (state) => state.resetExcludedSpecies,
  );
  const showRankIndicators = useBoundStore((state) => state.showRankIndicators);
  const topNMonths = useBoundStore((state) => state.topNMonths);
  const updateBarchart = useBoundStore((state) => state.updateBarchart);
  const updateIncludeLocationCodeInLinks = useBoundStore(
    (state) => state.updateIncludeLocationCodeInLinks,
  );
  const updateLocationCode = useBoundStore((state) => state.updateLocationCode);
  const updateMakeSpeciesNamesLinks = useBoundStore(
    (state) => state.updateMakeSpeciesNamesLinks,
  );
  const updateMinimumFrequencyThreshold = useBoundStore(
    (state) => state.updateMinimumFrequencyThreshold,
  );
  const updateMinimumWeeksAtOrAboveThreshold = useBoundStore(
    (state) => state.updateMinimumWeeksAtOrAboveThreshold,
  );
  const updateShowRankIndicators = useBoundStore(
    (state) => state.updateShowRankIndicators,
  );
  const updateTopNMonths = useBoundStore((state) => state.updateTopNMonths);
  const updateYearlyRoadmap = useBoundStore(
    (state) => state.updateYearlyRoadmap,
  );

  const isMissingBarchart = barchart === null;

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

    const fileName = files.item(0)?.name ?? '';
    const locationCodeFromFileName =
      getLocationCodeFromBarchartFileName(fileName);
    updateLocationCode(locationCodeFromFileName ?? '');

    const reader = new FileReader();
    reader.onload = () => {
      const { result } = reader;

      if (typeof result === 'string') {
        try {
          const parsedBarchart = parseBarchart(result);

          updateBarchart(parsedBarchart);
        } catch (e) {
          // TODO: Add error handling during parsing
        }
      }
    };

    reader.readAsText(files[0]);
  }

  function onIncludeLocationCodeInLink(event: ChangeEvent<HTMLInputElement>) {
    updateIncludeLocationCodeInLinks(event.target.checked);
  }

  function onLocationCodeChange(event: ChangeEvent<HTMLInputElement>) {
    updateLocationCode(event.target.value);
  }

  function onMakeSpeciesNamesLinksChange(event: ChangeEvent<HTMLInputElement>) {
    updateMakeSpeciesNamesLinks(event.target.checked);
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

  function onShowRankIndicatorsChange(event: ChangeEvent<HTMLInputElement>) {
    updateShowRankIndicators(event.target.checked);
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
        disabled={isMissingBarchart}
        id="frequency_threshold"
        label="Minimum Frequency Threshold"
        max={100}
        min={0}
        onChange={onMinimumFrequencyThresholdChange}
        ref={minimumFrequencyThresholdInputRef}
        required
        step={0.1}
        suffixLabel="%"
        value={minimumFrequencyThreshold.toString()}
      />
      <NumberInput
        disabled={isMissingBarchart}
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
        disabled={isMissingBarchart}
        id="top_n_months"
        label="Top N Months"
        max={12}
        min={1}
        onChange={onTopNMonthsChange}
        ref={topNMonthsInputRef}
        required
        value={topNMonths.toString()}
      />
      <CheckboxInput
        disabled={isMissingBarchart}
        checked={showRankIndicators}
        id="show_rank_indicators"
        label="Show Rank Indicators"
        onChange={onShowRankIndicatorsChange}
      />
      <TextInput
        disabled={isMissingBarchart}
        id="location_code"
        label="Location Code (Auto-detected)"
        onChange={onLocationCodeChange}
        value={locationCode}
      />
      <CheckboxInput
        disabled={isMissingBarchart}
        checked={makeSpeciesNamesLinks}
        id="make_species_names_links"
        label="Make Species Names Links"
        onChange={onMakeSpeciesNamesLinksChange}
      />
      <CheckboxInput
        disabled={isMissingBarchart || !makeSpeciesNamesLinks}
        checked={includeLocationCodeInLinks}
        id="include_location_code_in_link"
        label="Include Location Code in Species Page Link"
        onChange={onIncludeLocationCodeInLink}
      />
      <div>
        {excludedSpecies.size} species excluded
        <button
          disabled={isMissingBarchart}
          onClick={resetExcludedSpecies}
          type="button"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
