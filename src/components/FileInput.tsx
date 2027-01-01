import { BaseInput, type TypeFileSpecificProps } from './BaseInput';

type Props = Omit<TypeFileSpecificProps, 'type'>;

export default function FileInput(props: Props) {
  return <BaseInput type="file" {...props} />;
}
