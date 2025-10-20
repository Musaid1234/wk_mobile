import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONT_WEIGHTS, FONTS } from '../../../assets/styles/globals';
import { BusinessFormData } from '../types/company.types';

type CompanyNameStepProps = {
  businessData: BusinessFormData;
  updateBusinessData: (data: Partial<BusinessFormData>) => void;
  onNext: () => void;
  loading?: boolean;
};

const CompanyNameStep = ({ 
  businessData, 
  updateBusinessData, 
  onNext,
  loading = false 
}: CompanyNameStepProps) => {
  const { t } = useTranslation();
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (name: string) => {
    updateBusinessData({ name });
  };

  const handleNext = () => {
    if (businessData.name.trim().length > 0) {
      onNext();
    }
  };

  return (
    <View style={styles.content}>
      <Image
        source={require('../../../assets/images/CreateBusinessScreen/companyname.png')}
        style={styles.image}
      />
      <View style={styles.textContainer}>
        <Text style={styles.helpText}>{t('createBusiness.helpText')}</Text>
        <Text style={styles.label}>{t('createBusiness.companyNameLabel')}</Text>
      </View>
      <TextInput
        value={businessData.name}
        onChangeText={handleChange}
        style={[styles.input, isFocused && styles.inputFocused]}
        placeholder={t('createBusiness.companyNamePlaceholder')}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        autoFocus
      />
      <TouchableOpacity
        style={[
          styles.button, 
          (!businessData.name.trim() || loading) && styles.buttonDisabled
        ]}
        disabled={!businessData.name.trim() || loading}
        onPress={handleNext}>
        <Text style={styles.buttonText}>
          {loading ? t('common.loading') : t('common.continue')}
        </Text>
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
        width: 250,
        height: 250,
        resizeMode: 'contain',
        marginVertical: SPACING.xxl,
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
        fontWeight : FONT_WEIGHTS.semiBold,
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
        backgroundColor : COLORS.lightGray,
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
      textContainer: {
        alignSelf: 'flex-start',
        marginBottom: SPACING.md,
        marginTop: SPACING.md,
        fontFamily: FONTS.poppins
      },

});

export default CompanyNameStep;