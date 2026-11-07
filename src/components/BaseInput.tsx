import type { ChangeEvent, HTMLInputTypeAttribute, Ref } from 'react';

interface BaseProps {
  disabled?: boolean;
  id: string;
  label: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  ref?: Ref<HTMLInputElement>;
  required?: boolean;
  type: Extract<
    HTMLInputTypeAttribute,
    'checkbox' | 'file' | 'number' | 'text'
  >;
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

export interface TypeTextSpecificProps extends BaseProps {}

export interface TypeCheckboxSpecificProps extends Omit<BaseProps, 'value'> {
  checked: boolean;
}

export type Props =
  | TypeCheckboxSpecificProps
  | TypeFileSpecificProps
  | TypeNumberSpecificProps
  | TypeTextSpecificProps;

export default function BaseInput(props: Props) {
  const { id, label, type, ...rest } = props;

  const labelElement = <label htmlFor={id}>{label}</label>;

  return (
    <div>
      {type !== 'checkbox' && labelElement}
      <input id={id} type={type} {...rest} />
      {type === 'checkbox' && labelElement}
    </div>
  );
}
