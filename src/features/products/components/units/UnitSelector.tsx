// src/features/products/components/units/UnitSelector.tsx

import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONTS, FONT_WEIGHTS } from '../../../../assets/styles/globals';
import { Unit } from '../../types/product.types';
import productService from '../../services/product.service';
import TextInputField from '../../../../components/common/TextInputField';
import UnitBottomSheet from './UnitBottomSheet';
import AlternativeUnitModal from './AlternativeUnitModal';
import { useTranslation } from 'react-i18next';

interface UnitSelectorProps {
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
  disabled?: boolean;
}

const UnitSelector: React.FC<UnitSelectorProps> = ({
  selectedUnit,
  onUnitSelect,
  alternativeUnits,
  onAlternativeUnitAdd,
  onAlternativeUnitRemove,
  disabled = false,
}) => {
  const [isUnitModalVisible, setIsUnitModalVisible] = useState(false);
  const [isAltUnitModalVisible, setIsAltUnitModalVisible] = useState(false);
  const [units, setUnits] = useState<Unit[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { t } = useTranslation();


  useEffect(() => {
    if (isUnitModalVisible) {
      fetchUnits();
    }
  }, [isUnitModalVisible]);

  const fetchUnits = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await productService.getUnits(1, 100);
      setUnits(response.data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch units';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleUnitSelect = (unit: Unit) => {
    onUnitSelect(unit);
    setIsUnitModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{t('product.unit.label')}</Text>
      <TouchableOpacity
        style={[styles.unitSelector, disabled && styles.disabled]}
        onPress={() => !disabled && setIsUnitModalVisible(true)}
        disabled={disabled}
      >
        <Text style={styles.unitText}>
          {selectedUnit ? `${selectedUnit.name} (${selectedUnit.symbol})` : t('product.selectUnit')}
        </Text>
      </TouchableOpacity>


      {alternativeUnits.length > 0 && (
        <View style={styles.alternativeUnitsContainer}>
          {alternativeUnits.map((altUnit, index) => (
            <View key={index} style={styles.alternativeUnitItem}>
              <View style={styles.unitConversionInfo}>
                <Text style={styles.unitLabel}>{t('product.unit.alternativeUnits')}</Text>
                <Text style={styles.unitValue}>
                  {altUnit.alternative_unit_symbol.toUpperCase()}
                </Text>
              </View>
              <View style={styles.conversionRateInfo}>
                <Text style={styles.conversionLabel}>Conversion Rate</Text>
                <Text style={styles.conversionValue}>
                  {altUnit.conversion_rate}
                </Text>
              </View>
            </View>
          ))}
        </View>
      )}

    {selectedUnit && (
        <TouchableOpacity
          style={styles.alternativeUnitButton}
          onPress={() => setIsAltUnitModalVisible(true)}
          disabled={disabled}
        >
          <Text style={styles.alternativeUnitText}>{t('product.unit.addAlternative')}</Text>
        </TouchableOpacity>
      )}

      <UnitBottomSheet
        visible={isUnitModalVisible}
        onClose={() => setIsUnitModalVisible(false)}
        units={units}
        onUnitSelect={handleUnitSelect}
        loading={loading}
      />

      {selectedUnit && (
        <AlternativeUnitModal
          visible={isAltUnitModalVisible}
          onClose={() => setIsAltUnitModalVisible(false)}
          primaryUnit={selectedUnit}
          allUnits={units}
          onAddAlternativeUnit={onAlternativeUnitAdd}
          existingAlternativeUnitIds={alternativeUnits.map(unit => unit.alternative_unit_id)}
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
  unitSelector: {
    height: 50,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
  },
  unitText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.black,
  },
  disabled: {
    backgroundColor: COLORS.lightGray,
    color: COLORS.darkGray,
  },
  alternativeUnitButton: {
    marginTop: SPACING.sm,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  alternativeUnitText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
  },
  alternativeUnitsContainer: {
    marginTop: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: BORDER_RADIUS.sm,
    padding: SPACING.sm,
  },
  alternativeUnitsTitle: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    marginBottom: SPACING.md,
  },
  alternativeUnitItem: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  alternativeUnitItemText: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
  },
  removeButton: {
    color: COLORS.error,
    fontSize: FONT_SIZES.xs,
    fontFamily: FONTS.medium,
    paddingHorizontal: SPACING.sm,
  },
  unitConversionInfo: {
    flex: 1,
  },
  conversionRateInfo: {
    flex: 0,
  },
  unitLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.darkGray,
    marginBottom: SPACING.xs,
    fontWeight: FONT_WEIGHTS.bold,
  },
  unitValue: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    color: COLORS.black,
  },
  conversionLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.darkGray,
    marginBottom: SPACING.xs,
    fontWeight: FONT_WEIGHTS.bold,
  },
  conversionValue: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
    textAlign: 'right',
  },

});

export default UnitSelector;