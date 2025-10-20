import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Image, Animated, Dimensions, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { COLORS, FONT_SIZES, SPACING, FONT_WEIGHTS, FONTS } from '../../../assets/styles/globals';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const { width } = Dimensions.get('window');

type OnboardingItem = {
  image: any;
  title: string;
  description: string;
};

interface OnboardingCarouselProps {
  autoPlayInterval?: number;
}

const OnboardingCarousel: React.FC<OnboardingCarouselProps> = ({ 
  autoPlayInterval = 5000 
}) => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  const onboardingData: OnboardingItem[] = [
    {
      image: require('../../../assets/images/Onboarding/animation-1.png'),
      title: t('onboarding.synchronization.title'),
      description: t('onboarding.synchronization.description'),
    },
    {
      image: require('../../../assets/images/Onboarding/animation-2.png'),
      title: t('onboarding.invoice.title'),
      description: t('onboarding.invoice.description'),
    },
    {
      image: require('../../../assets/images/Onboarding/animation-3.png'),
      title: t('onboarding.purchase.title'),
      description: t('onboarding.purchase.description'),
    },
  ];

  const animateScreenChange = (newIndex: number) => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: -newIndex * width,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setCurrentIndex(newIndex);
      fadeAnim.setValue(0);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % onboardingData.length;
      setCurrentIndex(nextIndex);
      animateScreenChange(nextIndex);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [currentIndex, autoPlayInterval]);

  const renderColoredTitle = (title: string) => {
    const [firstWord, ...restWords] = title.split(' ');
    return (
      <Text style={styles.titleContainer}>
        <Text style={[styles.title, { color: COLORS.black }]}>{firstWord} </Text>
        <Text style={[styles.titleblue, { color: COLORS.primary }]}>{restWords.join(' ')}</Text>
      </Text>
    );
  };

  return (
    <View style={styles.carouselContainer}>
      <Animated.View 
        style={[
          styles.carousel,
          {
            transform: [{ translateX: slideAnim }],
            opacity: fadeAnim,
          }
        ]}
      >
        {onboardingData.map((item, index) => (
          <View key={index} style={styles.slide}>
            <Image
              source={item.image}
              style={styles.onboardingImage}
              resizeMode="contain"
            />
            {renderColoredTitle(item.title)}
            <Text style={styles.description}>"{item.description}"</Text>
          </View>
        ))}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  carouselContainer: {
    width,
    overflow: 'hidden',
  },
  carousel: {
    flexDirection: 'row',
    width: width * 3,
  },
  slide: {
    width,
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
  },
  onboardingImage: {
    width: hp('60%'),
    height: wp('60%'),
    marginVertical: SPACING.lg,
  },
  titleContainer: {
    textAlign: 'center',
    marginBottom: SPACING.sm,
    fontFamily: FONTS.medium,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: FONT_WEIGHTS.semiBold,
    fontFamily: FONTS.medium,
  },
  titleblue: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: FONT_WEIGHTS.extrabold,
    fontFamily: FONTS.medium,
  },
  description: {
    fontSize: FONT_SIZES.md,
    color: COLORS.darkGray,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    lineHeight: FONT_SIZES.md * 1.5,
    fontFamily: FONTS.medium,
    marginHorizontal: 30,
  },
});

export default OnboardingCarousel;