import { BaseInput, type TypeCheckboxSpecificProps } from './BaseInput';

type Props = Omit<TypeCheckboxSpecificProps, 'type'>;

export default function CheckboxInput(props: Props) {
  return <BaseInput type="checkbox" {...props} />;
}
