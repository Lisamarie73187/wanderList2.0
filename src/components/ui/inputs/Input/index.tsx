'use client';

import { useState } from 'react';
import { Icon, type IconName } from '../../icons/Icon/index.tsx';
import {
  HIDE_PASSWORD_LABEL,
  SHOW_PASSWORD_LABEL,
  TEXTAREA_ROWS,
} from './constants.ts';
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
  maxLength?: number;
}

const revealIcon: Record<'true' | 'false', IconName> = {
  true: 'eye-off',
  false: 'eye',
};

const revealLabel: Record<'true' | 'false', string> = {
  true: HIDE_PASSWORD_LABEL,
  false: SHOW_PASSWORD_LABEL,
};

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
  maxLength,
}: InputProps) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const revealKey = String(isRevealed) as 'true' | 'false';
  const isPassword = type === 'password';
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
        type={isPassword && isRevealed ? 'text' : type}
        autoComplete={autoComplete}
        maxLength={maxLength}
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
      <div className="input__field" data-has-toggle={isPassword}>
        {control}
        {isPassword && (
          <button
            type="button"
            className="input__reveal"
            aria-label={revealLabel[revealKey]}
            aria-pressed={isRevealed}
            onClick={() => setIsRevealed((current) => !current)}
          >
            <Icon name={revealIcon[revealKey]} />
          </button>
        )}
      </div>
      {error && (
        <p className="input__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
};
