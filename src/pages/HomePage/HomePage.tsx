import React from 'react';
import { MainLayout } from '@templates/MainLayout';
import { Button } from '@atoms/Button';
import { Text } from '@atoms/Text';
import { Card, CardBody } from '@molecules/Card';
import './HomePage.scss';

export const HomePage: React.FC = () => {
  const headerProps = {
    navigation: [
      { label: 'Home', href: '/', active: true },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
    actions: (
      <>
        <Button variant="outline" size="sm">
          Sign In
        </Button>
        <Button size="sm">Get Started</Button>
      </>
    ),
  };

  return (
    <MainLayout headerProps={headerProps}>
      <div className="vna-home-page">
        <div className="vna-container">
          <section className="vna-home-page__hero">
            <Text as="h1" size="xl" weight="bold" align="center" className="vna-home-page__title">
              Welcome to VNA Project
            </Text>
            <Text size="lg" color="gray" align="center" className="vna-home-page__subtitle">
              A React project built with Atomic Design pattern, SCSS, and Tailwind CSS
            </Text>
            <div className="vna-home-page__actions">
              <Button size="lg">Get Started</Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </section>

          <section className="vna-home-page__features">
            <div className="vna-home-page__features-grid">
              <Card shadow="md" hoverable>
                <CardBody>
                  <Text size="lg" weight="semibold" className="vna-home-page__feature-title">
                    Atomic Design
                  </Text>
                  <Text size="sm" color="gray">
                    Components organized by atomic design principles for better maintainability
                  </Text>
                </CardBody>
              </Card>

              <Card shadow="md" hoverable>
                <CardBody>
                  <Text size="lg" weight="semibold" className="vna-home-page__feature-title">
                    TypeScript
                  </Text>
                  <Text size="sm" color="gray">
                    Fully typed components with excellent IDE support and type safety
                  </Text>
                </CardBody>
              </Card>

              <Card shadow="md" hoverable>
                <CardBody>
                  <Text size="lg" weight="semibold" className="vna-home-page__feature-title">
                    SCSS + Tailwind
                  </Text>
                  <Text size="sm" color="gray">
                    Powerful styling with SCSS mixins and Tailwind utility classes with vna- prefix
                  </Text>
                </CardBody>
              </Card>
            </div>
          </section>
        </div>
      </div>
    </MainLayout>
  );
};
