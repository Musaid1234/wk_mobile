import React from 'react';
import { View, Image } from 'react-native';
import { commonStyles } from '../../assets/styles/components';
import LanguageDropdown from './LanguageDropdown';

interface HeaderProps {
  showLanguageToggle?: boolean;
}

const Header: React.FC<HeaderProps> = ({ showLanguageToggle = true }) => {
  return (
    <View style={commonStyles.header}>
      <Image
        source={require('../../assets/images/Logo/WakandaBooksLogo.png')}
        style={commonStyles.logo}
        resizeMode="contain"
      />
      {showLanguageToggle && (
        <LanguageDropdown />
      )}
    </View>
  );
};

export default Header;