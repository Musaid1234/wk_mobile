// src/features/products/components/common/DatePicker.tsx

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Modal, Platform } from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONTS, FONT_WEIGHTS } from '../../../../assets/styles/globals';
import DateTimePicker from '@react-native-community/datetimepicker';

interface DatePickerProps {
  label: string;
  value: string;
  onDateChange: (date: string) => void;
  required?: boolean;
  disabled?: boolean;
}

const DatePicker: React.FC<DatePickerProps> = ({
  label,
  value,
  onDateChange,
  required = false,
  disabled = false,
}) => {
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleDateSelect = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate && event.type !== 'dismissed') {
      const formattedDate = selectedDate.toISOString().split('T')[0];
      onDateChange(formattedDate);
    }
  };

  const formattedDisplayDate = value 
    ? new Date(value).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : '';


  return (
<View style={styles.container}>
      <Text style={styles.label}>
        {label} {required && <Text style={styles.required}>*</Text>}
      </Text>
      
      <TouchableOpacity
        style={[styles.datePickerButton, disabled && styles.disabled]}
        onPress={() => !disabled && setShowDatePicker(true)}
        disabled={disabled}
      >
        <Text style={[styles.dateText, !value && styles.placeholderText]}>
          {formattedDisplayDate || 'Select date'}
        </Text>
        <Image 
          source={require('../../../../assets/images/AddItems/calendar.png')} 
          style={styles.calendarIcon} 
          resizeMode="contain"
        />
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={value ? new Date(value) : new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateSelect}
          style={styles.dateTimePicker}
        />
      )}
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
    fontWeight: FONT_WEIGHTS.bold
  },
  required: {
    color: COLORS.error,
  },
  datePickerButton: {
    height: 50,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
  },
  disabled: {
    backgroundColor: COLORS.lightGray,
    opacity: 0.7,
  },
  dateText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.black,
  },
  placeholderText: {
    color: COLORS.darkGray,
  },
  calendarIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.darkGray,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: 320,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    alignItems: 'center',
  },
  calendarText: {
    fontFamily: FONTS.regular,
    color: COLORS.black,
  },
  modalTitle: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.medium,
    color: COLORS.black,
    marginBottom: SPACING.lg,
    textAlign: 'center',
  },
  dateTimePicker: {
    backgroundColor: COLORS.white,
  },
  todayButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  todayButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
  },
  cancelButton: {
    backgroundColor: COLORS.lightGray,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: COLORS.black,
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
  }
});

export default DatePicker;