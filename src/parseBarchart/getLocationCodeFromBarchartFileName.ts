const LOCATION_CODE_REGEX =
  /ebird_((?:[A-Z]{2}(?:-[A-Z0-9]{2,3}(?:-[A-Z0-9]{2,3})?)?)|(?:L\d{1,8}))__/;

export default function getLocationCodeFromBarchartFileName(fileName: string) {
  const matches = fileName.match(LOCATION_CODE_REGEX);

  return matches?.[1];
}
