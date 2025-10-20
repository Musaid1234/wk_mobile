import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/main';
import {
  COLORS,
  FONT_SIZES,
  SPACING,
  BORDER_RADIUS,
  FONT_WEIGHTS,
} from '../../../assets/styles/globals';
import Header from '../../../components/common/Header';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { commonStyles } from '../../../assets/styles/components';
import { Alert } from 'react-native';
import Toast from '../../../components/common/Toast';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import { useAuth } from '../hooks/useAuth';

const CELL_COUNT = 6;

type NavigationProps = NativeStackNavigationProp<RootStackParamList, 'OTPVerification'>;
type OTPVerificationRouteProp = RouteProp<RootStackParamList, 'OTPVerification'>;

const OTPVerificationScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProps>();
  const route = useRoute<OTPVerificationRouteProp>();
  const { phoneNumber, resendTimer: timer } = route.params;
  const { loading, error, verifyOTP, requestOTP, authenticate } = useAuth()

  const [value, setValue] = useState('');
  const [isOtpError, setIsOtpError] = useState(false);
  const [showOtpSentToast, setShowOtpSentToast] = useState(true);
  const [verificationInProgress, setVerificationInProgress] = useState(false);
  const [resendTimer, setResendTimer] = useState(timer);

  useEffect(() => {
    if (resendTimer > 0) {
      const timerInterval = setInterval(() => {
        setResendTimer(prevTime => prevTime - 1);
      }, 1000);
      return () => clearInterval(timerInterval);
    }
  }, [resendTimer]);

  useEffect(() => {
    if (showOtpSentToast) {
      const timer = setTimeout(() => {
        setShowOtpSentToast(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showOtpSentToast]);

  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

  const handleOTPChange = (text: string) => {
    const cleanNumber = text.replace(/[^0-9]/g, '');
    if (cleanNumber.length <= CELL_COUNT) {
      setValue(cleanNumber);
    }
  };

  const confirmOtp = async () => {
    if (verificationInProgress || value.length !== CELL_COUNT) return;

    try {
      setVerificationInProgress(true);

      const response = await verifyOTP({
        phone: phoneNumber,
        countryCode: route.params.countryCode,
        code: value,
      });

      if (response.success) {
        if (response.userCompanies?.length === 1) {
            authenticate();
        } else if (response.userCompanies && response.userCompanies.length > 0) {
          navigation.reset({
            index: 0,
            routes: [{ name: 'CompanySelection', params: { 
              phoneNumber,
              countryCode: route.params.countryCode 
            } }],
          });
        } else {
          navigation.reset({
            index: 0,
            routes: [{ name: 'CreateBusiness' }],
          });
        }
      } else {
        setIsOtpError(true);
        setValue('');
      }
    } catch (err) {
      setIsOtpError(true);
      setValue('')
    } finally {
      setVerificationInProgress(false);
    }
  };

  const resendOtp = async () => {
    if (resendTimer > 0) return;

    try {
      const { countryCode } = route.params;
      const response = await requestOTP({
        phone: phoneNumber,
        countryCode: countryCode,
      });

      if (response.success) {
        setShowOtpSentToast(true);
        setValue('');
        setIsOtpError(false);
        setResendTimer(60);
      } else {
        Alert.alert('Error', response.message || 'Failed to send OTP');
      }
    } catch (err) {
      if (err instanceof Error && err.message.includes('Authenticate')) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Onboarding' }],
        });
      } else {
        Alert.alert('Error', error || 'Failed to send OTP');
      }
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Image
        source={require('../../../assets/images/background/pattern.png')}
        style={commonStyles.backgroundPattern}
      />
      <Header showLanguageToggle={true} />

      {showOtpSentToast && <Toast message={t('auth.otpSent')} type="success" />}

      <View style={styles.mainContent}>
        <Image
          source={require('../../../assets/images/OTPSendScreen/verification.png')}
          style={styles.verificationImage}
          resizeMode="contain"
        />

        <CodeField
          ref={ref}
          {...props}
          value={value}
          cellCount={CELL_COUNT}
          onChangeText={handleOTPChange}
          rootStyle={styles.otpInputContainer}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          renderCell={({ index, symbol, isFocused }) => (
            <View
              key={index}
              style={[
                styles.otpInput,
                (symbol || isFocused) && styles.otpInputFilled,
                isOtpError && styles.otpInputError,
                index > value.length && styles.otpInputInactive,
              ]}
              onLayout={getCellOnLayoutHandler(index)}>
              <Text style={styles.otpInputText}>
                {symbol || (isFocused ? <Cursor /> : null)}
              </Text>
            </View>
          )}
        />

        <View style={styles.otpInfoRow}>
          <Text style={styles.otpSentInfoText}>
            {t('auth.otpSentTo')} <Text style={styles.phoneNumberText}>{phoneNumber}</Text>{' '}
            <Text style={styles.editButton} onPress={() => navigation.navigate('Onboarding', {
      phoneNumber: phoneNumber,
      countryCode: route.params.countryCode
    })}>
              {'Edit'}
            </Text>
          </Text>
          <TouchableOpacity onPress={resendOtp} disabled={resendTimer > 0}>
            <Text
              style={[styles.resendText, resendTimer > 0 ? { color: COLORS.primaryLight } : null]}>
              {resendTimer > 0 ? `${t('auth.resendIn')} ${resendTimer}s` : t('auth.resendNow')}
            </Text>
          </TouchableOpacity>
        </View>

        {isOtpError && (
          <View style={styles.errorContainer}>
            <Image
              source={require('../../../assets/images/Icons/error-circle.png')}
              style={styles.errorIcon}
            />
            <Text style={styles.errorText}>{t('auth.invalidOTP')}</Text>
          </View>
        )}

        <TouchableOpacity
          style={[styles.confirmButton, (value.length !== CELL_COUNT || loading) && styles.confirmButtonDisabled]}
          disabled={value.length !== CELL_COUNT || loading}
          onPress={confirmOtp}>
          {loading ? (
            <ActivityIndicator color={COLORS.white} size="small" />
          ) : (
            <Text style={styles.confirmButtonText}>{t('auth.confirmOTP')}</Text>
          )}
        </TouchableOpacity>

        <View style={styles.bottomContainer}>
          <Text style={styles.termsText}>{t('auth.termsAgreement')}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingTop: Platform.OS === 'ios' ? 50 : 35,
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: SPACING.xxl,
  },
  otpSentText: {
    color: COLORS.black,
    fontSize: FONT_SIZES.sm,
    flex: 1,
  },
  dismissToastText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    marginLeft: SPACING.sm,
  },
  mainContent: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: SPACING.xs,
    paddingTop: SPACING.xl,
    justifyContent: 'space-between',
  },
  verificationImage: {
    width: wp('50%'),
    height: hp('25%'),
    marginBottom: SPACING.xl,
  },
  otpSentInfoContainer: {
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.md,
  },
  phoneNumberText: {
    fontWeight: FONT_WEIGHTS.semiBold,
    color: COLORS.darkGray,
  },
  editText: {
    color: COLORS.primary,
    textDecorationLine: 'underline',
  },
  otpInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  otpInput: {
    width: wp('11%'),
    height: wp('11%'),
    borderWidth: 1,
    borderColor: COLORS.mediumGray,
    borderRadius: BORDER_RADIUS.sm,
    textAlign: 'center',
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.black,
    backgroundColor: COLORS.white,
  },
  otpInputFilled: {
    borderColor: '#BBD0FE',
    backgroundColor: COLORS.white,
  },
  otpInputError: {
    borderColor: COLORS.error,
  },
  errorText: {
    color: COLORS.error,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
  },
  confirmButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
    width: '92%',
    marginTop: SPACING.md,
    elevation: 2,
  },
  confirmButtonDisabled: {
    backgroundColor: COLORS.primaryLight,
  },
  confirmButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
  },
  resendContainer: {
    marginTop: SPACING.md,
  },
  resendText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.semiBold,
    textDecorationLine: 'underline',
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
  },
  errorIcon: {
    width: 20,
    height: 20,
    marginRight: SPACING.xs,
  },
  bottomContainer: {
    width: '100%',
    marginTop: 'auto',
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
  },
  termsText: {
    color: COLORS.darkGray,
    fontSize: FONT_SIZES.xs,
    textAlign: 'center',
  },
  otpSentToast: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 25,
    alignSelf: 'center',
    zIndex: 1000,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    elevation: 5,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    maxWidth: '35%',
  },
  otpSentContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  otpSentIcon: {
    width: 20,
    height: 20,
    marginRight: SPACING.sm,
  },
  otpInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginTop: SPACING.xs,
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.md,
  },
  otpSentInfoText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.darkGray,
  },
  otpInputInactive: {
    backgroundColor: COLORS.lightGray,
    borderColor: COLORS.mediumGray,
  },
  editButton: {
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.primary,
  },
  otpInputText: {
    fontSize: FONT_SIZES.lg, // Increased font size
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.black,
    textAlign: 'center',
    paddingTop: 5,
    width: '100%',
    height: '100%',
  },
});

export default OTPVerificationScreen;
