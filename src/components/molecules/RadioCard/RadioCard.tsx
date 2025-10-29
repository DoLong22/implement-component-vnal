import React from 'react';
import { Icon, IconProps } from '@atoms/Icon';
import { Text } from '@atoms/Text';
import './RadioCard.scss';

export interface RadioCardProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  icon: IconProps['name'];
  label: string;
  description?: string;
  value: string;
  name: string;
}

export const RadioCard = React.forwardRef<HTMLInputElement, RadioCardProps>(
  ({ icon, label, description, value, name, checked, className = '', ...props }, ref) => {
    const radioId = `vna-radio-card-${value}-${Math.random().toString(36).substr(2, 9)}`;

    const wrapperClasses = [
      'vna-radio-card',
      checked && 'vna-radio-card--checked',
      props.disabled && 'vna-radio-card--disabled',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <label htmlFor={radioId} className={wrapperClasses}>
        <input
          ref={ref}
          type="radio"
          id={radioId}
          value={value}
          name={name}
          checked={checked}
          className="vna-radio-card__input"
          {...props}
        />

        <div className="vna-radio-card__content">
          <div className="vna-radio-card__icon-wrapper">
            <Icon name={icon} size="lg" color={checked ? 'primary' : 'gray'} />
          </div>

          <div className="vna-radio-card__text">
            {description && (
              <Text as="span" size="xs" color="gray" className="vna-radio-card__description">
                {description}
              </Text>
            )}
            <Text
              as="span"
              size="base"
              weight="medium"
              color={checked ? 'primary' : 'gray'}
              className="vna-radio-card__label"
            >
              {label}
            </Text>
          </div>
        </div>

        <div className="vna-radio-card__radio">
          <span className="vna-radio-card__radio-indicator" />
        </div>
      </label>
    );
  }
);

RadioCard.displayName = 'RadioCard';
