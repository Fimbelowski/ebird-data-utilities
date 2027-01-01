import { useBoundStore } from '../YearlyRoadmapNew/store/useBoundStore';

export function BarchartError() {
  const errorMessage = useBoundStore((state) => state.errorMessage);
  const isError = useBoundStore((state) => state.isError);

  return (
    isError && (
      <div>
        <p>
          An error occured while parsing your barchart
          {errorMessage === null ? '.' : `: ${errorMessage}`}
        </p>
        <p>
          If this error is about a taxa being unrecognized try downloading a
          fresh copy of your barchart and trying again. This may happen more
          frequently during Taxonomy Time (typically during October).
        </p>
        <p>
          If this error persists please let the developer know here: TODO ADD
          FEEDBACK LINK HERE
        </p>
      </div>
    )
  );
}
