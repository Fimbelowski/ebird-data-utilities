import { BaseInput, type TypeCheckboxSpecificProps } from './BaseInput';

type Props = Omit<TypeCheckboxSpecificProps, 'type'>;

export function CheckboxInput(props: Props) {
  return <BaseInput type="checkbox" {...props} />;
}
