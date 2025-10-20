// src/features/products/components/warehouse/WarehouseSelector.tsx

import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONTS, FONT_WEIGHTS } from '../../../../assets/styles/globals';
import { Warehouse } from '../../types/product.types';
import productService from '../../services/product.service';
import WarehouseBottomSheet from './WarehouseBottomSheet';
import { useTranslation } from 'react-i18next';

interface WarehouseSelectorProps {
  selectedWarehouse: Warehouse | null;
  onWarehouseSelect: (warehouse: Warehouse) => void;
  disabled?: boolean;
}

const WarehouseSelector: React.FC<WarehouseSelectorProps> = ({
  selectedWarehouse,
  onWarehouseSelect,
  disabled = false,
}) => {
  const [isWarehouseModalVisible, setIsWarehouseModalVisible] = useState(false);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {t} = useTranslation();

  useEffect(() => {
    if (isWarehouseModalVisible) {
      fetchWarehouses();
    }
  }, [isWarehouseModalVisible]);

  const fetchWarehouses = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await productService.getWarehouses(1, 100);
      setWarehouses(response.data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch warehouses';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleWarehouseSelect = (warehouse: Warehouse) => {
    onWarehouseSelect(warehouse);
    setIsWarehouseModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{t('product.warehouse')}</Text>
      <TouchableOpacity
        style={[styles.warehouseSelector, disabled && styles.disabled]}
        onPress={() => !disabled && setIsWarehouseModalVisible(true)}
        disabled={disabled}
      >
        <Text style={styles.warehouseText}>
          {selectedWarehouse ? selectedWarehouse.name : t('product.selectWarehouse')}
        </Text>
        <View style={styles.plusIconContainer}>
          <Text style={styles.plusIcon}>+</Text>
        </View>
      </TouchableOpacity>

      <WarehouseBottomSheet
        visible={isWarehouseModalVisible}
        onClose={() => setIsWarehouseModalVisible(false)}
        warehouses={warehouses}
        onWarehouseSelect={handleWarehouseSelect}
        loading={loading}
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
    fontWeight: FONT_WEIGHTS.bold,

  },
  warehouseSelector: {
    height: 50,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
  },
  warehouseText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.black,
  },
  disabled: {
    backgroundColor: COLORS.lightGray,
    color: COLORS.darkGray,
  },
  plusIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.darkGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusIcon: {
    fontSize: FONT_SIZES.md,
    color: COLORS.white,
    fontWeight: 'bold',
  },
});

export default WarehouseSelector;