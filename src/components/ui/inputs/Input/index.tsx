'use client';

import { TEXTAREA_ROWS } from './constants.ts';
import './Input.css';

export type InputSize = 'sm' | 'md';

export interface InputProps {
  id: string;
  label: string;
  type: 'text' | 'textarea' | 'email' | 'password';
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  isLabelHidden?: boolean;
  size?: InputSize;
  autoComplete?: string;
}

export const Input = ({
  id,
  label,
  type,
  value,
  onChange,
  error,
  placeholder,
  isLabelHidden = false,
  size = 'md',
  autoComplete,
}: InputProps) => {
  const errorId = `${id}-error`;
  const describedBy = error ? errorId : undefined;

  const control =
    type === 'textarea' ? (
      <textarea
        id={id}
        className="input__control input__control--multiline"
        rows={TEXTAREA_ROWS}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
      />
    ) : (
      <input
        id={id}
        className="input__control"
        type={type}
        autoComplete={autoComplete}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
      />
    );

  return (
    <div className="input" data-size={size}>
      <label className="input__label" htmlFor={id} data-hidden={isLabelHidden}>
        {label}
      </label>
      {control}
      {error && (
        <p className="input__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
};
