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
import { COLORS, FONT_SIZES, FONTS, FONT_WEIGHTS } from '../../../assets/styles/globals';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

interface BottomTabBarProps {
  activeTab: string;
  onTabPress: (tabName: string) => void;
}

const BottomTabBar: React.FC<BottomTabBarProps> = ({ activeTab, onTabPress }) => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const slideAnim = useRef(new Animated.Value(0)).current;
  const { width } = Dimensions.get('window');
  const tabWidth = width / 4;
  
  const tabItems = [
    {
      id: 'home',
      title: 'navigation.home',
      icon: require('../../../assets/images/Icons/BottomTab/home.png'),
      iconFilled: require('../../../assets/images/Icons/BottomTab/home-filled.png'),
      route: 'Dashboard'
    },
    {
      id: 'products',
      title: 'common.products',
      icon: require('../../../assets/images/Icons/BottomTab/products.png'),
      iconFilled: require('../../../assets/images/Icons/BottomTab/products-filled.png'),
      route: 'Products'
    },
    {
      id: 'customer',
      title: 'common.customer',
      icon: require('../../../assets/images/Icons/BottomTab/customer.png'),
      iconFilled: require('../../../assets/images/Icons/BottomTab/customer-filled.png'),
      route: ''
    },
    {
      id: 'more',
      title: 'common.more',
      icon: require('../../../assets/images/Icons/BottomTab/more.png'),
      iconFilled: require('../../../assets/images/Icons/BottomTab/more-filled.png'),
      route: 'More'
    }
  ];
  
  useEffect(() => {
    const tabIndex = tabItems.findIndex(item => item.id === activeTab);
    const toValue = tabIndex >= 0 ? tabIndex : 0;
    
    Animated.spring(slideAnim, {
      toValue: toValue * tabWidth,
      useNativeDriver: true,
      friction: 8,
      tension: 50
    }).start();
  }, [activeTab, tabWidth]);

  const handleTabPress = (tabName: string, route: string) => {
    onTabPress(tabName);
    
    if (route && route !== 'Dashboard') {
      navigation.navigate(route as any);
    }
  };

  return (
    <View style={styles.container}>
      <Animated.View 
        style={[
          styles.activeBackground,
          { transform: [{ translateX: slideAnim }], width: tabWidth * 0.9, left: tabWidth * 0.1 }
        ]} 
      />
      
      {tabItems.map((item) => (
        <TouchableOpacity 
          key={item.id}
          style={styles.tabItem} 
          onPress={() => handleTabPress(item.id, item.route)}
        >
          <View style={styles.tabContent}>
            <View style={[styles.iconContainer, activeTab === item.id && styles.activeIconContainer]}>
              <Image 
                source={activeTab === item.id ? item.iconFilled : item.icon} 
                style={[styles.tabIcon, activeTab === item.id && styles.activeIcon]} 
              />
            </View>
            <Text style={[styles.tabText, activeTab === item.id && styles.activeText]}>
              {t(item.title)}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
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
    fontWeight : FONT_WEIGHTS.semiBold
  }
});

export default BottomTabBar;