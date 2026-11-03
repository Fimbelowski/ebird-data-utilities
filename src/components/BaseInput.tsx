import type { ChangeEvent, HTMLInputTypeAttribute, Ref } from 'react';

interface BaseProps {
  id: string;
  label: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  ref?: Ref<HTMLInputElement>;
  required?: boolean;
  type: Extract<HTMLInputTypeAttribute, 'file' | 'number'>;
  value: string;
}

export interface TypeFileSpecificProps extends Omit<BaseProps, 'value'> {
  accept?: string;
}

export interface TypeNumberSpecificProps extends BaseProps {
  max?: number;
  min?: number;
  step?: number;
}

export type Props = TypeFileSpecificProps | TypeNumberSpecificProps;

export default function BaseInput(props: Props) {
  const { id, label, ...rest } = props;

  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} {...rest} />
    </div>
  );
}
