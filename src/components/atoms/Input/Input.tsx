import React from 'react';
import './Input.scss';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ error, leftIcon, rightIcon, fullWidth = false, className = '', ...props }, ref) => {
    const wrapperClasses = [
      'vna-input-wrapper',
      fullWidth && 'vna-input-wrapper--full-width',
      error && 'vna-input-wrapper--error',
      leftIcon && 'vna-input-wrapper--has-left-icon',
      rightIcon && 'vna-input-wrapper--has-right-icon',
      props.disabled && 'vna-input-wrapper--disabled',
    ]
      .filter(Boolean)
      .join(' ');

    const inputClasses = ['vna-input', className].filter(Boolean).join(' ');

    return (
      <div className={wrapperClasses}>
        {leftIcon && <span className="vna-input__icon vna-input__icon--left">{leftIcon}</span>}
        <input ref={ref} className={inputClasses} {...props} />
        {rightIcon && <span className="vna-input__icon vna-input__icon--right">{rightIcon}</span>}
        {error && <span className="vna-input__error">{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';
