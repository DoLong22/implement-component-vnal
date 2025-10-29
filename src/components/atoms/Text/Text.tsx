import React from 'react';
import './Text.scss';

export interface TextProps {
  as?: 'p' | 'span' | 'div' | 'label' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl';
  weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold';
  color?: 'primary' | 'secondary' | 'gray' | 'success' | 'warning' | 'error';
  align?: 'left' | 'center' | 'right';
  className?: string;
  children: React.ReactNode;
}

export const Text: React.FC<TextProps> = ({
  as: Component = 'p',
  size = 'base',
  weight = 'normal',
  color = 'gray',
  align = 'left',
  className = '',
  children,
}) => {
  const classes = [
    'vna-text',
    `vna-text--${size}`,
    `vna-text--${weight}`,
    `vna-text--${color}`,
    `vna-text--${align}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <Component className={classes}>{children}</Component>;
};
