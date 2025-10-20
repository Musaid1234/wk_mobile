import React from 'react';
import { Image, StyleSheet, Dimensions, ImageSourcePropType } from 'react-native';

interface PatternBackgroundProps {
  source?: ImageSourcePropType;
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'repeat' | 'center';
  opacity?: number;
  tintColor?: string;
}

const { width, height } = Dimensions.get('window');

const PatternBackground: React.FC<PatternBackgroundProps> = ({
  source = require('../../assets/images/Onboarding/pattern.png')
}) => {
  return (
    <Image
      source={source}
      style={[
        styles.backgroundPattern
      ]}
    />
  );
};

const styles = StyleSheet.create({
  backgroundPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width,
    height: height,
    zIndex: -1,
  },
});

export default PatternBackground;