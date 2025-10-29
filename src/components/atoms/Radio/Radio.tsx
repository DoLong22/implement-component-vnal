import React from 'react';
import './Radio.scss';

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ label, className = '', id, ...props }, ref) => {
    const radioId = id || `vna-radio-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div className={`vna-radio ${className}`}>
        <input
          ref={ref}
          type="radio"
          id={radioId}
          className="vna-radio__input"
          {...props}
        />
        {label && (
          <label htmlFor={radioId} className="vna-radio__label">
            {label}
          </label>
        )}
      </div>
    );
  }
);

Radio.displayName = 'Radio';
