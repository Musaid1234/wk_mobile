// src/features/products/components/sections/BasicInformationSection.tsx

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONTS } from '../../../../assets/styles/globals';
import TextInputField from '../../../../components/common/TextInputField';
import UnitSelector from '../units/UnitSelector';
import BarcodeGenerator from '../barcode/BarcodeGenerator';
import { Unit } from '../../types/product.types';
import { useTranslation } from 'react-i18next';

interface BasicInformationSectionProps {
  productType: 'product' | 'service';
  setProductType: (type: 'product' | 'service') => void;
  productName: string;
  setProductName: (name: string) => void;
  barcode: string;
  setBarcode: (barcode: string) => void;
  sellingPrice: string;
  setSellingPrice: (price: string) => void;
  selectedUnit: Unit | null;
  onUnitSelect: (unit: Unit) => void;
  alternativeUnits: Array<{
    primary_unit_id: string;
    alternative_unit_id: string;
    alternative_unit_name: string;
    alternative_unit_symbol: string;
    conversion_rate: string;
  }>;
  onAlternativeUnitAdd: (alternativeUnit: {
    primary_unit_id: string;
    alternative_unit_id: string;
    alternative_unit_name: string;
    alternative_unit_symbol: string;
    origin_unit_id?: string;
    conversion_rate: string;
    destination_unit_id?: string;
  }) => void;
  onAlternativeUnitRemove: (alternativeUnitId: string) => void;
  errors: {
    productName?: string;
    sellingPrice?: string;
    unit?: string;
  };
}

const BasicInformationSection: React.FC<BasicInformationSectionProps> = ({
  productType,
  setProductType,
  productName,
  setProductName,
  barcode,
  setBarcode,
  sellingPrice,
  setSellingPrice,
  selectedUnit,
  onUnitSelect,
  alternativeUnits,
  onAlternativeUnitAdd,
  onAlternativeUnitRemove,
  errors
}) => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>{t('product.basicItemDetails')}</Text>
      
      <View style={styles.typeContainer}>
      <Text style={styles.typeLabel}>{t('product.type.label')}</Text>
        <View style={styles.radioGroup}>
          <TouchableOpacity 
            style={styles.radioOption} 
            onPress={() => setProductType('product')}
          >
            <View style={styles.radioButton}>
              {productType === 'product' && <View style={styles.radioButtonSelected} />}
            </View>
            <Text style={styles.radioText}>{t('product.type.product')}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.radioOption} 
            onPress={() => setProductType('service')}
          >
            <View style={styles.radioButton}>
              {productType === 'service' && <View style={styles.radioButtonSelected} />}
            </View>
            <Text style={styles.radioText}>{t('product.type.service')}</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <TextInputField
        label={t('product.productName')}
        value={productName}
        onChangeText={setProductName}
        placeholder={t('product.productNamePlaceholder')}
        required={true}
        error={errors.productName}
      />
      
      <UnitSelector
        selectedUnit={selectedUnit}
        onUnitSelect={onUnitSelect}
        alternativeUnits={alternativeUnits}
        onAlternativeUnitAdd={onAlternativeUnitAdd}
        onAlternativeUnitRemove={onAlternativeUnitRemove}
      />
      
      <TextInputField
        label={t('product.sellingPrice')}
        value={sellingPrice}
        onChangeText={setSellingPrice}
        placeholder="0.00"
        keyboardType="decimal-pad"
        required={true}
        error={errors.sellingPrice}
      />
      
      <BarcodeGenerator
        value={barcode}
        onValueChange={setBarcode}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
    marginBottom: SPACING.sm,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: SPACING.md,
  },
  typeContainer: {
    marginBottom: SPACING.md,
  },
  typeLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.darkGray,
    marginBottom: SPACING.xs,
    fontFamily: FONTS.medium,
  },
  typeButtonsContainer: {
    flexDirection: 'row',
    marginBottom: SPACING.sm,
  },
  typeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  typeButtonText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.darkGray,
    fontFamily: FONTS.regular,
    marginLeft: SPACING.xs,
  },
  selectedTypeButton: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
  },
  selectedTypeButtonText: {
    color: COLORS.primary,
    fontFamily: FONTS.medium,
  },
  radioGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SPACING.lg,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.primary100,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  radioButtonSelected: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },
  radioText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.black,
    fontFamily: FONTS.regular,
  }
});

export default BasicInformationSection;