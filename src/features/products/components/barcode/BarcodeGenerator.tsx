// src/features/products/components/barcode/BarcodeGenerator.tsx

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONTS } from '../../../../assets/styles/globals';
import TextInputField from '../../../../components/common/TextInputField';
import productService from '../../services/product.service';
import { useTranslation } from 'react-i18next';
import BarcodeInputField from './BarcodeInputField';

interface BarcodeGeneratorProps {
  value: string;
  onValueChange: (text: string) => void;
  disabled?: boolean;
}

const BarcodeGenerator: React.FC<BarcodeGeneratorProps> = ({
  value,
  onValueChange,
  disabled = false,
}) => {
  const { t } = useTranslation();
  const [isEditable, setIsEditable] = useState(true);

  const handleGenerate = () => {
    const newBarcode = productService.generateTimestampBarcode();
    onValueChange(newBarcode);
    setIsEditable(true);
  };

  return (
    <View style={styles.container}>
      <BarcodeInputField
        label={t('product.barcode.label')}
        value={value}
        onChangeText={onValueChange}
        onGenerate={handleGenerate}
        disabled={disabled}
        generateText={value ? t('product.barcode.regenerate') : t('product.barcode.generate')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.darkGray,
    marginBottom: SPACING.xs,
    fontFamily: FONTS.medium,
  },
  inputContainer: {
    width: '100%',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.mediumGray,
  },
  inputField: {
    flex: 1,
    borderWidth: 0,
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  generateIcon: {
    width: 16,
    height: 16,
    marginRight: SPACING.xs,
  },
  generateText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
  },
  disabledButton: {
    opacity: 0.5,
  },
});

export default BarcodeGenerator;