import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
  Dimensions,
  TextInput,
  ScrollView,
  Platform,
  TouchableWithoutFeedback,
  ActivityIndicator,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/main';
import {
  COLORS,
  FONT_SIZES,
  SPACING,
  BORDER_RADIUS,
  FONT_WEIGHTS,
  FONTS,
} from '../../../assets/styles/globals';
import Header from '../../../components/common/Header';
import OnboardingCarousel from '../components/OnboardingCarousal';
import { countryPhone } from '../constants/countryData';
import CountryPickerDropdown from '../components/CountryPickerDropdown';
import { commonStyles } from '../../../assets/styles/components';
import { useAuth } from '../hooks/useAuth';
import { Alert } from 'react-native';

const { width, height } = Dimensions.get('window');

type NavigationProps = NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;
type OnboardingRouteProp = RouteProp<RootStackParamList, 'Onboarding'>;

const OnboardingScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProps>();
  const [isValidNumber, setIsValidNumber] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const { error, requestOTP } = useAuth( )
  const [loading, setLoading] = useState(false);
  const route = useRoute<OnboardingRouteProp>();
  const initialPhoneNumber = route.params?.phoneNumber || '';
  const initialCountryCode = route.params?.countryCode || '';
  const initialCountry = initialCountryCode 
    ? countryPhone.find(country => country.dial_code === initialCountryCode) || countryPhone[0]
    : countryPhone[0];

  const [phoneNumber, setPhoneNumber] = useState(initialPhoneNumber);
  const [selectedCountry, setSelectedCountry] = useState(initialCountry);


    const handlePhoneNumberChange = (text: string) => {
      const cleanNumber = text.replace(/[^0-9]/g, '');
      if (cleanNumber.length <= selectedCountry.number_length) {
        setPhoneNumber(cleanNumber);
        setIsValidNumber(cleanNumber.length === selectedCountry.number_length);
      }
    };

  const handleGetOTP = async () => {
    try {
      setLoading(true);
      const response = await requestOTP({
        phone: phoneNumber.trim(),
        countryCode: selectedCountry.dial_code.trim()
      });
      
      if (response.success) {
        navigation.navigate('OTPVerification', { 
          phoneNumber: phoneNumber.trim(),
          countryCode: selectedCountry.dial_code.trim(),
          resendTimer: response.data.timer
        });
      } else {
        Alert.alert('Error', response.message || 'Failed to send OTP');
      }
    } catch (err: any) {
      if (err.message === 'Authenticate') {
        Alert.alert('Session Expired', 'Please try again');
      } else {
        Alert.alert('Error', err.message || 'Failed to send OTP');
      }
    } finally {
      setLoading(false);
    }
  };

  // com.titandeploy.apps.wakandabooks

  useEffect(() => {
    if (initialPhoneNumber) {
      setIsValidNumber(initialPhoneNumber.length === selectedCountry.number_length);
    }
  }, [initialPhoneNumber, selectedCountry]);

  return (
    <View style={styles.mainContainer}>
      <Image
        source={require('../../../assets/images/background/pattern.png')}
        style={commonStyles.backgroundPattern}
      />
      <TouchableWithoutFeedback>
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
          <Header showLanguageToggle={true} />

          <OnboardingCarousel autoPlayInterval={5000} />

          <View style={styles.phoneSection}>
            <View style={styles.inputContainer}>
              <CountryPickerDropdown
                selectedCountry={selectedCountry}
                countries={countryPhone}
                onSelectCountry={setSelectedCountry}
              />

              <TextInput
                style={[
                  styles.phoneInput,
                  isFocused && { borderColor: COLORS.primaryLight }
                ]}
                placeholder={`${selectedCountry.number_length} Digit Mobile Number`}
                placeholderTextColor="#B0B0B0"
                value={phoneNumber}
                onChangeText={handlePhoneNumberChange}
                keyboardType="number-pad"
                maxLength={selectedCountry.number_length}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                testID="phone-input"
              />
            </View>

            <Text style={styles.otpMessage}>{t('auth.otpMessage')}</Text>

            {isValidNumber && (
              <TouchableOpacity
                style={[styles.otpButton, loading && styles.otpButtonDisabled]}
                onPress={handleGetOTP}
                disabled={loading}
                testID="get-otp-button"
                >
                  {loading ? (
                    <ActivityIndicator color={COLORS.white} size="small" />
                  ) : (
                    <Text style={[styles.otpButtonText, loading && styles.otpButtonTextDisabled]}>{t('auth.getOTP')}</Text>
                  )}
              </TouchableOpacity>
            )}
            {error && (
          <Text style={styles.errorText}>{error}</Text>
            )}

            <TouchableOpacity style={styles.gmailButton}>
              <Image
                source={require('../../../assets/images/Logo/gmail-logo.png')}
                style={styles.gmailLogo}
                resizeMode="contain"
              />
              <Text style={styles.gmailButtonText}>{t('auth.loginWithEmail')}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 50 : 35,
  },
  contentContainer: {
    paddingBottom: SPACING.xxl,
  },
  animatedContainer: {
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    width: width,
  },
  onboardingImage: {
    width: width * 0.6,
    height: width * 0.6,
    marginVertical: SPACING.lg,
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: SPACING.sm,
    fontFamily: FONTS.medium,
  },
  description: {
    fontSize: FONT_SIZES.md,
    color: COLORS.darkGray,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    lineHeight: FONT_SIZES.md * 1.5,
    fontFamily: FONTS.medium,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: SPACING.md,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: COLORS.primary,
  },
  inactiveDot: {
    backgroundColor: COLORS.mediumGray,
  },
  divider: {
    height: 4,
    width: '100%',
    backgroundColor: COLORS.primary,
    marginVertical: SPACING.md,
  },
  phoneSection: {
    paddingHorizontal: SPACING.md,
    marginTop: SPACING.md,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
    position: 'relative',
  },
  phoneInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: FONT_SIZES.md,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.mediumGray,
    fontFamily: FONTS.medium,
  },
  otpMessage: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.darkGray,
    marginTop: SPACING.xs,
    marginBottom: SPACING.md,
    fontFamily: FONTS.medium,
  },
  otpButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  otpButtonDisabled: {
    backgroundColor: COLORS.mediumGray,
  },
  otpButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    fontFamily: FONTS.bold,
  },
  otpButtonTextDisabled: {
    color: COLORS.lightGray,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING.md,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.mediumGray,
  },
  dividerText: {
    paddingHorizontal: SPACING.md,
    color: COLORS.darkGray,
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
  },
  gmailButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.mediumGray,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.white100,
    marginTop: SPACING.xs,
  },
  gmailLogo: {
    width: 24,
    height: 24,
    marginRight: SPACING.sm,
  },
  gmailButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.black,
    fontFamily: FONTS.medium,
  },
  errorText: {
    color: COLORS.error,
    fontSize: FONT_SIZES.sm,
    textAlign: 'center',
    marginBottom: SPACING.sm,
    fontFamily: FONTS.medium,
  },
});

export default OnboardingScreen;