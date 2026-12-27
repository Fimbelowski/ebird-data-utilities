interface ObjectWithStringKeys {
  [index: string]: boolean;
}

export default function classNames(
  ...args: Array<string | ObjectWithStringKeys | undefined>
) {
  return args
    .reduce<string[]>((accumulator, currentValue) => {
      if (currentValue === undefined) {
        return accumulator;
      }

      if (typeof currentValue === 'string') {
        return [...accumulator, currentValue.trim()];
      }

      const newClassNames = Object.entries(currentValue).reduce<string[]>(
        (innerAccumulator, [currentClassName, condition]) =>
          condition
            ? [...innerAccumulator, currentClassName.trim()]
            : innerAccumulator,
        [],
      );

      return [...accumulator, ...newClassNames];
    }, [])
    .join(' ');
}
