import { wp, sp } from '../../utils/responsive/index';

export const COLORS = {
  primary: '#0D6EFD',
  primaryLight: '#80B4FF',
  primaryDark: '#4C1D95',
  primary100 : '#E7EFFF',
  
  secondary: '#FC5100',
  secondaryLight: '#FC510080',
  secondaryDark: '#047857',
  seconday100 : '#FC510033',
  
  white: '#FFFFFF',
  white100: '#F9FAFB',
  lightGray: '#F3F4F6',
  mediumGray: '#D1D5DB',
  darkGray: '#606770',
  black: '#111827',
  
  
  background: '#FFFFFF',
  card: '#F9FAFB',
  text: '#111827',
  border: '#E5E7EB',
  
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
};

export const SPACING = {
  xs: wp(4),
  sm: wp(8),
  md: wp(16),
  lg: wp(24),
  xl: wp(32),
  xxl: wp(48),
};

export const FONTS = {
  regular: 'Roboto-Regular',
  medium: 'Roboto-Medium',
  bold: 'Roboto-Bold',
  light: 'Roboto-Light',
  poppins: 'Poppins-Regular',
};

export const FONT_SIZES = {
  xs: sp(12),
  sm: sp(14),
  md: sp(16),
  lg: sp(18),
  xl: sp(20),
  xxl: sp(24),
  xxxl: sp(32),
};

export const FONT_WEIGHTS = {
  regular: '400' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};

export const BORDER_RADIUS = {
  xs: wp(4),
  sm: wp(8),
  md: wp(12),
  lg: wp(16),
  xl: wp(24),
  full: 9999,
};

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
};