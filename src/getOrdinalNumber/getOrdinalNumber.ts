export default function getOrdinalNumber(num: number) {
  const numAsString = num.toString();
  const lastChar = numAsString[numAsString.length - 1];

  // ends in 1 and is not 11
  // `${num}st`
  if (lastChar === '1' && num !== 11) {
    return `${num}st`;
  }

  // ends in 2 and is not 12
  // `${num}nd`
  if (lastChar === '2' && num !== 12) {
    return `${num}nd`;
  }

  // ends in 3 and is not 13
  // `${num}rd`
  if (lastChar === '3' && num !== 13) {
    return `${num}rd`;
  }

  // else
  // `${num}th`
  return `${num}th`;
}
