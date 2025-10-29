import React from 'react';
import './Button.scss';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  leftIcon,
  rightIcon,
  children,
  className = '',
  disabled,
  ...props
}) => {
  const classes = [
    'vna-button',
    `vna-button--${variant}`,
    `vna-button--${size}`,
    fullWidth && 'vna-button--full-width',
    isLoading && 'vna-button--loading',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      className={classes}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <span className="vna-button__spinner" aria-hidden="true">
          <svg className="vna-button__spinner-icon" viewBox="0 0 24 24">
            <circle className="vna-button__spinner-circle" cx="12" cy="12" r="10" />
          </svg>
        </span>
      )}
      {!isLoading && leftIcon && (
        <span className="vna-button__icon vna-button__icon--left">{leftIcon}</span>
      )}
      <span className="vna-button__text">{children}</span>
      {!isLoading && rightIcon && (
        <span className="vna-button__icon vna-button__icon--right">{rightIcon}</span>
      )}
    </button>
  );
};
