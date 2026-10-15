export default function isSafeIntegerOrThrow(value: number) {
  if (!Number.isSafeInteger(value)) {
    throw new Error(`Value ${value} is not a safe integer.`);
  }

  return true;
}
