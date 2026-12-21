const NUM_LETTERS_IN_ALPHABET = 26;
const UNICODE_CHAR_CODE_OFFSET = 64;

function getDigitAddress(digitValue: number, isOnesPlace = false) {
  let charCode = UNICODE_CHAR_CODE_OFFSET + digitValue;

  if (isOnesPlace) {
    charCode++;
  }

  return String.fromCharCode(charCode);
}

export default function columnNumberToSheetColumnAddress(columnIndex: number) {
  let remainingColumnIndex = columnIndex;
  let columnAddress = '';

  const onesPlaceValue = Math.floor(
    remainingColumnIndex % NUM_LETTERS_IN_ALPHABET,
  );

  const onesPlaceAddress = getDigitAddress(onesPlaceValue, true);
  columnAddress = onesPlaceAddress;

  remainingColumnIndex = Math.floor(
    remainingColumnIndex / NUM_LETTERS_IN_ALPHABET,
  );

  while (remainingColumnIndex > 0) {
    let nextDigitValue = remainingColumnIndex;

    remainingColumnIndex =
      Math.floor(
        (remainingColumnIndex - NUM_LETTERS_IN_ALPHABET - 1) /
          NUM_LETTERS_IN_ALPHABET,
      ) + 1;

    if (remainingColumnIndex > 0) {
      nextDigitValue = nextDigitValue % NUM_LETTERS_IN_ALPHABET;
    }

    const digitAddress = getDigitAddress(nextDigitValue);

    columnAddress = `${digitAddress}${columnAddress}`;
  }

  return columnAddress;
}
