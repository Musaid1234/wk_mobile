import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Platform } from 'react-native';
import { COLORS, SPACING, FONTS, FONT_SIZES } from '../../assets/styles/globals';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ScreenHeaderProps {
  title: string;
  onBackPress?: () => void;
  showBackButton?: boolean;
}

const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  onBackPress,
  showBackButton = true,
}) => {
  const navigation = useNavigation();

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
    } else if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <SafeAreaView>
      <View style={styles.headerContainer}>
        <Image
          source={require('../../assets/images/background/pattern3.png')}
          style={styles.bgPattern}
          resizeMode="contain"
        />
        <View style={styles.header}>
          <View style={styles.leftContainer}>
            {showBackButton && (
              <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
                <Image
                  source={require('../../assets/images/Icons/arr-left.png')}
                  style={styles.backIcon}
                />
              </TouchableOpacity>
            )}
          </View>
          <Text style={styles.title}>{title}</Text>
          <View style={styles.rightContainer} />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({

  headerContainer: {
    width: '100%',
    height: 60,
    position: 'relative',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.mediumGray,
    backgroundColor: COLORS.white,
  },
  bgPattern: {
    position: 'absolute',
    top: 0,
    width: '100%',
    height: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.sm,
    width: '100%',
    height: '100%',
  },
  leftContainer: {
    width: 40,
    alignItems: 'flex-start',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.black,
  },
  title: {
    color: COLORS.black,
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.medium,
    fontWeight: '600',
    textAlign: 'center',
    flex: 1,
  },
  rightContainer: {
    width: 40,
  }
});

export default ScreenHeader;