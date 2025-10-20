import React, { useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity,
  StyleSheet,
  Image,
  TouchableWithoutFeedback,
  AppState,
} from 'react-native';
import i18next, { changeLanguage } from '../../services/i18n/i18n';
import { COLORS, FONT_SIZES, SPACING, FONT_WEIGHTS } from '../../assets/styles/globals';

const chevronIcon = require('../../assets/images/Icons/Group.png');
const globeIcon = require('../../assets/images/Icons/Global.png');

interface LanguageDropdownProps {
  containerStyle?: any;
}

const LanguageDropdown: React.FC<LanguageDropdownProps> = ({ containerStyle }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      if (appState.current === 'active' && nextAppState.match(/inactive|background/)) {
        setIsOpen(false);
      }
      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, []);

  const handleLanguageChange = (lang: string) => {
    changeLanguage(lang);
    setIsOpen(false);
  };
  
  return (
    <View style={[styles.container, containerStyle]}>
      <TouchableOpacity 
        style={styles.languageToggle}
        onPress={() => setIsOpen(!isOpen)}
      >
        <View style={styles.languageToggleContent}>
          <Image
            source={globeIcon}
            style={styles.globalIcon}
            resizeMode="contain"
          />
          <Text style={styles.languageText}>
            {i18next.language.toUpperCase()}
          </Text>
          <Image 
            source={chevronIcon} 
            style={[
              styles.chevronIcon,
              isOpen && styles.chevronIconRotated
            ]} 
            resizeMode="contain"
          />
        </View>
      </TouchableOpacity>

      {isOpen && (
        <TouchableWithoutFeedback onPress={() => setIsOpen(false)}>
          <View style={styles.overlay}>
          </View>
        </TouchableWithoutFeedback>
      )}

      {isOpen && (
        <View style={styles.dropdown}>
          <TouchableOpacity
            style={[
              styles.languageItem,
              i18next.language === 'en' && styles.languageItemSelected
            ]}
            onPress={() => handleLanguageChange('en')}
          >
            <Text style={styles.languageItemText}>EN</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.languageItem,
              i18next.language === 'fr' && styles.languageItemSelected
            ]}
            onPress={() => handleLanguageChange('fr')}
          >
            <Text style={styles.languageItemText}>FR</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    zIndex: 1000,
  },
  overlay: {
    position: 'absolute',
    top: -1000,
    left: -1000,
    right: -1000,
    bottom: -1000,
    zIndex: 1,
  },
  languageToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white100, // Light background
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    zIndex: 3,
  },
  languageToggleContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  globalIcon: {
    width: 18,
    height: 18,
    marginRight: 8,
  },
  languageText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.darkGray,
    marginRight: 8,
  },
  chevronIcon: {
    width: 12,
    height: 12,
    transform: [{ rotate: '0deg' }],
  },
  chevronIconRotated: {
    transform: [{ rotate: '180deg' }],
  },
  dropdown: {
    position: 'absolute',
    top: '100%',
    right: 0,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    padding: 10,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 2,
    minWidth: 80,
    marginTop: 4, // Add a small gap between toggle and dropdown
  },
  languageItem: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 4,
    marginVertical: 2, // Add spacing between items
  },
  languageItemSelected: {
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
  },
  languageItemText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.black,
    fontWeight: FONT_WEIGHTS.medium,
  }
});

export default LanguageDropdown;