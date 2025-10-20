// src/features/products/components/sections/WarehouseInformationSection.tsx

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONTS } from '../../../../assets/styles/globals';
import TextInputField from '../../../../components/common/TextInputField';
import DatePicker from '../common/DatePicker';
import WarehouseSelector from '../warehouse/WarehouseSelector';
import { Warehouse, WarehouseItem } from '../../types/product.types';
import { useTranslation } from 'react-i18next';

interface WarehouseInformationSectionProps {
  warehouseItem: WarehouseItem;
  updateWarehouseItem: (key: keyof WarehouseItem, value: string) => void;
  selectedWarehouse: Warehouse | null;
  onWarehouseSelect: (warehouse: Warehouse) => void;
  mainSellingPrice: string;
  errors: {
    openingStock?: string;
    openingPurchasePrice?: string;
    sellingPrice?: string;
    minimumQty?: string;
  };
  productName: string;
  onAddAnotherWarehouse: () => void;
}

const WarehouseInformationSection: React.FC<WarehouseInformationSectionProps> = ({
  warehouseItem,
  updateWarehouseItem,
  selectedWarehouse,
  onWarehouseSelect,
  mainSellingPrice,
  errors,
  productName,
  onAddAnotherWarehouse
}) => {
  const {t} = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>{t('product.warehouseInformation')}</Text>
      
      <WarehouseSelector
        selectedWarehouse={selectedWarehouse}
        onWarehouseSelect={(warehouse) => {
          onWarehouseSelect(warehouse);
          updateWarehouseItem('warehouse_id', warehouse.id);
        }}
      />
      
      <TextInputField
        label={t('product.location')}
        value={warehouseItem.location}
        onChangeText={(text) => updateWarehouseItem('location', text)}
        placeholder="E.g., Rack A1"
      />
      
      <TextInputField
        label={t('product.openingStock')}
        value={warehouseItem.opening_stock}
        onChangeText={(text) => updateWarehouseItem('opening_stock', text)}
        placeholder="0"
        keyboardType="numeric"
        error={errors.openingStock}
      />
      
      <TextInputField
        label={t('product.openingPurchasePrice')}
        value={warehouseItem.opening_purchase_price}
        onChangeText={(text) => updateWarehouseItem('opening_purchase_price', text)}
        placeholder="0.00"
        keyboardType="decimal-pad"
        error={errors.openingPurchasePrice}
      />
      
      <TextInputField
        label={t('product.openingStockValue')}
        value={warehouseItem.opening_stock_value || 
          (warehouseItem.opening_stock && warehouseItem.opening_purchase_price 
            ? (parseFloat(warehouseItem.opening_stock) * parseFloat(warehouseItem.opening_purchase_price)).toString()
            : '')}
        onChangeText={(text) => updateWarehouseItem('opening_stock_value', text)}
        placeholder="0.00"
        keyboardType="decimal-pad"
        // @ts-ignore
        disabled={true}
      />
      
      <DatePicker
        label={t('product.asOfDate')}
        value={warehouseItem.opening_stock_date}
        onDateChange={(date) => updateWarehouseItem('opening_stock_date', date)}
      />
      
      <TextInputField
        label="Selling Price in the warehouse"
        value={warehouseItem.selling_price || mainSellingPrice}
        onChangeText={(text) => updateWarehouseItem('selling_price', text)}
        placeholder="0.00"
        keyboardType="decimal-pad"
        error={errors.sellingPrice}
      />
      
      <TextInputField
        label="Minimum Quantity"
        value={warehouseItem.minimum_qty}
        onChangeText={(text) => updateWarehouseItem('minimum_qty', text)}
        placeholder="0"
        keyboardType="numeric"
        error={errors.minimumQty}
      />

      <View style={styles.infoContainer}>
        <Image 
          source={require('../../../../assets/images/AddItems/information.png')} 
          style={styles.infoIcon} 
        />
        <Text style={styles.infoText}>
            {t("product.stockAlertMessage")}
        </Text>
      </View>

      {selectedWarehouse && (
        <View style={styles.addAnotherWarehouseButton}>
          <View style={styles.addAnotherWarehouseContent}>
            <Image 
              source={require('../../../../assets/images/AddItems/product.png')} 
              style={styles.warehouseIcon} 
            />
            <View style={styles.addWarehouseTextContainer}>
              <Text style={styles.addAnotherWarehouseText}>
                Want to add "{productName}" in another Warehouse?
              </Text>
              <TouchableOpacity 
                style={styles.addNowButton}
                onPress={onAddAnotherWarehouse}
              >
                <Text style={styles.addNowButtonText}>Add Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: SPACING.md,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: SPACING.xs,
    marginBottom: SPACING.md,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
  },
  infoIcon: {
    width: 16,
    height: 16,
    marginRight: SPACING.sm,
    marginTop: 2,
    tintColor: COLORS.primary,
    resizeMode: 'cover'
  },
  infoText: {
    fontSize: FONT_SIZES.xs,
    fontFamily: FONTS.regular,
    color: COLORS.darkGray,
    flex: 1,
  },
  addWarehouseTextContainer: {
    flex: 1,
  },
  addAnotherWarehouseButton: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.lightGray,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    width: '100%',
  },
  
  addAnotherWarehouseContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  warehouseIcon: {
    width: 65,
    height: 65,
    marginHorizontal: SPACING.md,
  },
  addAnotherWarehouseText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.darkGray,
    marginBottom: SPACING.sm,
  },
  addNowButton: {
    backgroundColor: COLORS.mediumGray,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    width: 250,
  },
  addNowButtonText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
    color: COLORS.darkGray,
    textAlign: 'center',
  }
});

export default WarehouseInformationSection;