// src/features/products/components/description/DescriptionComponent.tsx

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONTS } from '../../../../assets/styles/globals';
import TextInputField from '../../../../components/common/TextInputField';
import { useTranslation } from 'react-i18next';

interface DescriptionComponentProps {
  value: string;
  onValueChange: (text: string) => void;
  onGenerateAI: () => void;
  disabled?: boolean;
}

const DescriptionComponent: React.FC<DescriptionComponentProps> = ({
  value,
  onValueChange,
  onGenerateAI,
  disabled = false,
}) => {
  const {t} = useTranslation();
  return (

    <View style={styles.container}>
      <TextInputField
        label={t('product.description')}
        value={value}
        onChangeText={onValueChange}
        multiline={true}
        numberOfLines={4}
        // @ts-ignore
        disabled={disabled}
      />
      
      <TouchableOpacity 
        style={[styles.generateButton, disabled && styles.disabledButton]} 
        onPress={onGenerateAI}
        disabled={disabled}
      >
        <Image 
          source={require('../../../../assets/images/AddItems/shine.png')} 
          style={styles.generateIcon} 
          resizeMode="contain"
        />
        <Text style={styles.generateText}>{t('product.generateUsingAI')}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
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

export default DescriptionComponent;