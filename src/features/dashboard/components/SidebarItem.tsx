import React, { useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  TouchableOpacity,
  Animated
} from 'react-native';
import { COLORS, SPACING, FONTS, FONT_SIZES } from '../../../assets/styles/globals';

interface SidebarItemProps {
  title: string;
  icon: any;
  hasChildren?: boolean;
  isExpanded?: boolean;
  isActive?: boolean;
  onPress: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ 
  title, 
  icon, 
  hasChildren = false, 
  isExpanded = false,
  isActive = false,
  onPress 
}) => {
  const rotateAnimation = useRef(new Animated.Value(isExpanded ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(rotateAnimation, {
      toValue: isExpanded ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isExpanded]);

  const rotateInterpolate = rotateAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg']
  });

  return (
    <TouchableOpacity 
      style={[styles.sidebarItem, isActive && styles.activeSidebarItem]} 
      onPress={onPress}
    >
      <View style={styles.sidebarItemContent}>
        <Image 
          source={icon} 
          style={[
            styles.sidebarItemIcon, 
            isActive && styles.activeSidebarItemIcon
          ]} 
        />
        <Text 
          style={[
            styles.sidebarItemText, 
            isActive && styles.activeSidebarItemText
          ]}
        >
          {title}
        </Text>
      </View>
      {hasChildren && (
        <Animated.Image 
          source={require('../../../assets/images/Icons/Group.png')} 
          style={[
            styles.arrowIcon,
            { transform: [{ rotate: rotateInterpolate }] },
            isActive && styles.activeSidebarItemIcon
          ]} 
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  sidebarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
    marginHorizontal: SPACING.sm,
    borderRadius: 10,
  },
  activeSidebarItem: {
    backgroundColor: 'rgba(79, 109, 255, 0.1)',
  },
  sidebarItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 5,
  },
  sidebarItemIcon: {
    width: 24,
    height: 24,
    marginRight: SPACING.md,
    tintColor: COLORS.black,
    resizeMode: 'contain',
  },
  activeSidebarItemIcon: {
    tintColor: COLORS.primary,
  },
  sidebarItemText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.black,
    fontFamily: FONTS.medium,
  },
  activeSidebarItemText: {
    color: COLORS.primary,
    fontFamily: FONTS.bold,
  },
  arrowIcon: {
    width: 10,
    height: 10,
    tintColor: COLORS.black,
  }
});

export default SidebarItem;