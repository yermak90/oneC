import React from 'react';
import { useTranslation } from 'react-i18next';

export const App: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div style={{ padding: 24 }}>
      <h1>{t('welcome')}</h1>
      <p>{t('healthEndpoint')}: /api/health</p>
    </div>
  );
};