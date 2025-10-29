import React from 'react';
import { Header, HeaderProps } from '@organisms/Header';
import './MainLayout.scss';

export interface MainLayoutProps {
  children: React.ReactNode;
  headerProps?: HeaderProps;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, headerProps }) => {
  return (
    <div className="vna-main-layout">
      {headerProps && <Header {...headerProps} />}
      <main className="vna-main-layout__content">{children}</main>
    </div>
  );
};
