import type { ChangeEvent, HTMLInputTypeAttribute, Ref } from 'react';

interface BaseProps {
  disabled?: boolean;
  id: string;
  label: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  ref?: Ref<HTMLInputElement>;
  required?: boolean;
  suffixLabel?: string;
  type: Extract<
    HTMLInputTypeAttribute,
    'checkbox' | 'file' | 'number' | 'text'
  >;
  value: string;
}

export interface TypeFileSpecificProps extends Omit<BaseProps, 'value'> {
  accept?: string;
  type: 'file';
}

export interface TypeNumberSpecificProps extends BaseProps {
  max?: number;
  min?: number;
  step?: number;
  type: 'number';
}

export interface TypeTextSpecificProps extends BaseProps {
  type: 'text';
}

export interface TypeCheckboxSpecificProps extends Omit<
  BaseProps,
  'suffixLabel' | 'value'
> {
  checked: boolean;
  type: 'checkbox';
}

export type Props =
  | TypeCheckboxSpecificProps
  | TypeFileSpecificProps
  | TypeNumberSpecificProps
  | TypeTextSpecificProps;

export default function BaseInput(props: Props) {
  const { disabled, id, label, onChange, ref, required, type, ...rest } = props;
  let value;

  if (type !== 'checkbox' && type !== 'file') {
    value = props.value;
  }

  const labelElement = <label htmlFor={id}>{label}</label>;

  return (
    <div>
      {type !== 'checkbox' && labelElement}
      <input
        disabled={disabled}
        id={id}
        onChange={onChange}
        ref={ref}
        required={required}
        type={type}
        value={value}
        {...rest}
      />
      {type !== 'checkbox' && props.suffixLabel && (
        <label htmlFor={id}>{props.suffixLabel}</label>
      )}
      {type === 'checkbox' && labelElement}
    </div>
  );
}
