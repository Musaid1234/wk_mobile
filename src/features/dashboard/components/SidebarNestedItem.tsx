import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity
} from 'react-native';
import { COLORS, SPACING, FONTS, FONT_SIZES } from '../../../assets/styles/globals';

interface SidebarNestedItemProps {
  title: string;
  isActive?: boolean;
  onPress: () => void;
}

const SidebarNestedItem: React.FC<SidebarNestedItemProps> = ({ 
  title, 
  isActive = false, 
  onPress 
}) => {
  return (
    <TouchableOpacity 
      style={[styles.nestedItem, isActive && styles.activeNestedItem]} 
      onPress={onPress}
    >
      <View style={[styles.activeDot, isActive && styles.activeActiveDot]} />
      <Text style={[styles.nestedItemText, isActive && styles.activeNestedItemText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  nestedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
  },
  activeNestedItem: {},
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: COLORS.mediumGray,
    marginRight: SPACING.md,
  },
  activeActiveDot: {
    backgroundColor: COLORS.primary,
  },
  activeNestedItemText: {
    color: COLORS.primary,
    fontFamily: FONTS.bold,
  },
  nestedItemText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.darkGray,
    fontFamily: FONTS.medium,
  }
});

export default SidebarNestedItem;