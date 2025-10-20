import { Dimensions, StyleSheet } from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONT_WEIGHTS } from './globals';

const { width, height } = Dimensions.get('window');


export const commonStyles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  logo: {
    width: 150,
    height: 40,
  },
  chevronIcon: {
    width: 12,
    height: 12,
    marginLeft: 10,
  },
  languageToggle: {
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: COLORS.lightGray
  },
  languageToggleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  languageText: {
    color: COLORS.darkGray,
    fontWeight: FONT_WEIGHTS.semiBold,
  },
  globalIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  languagePickerDropdown: {
    position: 'absolute',
    top: 80,
    right: SPACING.md,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.mediumGray,
    borderRadius: BORDER_RADIUS.sm,
    zIndex: 1000,
    width: 80,
  },
  languageItem: {
    padding: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  languageItemText: {
    fontSize: FONT_SIZES.md,
    textAlign: 'center',
  },
  arrowIcon: {
    fontSize: FONT_SIZES.sm,
    marginLeft: SPACING.sm,
    marginBottom: 1,
    color: COLORS.darkGray,
  },
  backgroundPattern: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: width,
      height: height,
      resizeMode: 'cover',
  },
});