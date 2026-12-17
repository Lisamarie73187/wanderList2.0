'use client';

import type { KeyboardEvent } from 'react';
import './SearchInput.css';

export interface SearchInputProps {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  listboxId: string;
  isExpanded: boolean;
  activeOptionId?: string;
  onChange: (value: string) => void;
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
}

export const SearchInput = ({
  id,
  label,
  value,
  placeholder,
  listboxId,
  isExpanded,
  activeOptionId,
  onChange,
  onKeyDown,
}: SearchInputProps) => (
  <div className="search-input">
    <label className="search-input__label" htmlFor={id}>
      {label}
    </label>
    <input
      id={id}
      className="search-input__control"
      type="text"
      role="combobox"
      autoComplete="off"
      placeholder={placeholder}
      value={value}
      aria-expanded={isExpanded}
      aria-controls={listboxId}
      aria-autocomplete="list"
      aria-activedescendant={activeOptionId}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={onKeyDown}
    />
  </div>
);
