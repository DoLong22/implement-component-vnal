import React from 'react';
import { Input, InputProps } from '@atoms/Input';
import { Text } from '@atoms/Text';
import './FormField.scss';

export interface FormFieldProps extends InputProps {
  label?: string;
  helperText?: string;
  required?: boolean;
}

export const FormField = React.forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, helperText, required, error, id, ...inputProps }, ref) => {
    const inputId = id || `vna-form-field-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div className="vna-form-field">
        {label && (
          <label htmlFor={inputId} className="vna-form-field__label">
            <Text as="span" size="sm" weight="medium">
              {label}
              {required && <span className="vna-form-field__required">*</span>}
            </Text>
          </label>
        )}
        <Input ref={ref} id={inputId} error={error} {...inputProps} />
        {helperText && !error && (
          <Text as="span" size="sm" color="gray" className="vna-form-field__helper">
            {helperText}
          </Text>
        )}
      </div>
    );
  }
);

FormField.displayName = 'FormField';
