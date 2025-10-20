import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Image } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, FONTS, FONT_SIZES } from '../../../assets/styles/globals';
import { useAuth } from '../../auth/hooks/useAuth';
import Sidebar from './Sidebar';
import { SafeAreaView } from 'react-native-safe-area-context';

interface DashboardHeaderProps {
  onMenuPress: () => void;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ onMenuPress }) => {
  const { user } = useAuth();
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : 'U';

  const handleMenuPress = () => {
    setSidebarVisible(true);
    onMenuPress();
  };

  return (
    <>
    <SafeAreaView>
    <View style={styles.headerContainer}>
      <Image
        source={require('../../../assets/images/background/pattern2.png')}
        style={styles.bgPattern}
        resizeMode="cover"
      />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={handleMenuPress} style={styles.menuButton}>
          <Image 
            source={require('../../../assets/images/Icons/hamburger.png')} 
            style={styles.menuIcon} 
          />
        </TouchableOpacity>
        
        <View style={styles.spacer} />
        
        <View style={styles.userInitialContainer}>
          <Text style={styles.userInitialText}>{userInitial}</Text>
        </View>
      </View>
    </View>
    </SafeAreaView>

      <Sidebar 
        isVisible={sidebarVisible} 
        onClose={() => setSidebarVisible(false)} 
      />

    </>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    width: '100%',
    height: 70,
    position: 'relative',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.mediumGray,
  },
  bgPattern: {
    position: 'absolute',
    top: 10,
    width: '100%',
    height: '70%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    width: '100%',
    height: '100%',
  },
  menuButton: {
    padding: SPACING.xs,
  },
  menuIcon: {
    width: 24,
    height: 24,
  },
  spacer: {
    flex: 1,
  },
  userInitialContainer: {
    width: 36,
    height: 36,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userInitialText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.bold,
  }
});

export default DashboardHeader;