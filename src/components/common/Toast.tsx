import React, { useEffect, useRef } from 'react';
import { View, Text, Image, StyleSheet, Platform, Animated } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, FONTS } from '../../assets/styles/globals';

type ToastProps = {
  message: string;
  type?: 'success' | 'error';
};

const Toast = ({ message, type = 'success' }: ToastProps) => {
  const slideAnim = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    const animationDelay = setTimeout(() => {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }, 300);
    
    return () => clearTimeout(animationDelay);
  }, [slideAnim]);

  return (
    <Animated.View 
      style={[
        styles.toastContainer, 
        { transform: [{ translateY: slideAnim }] }
      ]}
    >
      <View style={styles.toastContent}>
        <Image 
          source={type === 'success' 
            ? require('../../assets/images/Icons/check-circle.png')
            : require('../../assets/images/Icons/error-circle.png')
          }
          style={styles.icon}
        />
        <Text style={styles.message}>{message}</Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  toastContainer: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 25,
    alignSelf: 'center',
    zIndex: 1000,
    backgroundColor: COLORS.white,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: 8,
    elevation: 5,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    maxWidth: '35%',
  },
  toastContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: SPACING.sm,
  },
  message: {
    color: COLORS.black,
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
  },
});

export default Toast;