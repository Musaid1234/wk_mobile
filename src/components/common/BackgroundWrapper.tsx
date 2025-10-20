import React, { ReactNode } from 'react';
import { View, Image, StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../../assets/styles/globals';

interface BackgroundPatternProps {
  children: ReactNode;
}

const { width, height } = Dimensions.get('window');

/**
 * A simple tag that displays the background pattern image
 */
const BackgroundPattern: React.FC<BackgroundPatternProps> = ({ children }) => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/background/pattern.png')}
        style={styles.patternImage}
      />
      <View style={styles.contentContainer}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  patternImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width,
    height: height,
    resizeMode: 'repeat',
  },
  contentContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});

export default BackgroundPattern;