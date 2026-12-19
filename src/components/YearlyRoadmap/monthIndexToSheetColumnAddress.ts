const NUM_LETTERS_IN_ALPHABET = 26;
const UNICODE_CHAR_CODE_OFFSET = 64;

export default function monthIndexToSheetColumnAddress(monthIndex: number) {
  const monthIndexOneIndexed = monthIndex + 1;

  const columnAddressLength = Math.max(
    Math.ceil(
      Math.log(monthIndexOneIndexed) / Math.log(NUM_LETTERS_IN_ALPHABET),
    ),
    1,
  );

  let columnAddress = '';

  for (let i = columnAddressLength; i > 0; i--) {
    const remainder = monthIndexOneIndexed % NUM_LETTERS_IN_ALPHABET ** i;

    const letter = String.fromCharCode(UNICODE_CHAR_CODE_OFFSET + remainder);

    columnAddress = `${columnAddress}${letter}`;
  }

  return columnAddress;
}
