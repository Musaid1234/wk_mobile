import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONT_WEIGHTS, FONTS } from '../../../assets/styles/globals';
import { BusinessFormData } from '../types/company.types';

type CompanyLocationStepProps = {
  businessData: BusinessFormData;
  updateBusinessData: (data: Partial<BusinessFormData>) => void;
  onSubmit: () => void;
  loading?: boolean;
};

const CompanyLocationStep = ({ 
  businessData, 
  updateBusinessData, 
  onSubmit,
  loading = false
}: CompanyLocationStepProps) => {
  const { t } = useTranslation();
  const [location, setLocation] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (location: string) => {
    updateBusinessData({ location });
  };

  return (
        <View style={styles.content}>
      <Image
        source={require('../../../assets/images/CreateBusinessScreen/companylocation.png')}
        style={[styles.image, { width: 238, height: 238 }]}
      />
      <View style={styles.textContainer}>
        <Text style={styles.helpText}>{t('createBusiness.helpText')}</Text>
        <Text style={styles.label}>{t('createBusiness.companyLocationLabel')}</Text>
      </View>
      <TextInput
        value={businessData.location}
        onChangeText={handleChange}
        style={[styles.input, isFocused && styles.inputFocused]}
        placeholder={t('createBusiness.locationPlaceholder')}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        autoFocus
      />
      <TouchableOpacity
        style={[
          styles.button, 
          (!businessData.location.trim() || loading) && styles.buttonDisabled
        ]}
        disabled={!businessData.location.trim() || loading}
        onPress={onSubmit}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color={COLORS.white} />
          </View>
        ) : (
          <Text style={styles.buttonText}>{t('common.createBusiness')}</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  image: {
    resizeMode: 'contain',
    marginVertical: SPACING.xxl,
  },
  textContainer: {
    alignSelf: 'flex-start',
    marginBottom: SPACING.md,
    marginTop: SPACING.md,
    fontFamily: FONTS.poppins
  },
  helpText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.black,
    marginBottom: SPACING.sm,
    fontFamily: FONTS.regular,
  },
  label: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.primary,
    fontWeight: FONT_WEIGHTS.semiBold,
    fontFamily: FONTS.poppins,
    marginBottom: SPACING.sm,
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: COLORS.white100,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.md,
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    marginBottom: SPACING.md,
    backgroundColor: COLORS.lightGray,
  },
  inputFocused: {
    borderColor: COLORS.primaryLight,
    backgroundColor: COLORS.lightGray,
  },
  button: {
    width: '100%',
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: COLORS.primaryLight,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  }
});

export default CompanyLocationStep;