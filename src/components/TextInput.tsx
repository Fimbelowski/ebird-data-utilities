import BaseInput, { type TypeTextSpecificProps } from './BaseInput';

type Props = Omit<TypeTextSpecificProps, 'type'>;

export default function TextInput(props: Props) {
  return <BaseInput type="text" {...props} />;
}
