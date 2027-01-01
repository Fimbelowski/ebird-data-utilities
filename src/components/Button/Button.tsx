import type { ReactNode } from 'react';

import { classNames } from '../../classNames/classNames';

interface Props {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  onClick: () => void;
}

export default function Button({
  children,
  className,
  disabled = false,
  onClick,
}: Props) {
  return (
    <button
      className={classNames(
        'bg-white border border-black disabled:bg-gray-200 disabled:text-gray-500 hover:not-disabled:bg-gray-100 px-1 rounded-lg',
        className,
      )}
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}
