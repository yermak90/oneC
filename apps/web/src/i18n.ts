import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ru: { translation: { welcome: 'Добро пожаловать', healthEndpoint: 'Эндпоинт состояния' } },
  kk: { translation: { welcome: 'Қош келдіңіз', healthEndpoint: 'Қызмет жағдайы' } },
  en: { translation: { welcome: 'Welcome', healthEndpoint: 'Health endpoint' } },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'ru',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;