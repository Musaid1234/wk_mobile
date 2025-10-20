import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONTS, FONT_WEIGHTS } from '../../../../assets/styles/globals';

interface BarcodeInputFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  onGenerate: () => void;
  disabled?: boolean;
  generateText: string;
}

const BarcodeInputField: React.FC<BarcodeInputFieldProps> = ({
  label,
  value,
  onChangeText,
  onGenerate,
  disabled = false,
  generateText,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={[
        styles.inputWrapper,
        isFocused && styles.inputWrapperFocused,
        disabled && styles.inputWrapperDisabled
      ]}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          editable={!disabled}
        />
        <TouchableOpacity 
          style={[styles.generateButton, disabled && styles.generateButtonDisabled]} 
          onPress={onGenerate}
          disabled={disabled}
        >
          <Image 
            source={require('../../../../assets/images/AddItems/generate.png')} 
            style={styles.generateIcon} 
            resizeMode="contain"
          />
          <Text style={styles.generateText}>{generateText}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.darkGray,
    marginBottom: SPACING.xs,
    fontFamily: FONTS.medium,
    fontWeight: FONT_WEIGHTS.bold,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.lightGray,
  },
  inputWrapperFocused: {
    borderColor: COLORS.primary,
  },
  inputWrapperDisabled: {
    backgroundColor: COLORS.lightGray,
    opacity: 0.7,
  },
  input: {
    flex: 1,
    height: 50,
    paddingHorizontal: SPACING.md,
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.black,
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    height: '100%',
  },
  generateButtonDisabled: {
    opacity: 0.5,
  },
  generateIcon: {
    width: 16,
    height: 16,
    marginRight: SPACING.xs,
  },
  generateText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.xs,
    fontFamily: FONTS.medium,
  },
});

export default BarcodeInputField;