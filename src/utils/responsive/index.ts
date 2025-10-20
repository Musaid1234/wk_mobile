import { Dimensions, PixelRatio, Platform } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const DESIGN_WIDTH = 375;
const DESIGN_HEIGHT = 812;

const widthScale = SCREEN_WIDTH / DESIGN_WIDTH;
const heightScale = SCREEN_HEIGHT / DESIGN_HEIGHT;

export const wp = (dimension: number): number => {
  return PixelRatio.roundToNearestPixel(dimension * widthScale);
};

export const hp = (dimension: number): number => {
  return PixelRatio.roundToNearestPixel(dimension * heightScale);
};

export const sp = (size: number): number => {
  const scale = Math.min(widthScale, heightScale);
  return PixelRatio.roundToNearestPixel(size * scale);
};

export const horizontalScale = wp;
export const verticalScale = hp;
export const moderateScale = sp;

export const isSmallDevice = SCREEN_WIDTH < 375;
export const isMediumDevice = SCREEN_WIDTH >= 375 && SCREEN_WIDTH < 414;
export const isLargeDevice = SCREEN_WIDTH >= 414;
export const isTablet = SCREEN_WIDTH >= 768;

export const isPortrait = (): boolean => {
  return SCREEN_HEIGHT > SCREEN_WIDTH;
};

export const isLandscape = (): boolean => {
  return SCREEN_WIDTH > SCREEN_HEIGHT;
};

export const addDimensionsListener = (callback: () => void): (() => void) => {
  const subscription = Dimensions.addEventListener('change', callback);
  return () => subscription.remove();
};

export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';

export const getStatusBarHeight = (): number => {
  return Platform.OS === 'ios' ? 20 : 0;
};