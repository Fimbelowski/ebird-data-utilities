import { BaseInput, type TypeNumberSpecificProps } from './BaseInput';

type Props = Omit<TypeNumberSpecificProps, 'type'>;

export function NumberInput(props: Props) {
  return <BaseInput type="number" {...props} />;
}
