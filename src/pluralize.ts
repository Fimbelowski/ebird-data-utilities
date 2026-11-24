export default function pluralize(
  singularForm: string,
  pluralForm: string,
  count: number,
) {
  return count === 1 ? singularForm : pluralForm;
}
