import React from 'react';
import './Icon.scss';

export interface IconProps {
  name: 'flight' | 'rank';
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'secondary' | 'gray' | 'inherit';
  className?: string;
}

export const Icon: React.FC<IconProps> = ({
  name,
  size = 'md',
  color = 'inherit',
  className = '',
}) => {
  const classes = [
    'vna-icon',
    `vna-icon--${size}`,
    `vna-icon--${color}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      <img
        src={`/src/assets/icons/${name}.svg`}
        alt={name}
        className="vna-icon__image"
      />
    </span>
  );
};
