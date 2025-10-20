import React, { useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Image, 
  Animated,
  Dimensions
} from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { COLORS, FONT_SIZES, FONTS, FONT_WEIGHTS } from '../assets/styles/globals';
import { useTranslation } from 'react-i18next';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';

const CustomBottomTabs = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  const { t } = useTranslation();
  const slideAnim = useRef(new Animated.Value(0)).current;
  const { width } = Dimensions.get('window');
  const tabWidth = width / 4;
  
  const getTabIcon = (routeName: string, isFocused: boolean) => {
    if (routeName === 'Dashboard') {
      return isFocused 
        ? require('../assets/images/Icons/BottomTab/home-filled.png')
        : require('../assets/images/Icons/BottomTab/home.png');
    } else if (routeName === 'Products') {
      return isFocused 
        ? require('../assets/images/Icons/BottomTab/products-filled.png')
        : require('../assets/images/Icons/BottomTab/products.png');
    } else if (routeName === 'Customer') {
      return isFocused 
        ? require('../assets/images/Icons/BottomTab/customer-filled.png')
        : require('../assets/images/Icons/BottomTab/customer.png');
    } else if (routeName === 'More') {
      return isFocused 
        ? require('../assets/images/Icons/BottomTab/more-filled.png')
        : require('../assets/images/Icons/BottomTab/more.png');
    }
    return null;
  };
  
  const getTabLabel = (routeName: string) => {
    if (routeName === 'Dashboard') return 'navigation.home';
    if (routeName === 'Products') return 'common.products';
    if (routeName === 'Customer') return 'common.customer';
    if (routeName === 'More') return 'common.more';
    return routeName;
  };
  
  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: state.index * tabWidth,
      useNativeDriver: true,
      friction: 8,
      tension: 50
    }).start();
  }, [state.index, tabWidth]);

  return (
    <View style={styles.container}>
      <Animated.View 
        style={[
          styles.activeBackground,
          { transform: [{ translateX: slideAnim }], width: tabWidth * 0.9, left: tabWidth * 0.1 }
        ]} 
      />
      
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel || options.title || route.name;
        const isFocused = state.index === index;
        
        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity 
            key={route.key}
            style={styles.tabItem} 
            onPress={onPress}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
          >
            <View style={styles.tabContent}>
              <View style={[styles.iconContainer, isFocused && styles.activeIconContainer]}>
                <Image 
                  source={getTabIcon(route.name, isFocused)} 
                  style={[styles.tabIcon, isFocused && styles.activeIcon]} 
                />
              </View>
              <Text style={[styles.tabText, isFocused && styles.activeText]}>
                {t(getTabLabel(route.name))}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: hp('10%'),
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.mediumGray,
    position: 'relative',
    paddingBottom: 20,
  },
  activeBackground: {
    position: 'absolute',
    height: hp('4.5%'),
    top: hp('1.8%'),
    backgroundColor: COLORS.lightGray,
    borderRadius: 15,
    zIndex: 0,
  },
  tabItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  tabContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  activeIconContainer: {
    backgroundColor: COLORS.primary100,
    borderRadius: 16,
  },
  tabIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.darkGray,
    resizeMode: 'contain',
  },
  activeIcon: {
    tintColor: COLORS.primary,
  },
  tabText: {
    fontSize: 10,
    color: COLORS.darkGray,
    fontFamily: FONTS.medium,
  },
  activeText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.primary,
    fontWeight: FONT_WEIGHTS.semiBold
  }
});

export default CustomBottomTabs;