'use client';

import './Select.css';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  id: string;
  label: string;
  value: string;
  options: SelectOption[];
  placeholder: string;
  onChange: (value: string) => void;
}

export const Select = ({
  id,
  label,
  value,
  options,
  placeholder,
  onChange,
}: SelectProps) => (
  <div className="select">
    <label className="select__label" htmlFor={id}>
      {label}
    </label>
    <select
      id={id}
      className="select__control"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
);
