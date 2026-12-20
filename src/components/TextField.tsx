import type { InputHTMLAttributes } from 'react';

type TextFieldProps = InputHTMLAttributes<HTMLInputElement>;

export function TextField({ className = '', ...props }: TextFieldProps) {
  return <input className={`field ${className}`.trim()} {...props} />;
}
