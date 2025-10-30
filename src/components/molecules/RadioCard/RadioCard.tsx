import React from 'react';
import { Icon, IconProps } from '@atoms/Icon';
import { VnaAvatar } from '@atoms/VnaAvatar';
import { VnaRadioButton } from '@atoms/VnaRadioButton';
import './RadioCard.scss';

export interface RadioCardProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  icon?: IconProps['name'];
  avatarSrc?: string;
  avatarName?: string;
  avatarSize?: 'sm' | 'md' | 'lg';
  label: string;
  description?: string;
  value: string;
  name: string;
  backgroundImage?: string;
}

export const RadioCard = React.forwardRef<HTMLInputElement, RadioCardProps>(
  ({
    icon,
    avatarSrc,
    avatarName,
    avatarSize = 'md',
    label,
    description,
    value,
    name,
    checked,
    className = '',
    backgroundImage,
    onChange,
    ...props
  }, ref) => {
    const radioId = `vna-radio-card-${value}-${Math.random().toString(36).substr(2, 9)}`;

    const wrapperClasses = [
      'vna-radio-card',
      checked && 'vna-radio-card--checked',
      props.disabled && 'vna-radio-card--disabled',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!props.disabled && onChange) {
        onChange(e);
      }
    };

    const wrapperStyle = backgroundImage
      ? ({ '--radio-card-bg-image': `url(${backgroundImage})` } as React.CSSProperties)
      : undefined;

    return (
      <label htmlFor={radioId} className={wrapperClasses} style={wrapperStyle}>
        <input
          ref={ref}
          type="radio"
          id={radioId}
          value={value}
          name={name}
          checked={checked}
          className="vna-radio-card__input"
          onChange={handleChange}
          {...props}
        />

        <div className="vna-radio-card__content">
          <div className="vna-radio-card__icon-wrapper">
            {/* Render Avatar if avatar props provided, otherwise render Icon */}
            {(avatarSrc || avatarName) ? (
              <VnaAvatar
                src={avatarSrc}
                name={avatarName || label}
                size={avatarSize}
              />
            ) : icon ? (
              <Icon name={icon} size="lg" color={checked ? 'primary' : 'gray'} />
            ) : null}
          </div>

          <div className="vna-radio-card__text">
            {description && (
              <span className="vna-radio-card__description">
                {description}
              </span>
            )}
            <span className="vna-radio-card__label">
              {label}
            </span>
          </div>
        </div>

        <div className="vna-radio-card__radio">
          <VnaRadioButton
            checked={!!checked}
            name={name}
            disabled={props.disabled}
            showLabel={false}
            onChange={() => {}} // Handled by parent input
          />
        </div>
      </label>
    );
  }
);

RadioCard.displayName = 'RadioCard';
