const HEXADECIMAL_BASE = 16;
const MAX_HEXADECIMAL_VALUE = 255;

// Excel does not support 8-digit hex, so instead of using an alpha channel which is more intuitive
// we adjust the red and blue values to achieve a faded green effect.
export default function frequencyToHexColor(frequency: number) {
  const redAndBlueValue = Math.round((1 - frequency) * MAX_HEXADECIMAL_VALUE);
  const redAndBlueValueAsHexadecimal = redAndBlueValue
    .toString(HEXADECIMAL_BASE)
    .padStart(2, '0')
    .toUpperCase();

  return `#${redAndBlueValueAsHexadecimal}FF${redAndBlueValueAsHexadecimal}`;
}
