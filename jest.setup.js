// jest.setup.js - minimal version

// Mock react-native-responsive-screen
jest.mock('react-native-responsive-screen', () => ({
  widthPercentageToDP: jest.fn(input => input),
  heightPercentageToDP: jest.fn(input => input),
}));

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
  removeItem: jest.fn(() => Promise.resolve()),
}));

// Mock i18next
jest.mock('i18next', () => ({
  use: () => ({
    init: () => Promise.resolve()
  }),
  t: key => key,
  language: 'en',
  changeLanguage: jest.fn(),
}));

// Mock react-i18next
jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: key => key,
    i18n: {
      language: 'en',
      changeLanguage: jest.fn(),
    },
  }),
  initReactI18next: {
    type: 'backend',
  },
}));

// Mock react-native-localize
jest.mock('react-native-localize', () => ({
  findBestLanguageTag: () => ({ languageTag: 'en' }),
  getLocales: () => [{ languageCode: 'en' }],
}));

// Skip image mocking for now - will add back once basics work
// DO NOT include the regex-based mock here

// Mock navigation
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ navigate: jest.fn() }),
  useRoute: () => ({ params: { phoneNumber: '1234567890' } }),
}));