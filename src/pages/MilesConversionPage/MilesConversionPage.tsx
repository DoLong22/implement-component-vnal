import React, { useState } from 'react';
import { MainLayout } from '@templates/MainLayout';
import { RadioGroup } from '@molecules/RadioGroup';
import { RadioCard } from '@molecules/RadioCard';
import { Text } from '@atoms/Text';
import './MilesConversionPage.scss';

export const MilesConversionPage: React.FC = () => {
  const [conversionType, setConversionType] = useState('miles');
  const [selectedUser, setSelectedUser] = useState('user1');

  const conversionOptions = [
    {
      value: 'flights',
      label: 'Chặng bay xét hạng',
      description: 'Chuyển đổi dặm thưởng sang',
      icon: 'rank' as const,
    },
    {
      value: 'miles',
      label: 'Dặm xét hạng',
      description: 'Chuyển đổi dặm thưởng sang',
      icon: 'flight' as const,
    },
  ];

  const headerProps = {
    navigation: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Chuyển đổi dặm', href: '/miles-conversion', active: true },
    ],
  };

  return (
    <MainLayout headerProps={headerProps}>
      <div className="vna-miles-conversion-page">
        <div className="vna-container">
          {/* Header */}
          <div className="vna-miles-conversion-page__header">
            <Text as="h1" size="xl" weight="bold">
              Chuyển đổi dặm
            </Text>
          </div>

          {/* Card with loyalty info - placeholder */}
          <div className="vna-miles-conversion-page__loyalty-card">
            <div className="vna-miles-conversion-page__card-placeholder">
              <Text size="base" color="gray">
                Lotusmiles Silver Card
              </Text>
              <Text size="lg" weight="bold">
                Dặm thưởng hiện tại: 25,680
              </Text>
            </div>
          </div>

          {/* Conversion Type Selection */}
          <div className="vna-miles-conversion-page__section">
            <Text as="h2" size="lg" weight="semibold" className="vna-miles-conversion-page__section-title">
              Chọn loại chuyển đổi
            </Text>

            <RadioGroup
              name="conversion-type"
              value={conversionType}
              onChange={setConversionType}
              options={conversionOptions}
              direction="horizontal"
            >
              {(option, isChecked) => (
                <RadioCard
                  icon={option.icon}
                  label={option.label}
                  description={option.description}
                  value={option.value}
                  name="conversion-type"
                  checked={isChecked}
                  onChange={() => setConversionType(option.value)}
                />
              )}
            </RadioGroup>
          </div>

          {/* User Selection Section */}
          <div className="vna-miles-conversion-page__section">
            <Text as="h2" size="lg" weight="semibold" className="vna-miles-conversion-page__section-title">
              Chọn người nhận
            </Text>

            <div className="vna-miles-conversion-page__user-list">
              <RadioCard
                avatarName="Nguyễn Văn An"
                label="Nguyễn Văn An"
                description="nguyen.van.an@vna.com"
                value="user1"
                checked={selectedUser === 'user1'}
                onChange={() => setSelectedUser('user1')}
                name="user-selection"
              />
              <RadioCard
                avatarName="Trần Thị Bình"
                label="Trần Thị Bình"
                description="tran.thi.binh@vna.com"
                value="user2"
                checked={selectedUser === 'user2'}
                onChange={() => setSelectedUser('user2')}
                name="user-selection"
              />
              <RadioCard
                avatarName="Lê Minh Cường"
                label="Lê Minh Cường"
                description="le.minh.cuong@vna.com"
                value="user3"
                checked={selectedUser === 'user3'}
                onChange={() => setSelectedUser('user3')}
                name="user-selection"
              />
            </div>
          </div>

          {/* Current Selection Display */}
          <div className="vna-miles-conversion-page__current-selection">
            <Text size="sm" color="gray">
              Bạn đã chọn:{' '}
              <Text as="span" weight="semibold" color="primary">
                {conversionType === 'flights' ? 'Chặng bay xét hạng' : 'Dặm xét hạng'}
              </Text>
            </Text>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
