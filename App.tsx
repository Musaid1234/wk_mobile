import React, { useEffect, useState } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { I18nextProvider } from 'react-i18next';
import { findBestLanguageTag } from 'react-native-localize';
import MainNavigation from './src/navigation/main';
import i18next from './src/services/i18n/i18n';
import { AuthProvider } from './src/features/auth/hooks/useAuth';

const App = () => {
  const [isI18nInitialized, setIsI18nInitialized] = useState(false);

  useEffect(() => {
    const initializeI18n = async () => {
      const languageTag = findBestLanguageTag(['en', 'fr']);
      if (languageTag) {
        await i18next.changeLanguage(languageTag.languageTag);
      }
      setIsI18nInitialized(true);
    };

    initializeI18n();
  }, []);

  if (!isI18nInitialized) {
    return null;
  }

  return (
      <I18nextProvider i18n={i18next}>
        <AuthProvider>
        <SafeAreaProvider>
          <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
          <MainNavigation />
        </SafeAreaProvider>
        </AuthProvider>
      </I18nextProvider>
  );
};

export default App;