import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import { findBestLanguageTag } from 'react-native-localize';
import AsyncStorage from '@react-native-async-storage/async-storage';

import en from './translations/en.json';
import fr from './translations/fr.json';

declare module 'i18next' {
  interface i18n {
    language: string;
    changeLanguage(lng: string): Promise<typeof i18next>;
    use(plugin: any): typeof i18next;
    init(options: any): Promise<typeof i18next>;
  }
}

i18next
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v4',
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: { translation: en },
      fr: { translation: fr }
    }
  });

const detectAndSetLanguage = async () => {
  try {
    if (AsyncStorage) {
      const storedLanguage = await AsyncStorage.getItem('user-language');
      
      if (storedLanguage && (storedLanguage === 'en' || storedLanguage === 'fr')) {
        i18next.changeLanguage(storedLanguage);
        return;
      }
    }
    
    const languageTag = findBestLanguageTag(['en', 'fr']);
    
    if (languageTag) {
      const supportedLanguage = languageTag.languageTag === 'fr' ? 'fr' : 'en';
      i18next.changeLanguage(supportedLanguage);
      
      if (AsyncStorage) {
        await AsyncStorage.setItem('user-language', supportedLanguage);
      }
    }
  } catch (error) {
    console.error('Error detecting language:', error);
    i18next.changeLanguage('en');
  }
};

export const changeLanguage = async (language: string) => {
  try {
    i18next.changeLanguage(language);
    if (AsyncStorage) {
      await AsyncStorage.setItem('user-language', language);
    }
  } catch (error) {
    console.error('Error changing language:', error);
  }
};

detectAndSetLanguage().catch(error => {
  console.error('Language detection failed:', error);
});

export default i18next;