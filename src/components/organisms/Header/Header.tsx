import React from 'react';
import { Text } from '@atoms/Text';
import './Header.scss';

export interface HeaderProps {
  logo?: React.ReactNode;
  navigation?: Array<{
    label: string;
    href: string;
    active?: boolean;
  }>;
  actions?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ logo, navigation = [], actions }) => {
  return (
    <header className="vna-header">
      <div className="vna-header__container">
        <div className="vna-header__logo">
          {logo || <Text size="xl" weight="bold" color="primary">VNA</Text>}
        </div>

        {navigation.length > 0 && (
          <nav className="vna-header__nav">
            {navigation.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className={`vna-header__nav-item ${item.active ? 'vna-header__nav-item--active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        {actions && <div className="vna-header__actions">{actions}</div>}
      </div>
    </header>
  );
};
