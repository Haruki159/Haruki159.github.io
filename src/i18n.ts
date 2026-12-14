import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ru from './locales/ru.json'
import en from './locales/en.json'

i18n
  .use(initReactI18next)
  .init({
    resources: {
      ru: { translation: ru },
      en: { translation: en },
    },
    // Язык берётся из localStorage; по умолчанию русский
    lng: localStorage.getItem('i18nextLng') || 'ru',
    fallbackLng: 'ru',
    interpolation: {
      escapeValue: false, // React уже экранирует значения
    },
  })

export default i18n
