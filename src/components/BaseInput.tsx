import type { ChangeEvent, HTMLInputTypeAttribute, Ref } from 'react';

import { classNames } from '../classNames/classNames';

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
  const { disabled, id, label, onChange, ref, required, type } = props;
  let value;

  if (type !== 'checkbox' && type !== 'file') {
    value = props.value;
  }

  const labelElement = (
    <label className={type === 'checkbox' ? 'pl-2' : 'pr-2'} htmlFor={id}>
      {label}
    </label>
  );

  return (
    <div>
      {type !== 'checkbox' && labelElement}
      <input
        accept={type === 'file' ? props.accept : undefined}
        checked={type === 'checkbox' ? props.checked : undefined}
        className={classNames(
          'disabled:bg-gray-200 disabled:text-gray-500 file:bg-white file:border file:hover:bg-gray-100 file:px-1 file:rounded-lg rounded-sm',
          { 'bg-white border px-1': type !== 'file' },
        )}
        disabled={disabled}
        id={id}
        max={type === 'number' ? props.max : undefined}
        min={type === 'number' ? props.min : undefined}
        onChange={onChange}
        ref={ref}
        required={required}
        step={type === 'number' ? props.step : undefined}
        type={type}
        value={value}
      />
      {type !== 'checkbox' && props.suffixLabel && (
        <label className="pl-1" htmlFor={id}>
          {props.suffixLabel}
        </label>
      )}
      {type === 'checkbox' && labelElement}
    </div>
  );
}
