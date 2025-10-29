import React, { useState } from 'react';
import { Text } from '@atoms/Text';
import './RadioGroup.scss';

export interface RadioGroupOption {
  value: string;
  label: string;
  [key: string]: any;
}

export interface RadioGroupProps {
  name: string;
  label?: string;
  options: RadioGroupOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  children?: (option: RadioGroupOption, isChecked: boolean) => React.ReactNode;
  direction?: 'horizontal' | 'vertical';
  className?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  label,
  options,
  value: controlledValue,
  defaultValue,
  onChange,
  children,
  direction = 'vertical',
  className = '',
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue || '');
  const isControlled = controlledValue !== undefined;
  const currentValue = isControlled ? controlledValue : internalValue;

  const handleChange = (optionValue: string) => {
    if (!isControlled) {
      setInternalValue(optionValue);
    }
    onChange?.(optionValue);
  };

  const containerClasses = [
    'vna-radio-group',
    `vna-radio-group--${direction}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={containerClasses}>
      {label && (
        <Text as="label" size="sm" weight="medium" className="vna-radio-group__label">
          {label}
        </Text>
      )}

      <div className="vna-radio-group__options">
        {options.map((option) => {
          const isChecked = currentValue === option.value;

          return (
            <div key={option.value} className="vna-radio-group__option">
              {children ? (
                children(option, isChecked)
              ) : (
                <label className="vna-radio-group__default-option">
                  <input
                    type="radio"
                    name={name}
                    value={option.value}
                    checked={isChecked}
                    onChange={() => handleChange(option.value)}
                  />
                  <span>{option.label}</span>
                </label>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
