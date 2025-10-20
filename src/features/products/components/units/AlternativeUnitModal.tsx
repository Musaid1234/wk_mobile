// src/features/products/components/units/AlternativeUnitModal.tsx

import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput,
  Image,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONTS } from '../../../../assets/styles/globals';
import { Unit } from '../../types/product.types';
import BottomSheetModal from '../../../../components/common/BottomSheetModal';
import { useTranslation } from 'react-i18next';

interface AlternativeUnitModalProps {
  visible: boolean;
  onClose: () => void;
  primaryUnit: Unit;
  allUnits: Unit[];
  onAddAlternativeUnit: (alternativeUnit: {
    primary_unit_id: string;
    alternative_unit_id: string;
    alternative_unit_name: string;
    alternative_unit_symbol: string;
    origin_unit_id?: string;
    conversion_rate: string;
    destination_unit_id?: string;
  }) => void;
  existingAlternativeUnitIds: string[];
}

const AlternativeUnitModal: React.FC<AlternativeUnitModalProps> = ({
  visible,
  onClose,
  primaryUnit,
  allUnits,
  onAddAlternativeUnit,
  existingAlternativeUnitIds
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);
  const [conversionRate, setConversionRate] = useState('');
  const [conversionError, setConversionError] = useState<string | null>(null);
  const [isUnitsSwapped, setIsUnitsSwapped] = useState(false);
  const {t} = useTranslation();
  
  useEffect(() => {
    if (visible) {
      setSelectedUnit(null);
      setConversionRate('');
      setConversionError(null);
      setSearchTerm('');
      setIsUnitsSwapped(false);
    }
  }, [visible]);

  const availableUnits = allUnits.filter(unit => 
    unit.id !== primaryUnit.id && 
    !existingAlternativeUnitIds.includes(unit.id)
  );

  const filteredUnits = availableUnits.filter(unit => {
    const searchLower = searchTerm.toLowerCase();
    return (
      unit.name.toLowerCase().includes(searchLower) ||
      unit.symbol.toLowerCase().includes(searchLower)
    );
  });

  const handleUnitSelect = (unit: Unit) => {
    setSelectedUnit(unit);
  };

  const handleConversionRateChange = (text: string) => {
    if (/^(\d*\.?\d*)$/.test(text) || text === '') {
      setConversionRate(text);
      setConversionError(null);
    }
  };

  const handleSwitchUnits = () => {
    setIsUnitsSwapped(!isUnitsSwapped);
  };

  const handleAdd = () => {
    if (!selectedUnit) return;
    
    if (!conversionRate || parseFloat(conversionRate) <= 0) {
      setConversionError('Please enter a valid conversion rate');
      return;
    }

    const sourceUnit = isUnitsSwapped ? selectedUnit : primaryUnit;
    const targetUnit = isUnitsSwapped ? primaryUnit : selectedUnit;

    onAddAlternativeUnit({
      origin_unit_id: sourceUnit.id,
      alternative_unit_id: targetUnit.id,
      alternative_unit_name: targetUnit.name,
      alternative_unit_symbol: targetUnit.symbol,
      conversion_rate: conversionRate,
      primary_unit_id: primaryUnit.id,
    });

    onClose();
  };

  const renderSearchView = () => (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder={`${t('product.unit.search')} (${availableUnits.length})`}
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
      </View>

      {searchTerm.length > 0 && filteredUnits.length > 0 && (
        <View style={styles.resultsContainer}>
          {filteredUnits.map((unit) => (
            <TouchableOpacity 
              key={unit.id}
              style={styles.unitItem} 
              onPress={() => handleUnitSelect(unit)}
            >
              <Text style={styles.unitName}>{unit.name} ({unit.symbol})</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {searchTerm.length > 0 && filteredUnits.length === 0 && (
        <View style={styles.emptyContainer}>
          <Image 
            source={require('../../../../assets/images/AddItems/search.png')} 
            style={styles.searchIcon}
          />
          <Text style={styles.emptyText}>{t('product.unit.noResults')}</Text>
        </View>
      )}

      {searchTerm.length === 0 && (
        <View style={styles.emptyContainer}>
          <Image 
            source={require('../../../../assets/images/AddItems/search.png')} 
            style={styles.searchIcon}
          />
          <Text style={styles.emptyText}>{t('product.unit.search')}</Text>
        </View>
      )}

      <TouchableOpacity 
        style={[styles.confirmButton, !selectedUnit && styles.disabledButton]}
        onPress={() => selectedUnit && handleUnitSelect(selectedUnit)}
        disabled={!selectedUnit}
      >
        <Text style={styles.confirmButtonText}>{t('common.continue')}</Text>
      </TouchableOpacity>
    </View>
  );

  const renderConversionRateInput = () => {
    const sourceUnit = isUnitsSwapped ? selectedUnit : primaryUnit;
    const targetUnit = isUnitsSwapped ? primaryUnit : selectedUnit;

    return (
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <TextInput
          style={styles.searchInput}
          placeholder={`${t('product.unit.search')} (${availableUnits.length})`}
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
        <View style={styles.conversionContainer}>
          <Text style={styles.conversionTitle}>{t('product.addConversionRate')}</Text>
          
          <View style={styles.conversionRateRow}>
            <Text style={styles.conversionText}>1 {sourceUnit?.symbol}</Text>
            <Text style={styles.conversionEquals}>=</Text>
            <TextInput
              style={styles.conversionInput}
              value={conversionRate}
              onChangeText={handleConversionRateChange}
              keyboardType="numeric"
              placeholder="0.00"
              autoFocus={true}
            />
            <Text style={styles.conversionText}>{targetUnit?.symbol}</Text>
            
            <TouchableOpacity onPress={handleSwitchUnits} style={styles.switchButton}>
              <Image 
                source={require('../../../../assets/images/AddItems/switch.png')} 
                style={styles.switchIcon}
              />
            </TouchableOpacity>
          </View>
          
          {conversionError && <Text style={styles.errorText}>{conversionError}</Text>}
          
          <TouchableOpacity 
            style={[styles.addButton, (!conversionRate || parseFloat(conversionRate) <= 0) && styles.disabledButton]} 
            onPress={handleAdd}
            disabled={!conversionRate || parseFloat(conversionRate) <= 0}
          >
            <Text style={styles.addButtonText}>{t('product.unit.conversionRate.add')}</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    );
  };

  return (
    <BottomSheetModal
      visible={visible}
      onClose={onClose}
      title={t("product.selectAlternativeUnit")}
      height="50%"
    >
      {selectedUnit ? renderConversionRateInput() : renderSearchView()}
    </BottomSheetModal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.md,
  },
  searchContainer: {
    marginBottom: SPACING.md,
  },
  searchInput: {
    height: 40,
    borderWidth: 1,
    borderColor: COLORS.mediumGray,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.lightGray,
    fontFamily: FONTS.regular,
  },
  resultsContainer: {
    flex: 1,
    marginBottom: SPACING.md,
  },
  unitItem: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  unitName: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.black,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: SPACING.xl,
  },
  searchIcon: {
    width: 60,
    height: 60,
    marginBottom: SPACING.md,
  },
  emptyText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.darkGray,
    textAlign: 'center',
  },
  confirmButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  disabledButton: {
    backgroundColor: COLORS.primaryLight,
    opacity: 0.7,
  },
  confirmButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
  },
  conversionContainer: {
    flex: 1,
    justifyContent: 'space-between',
    marginTop: SPACING.lg,
  },
  conversionTitle: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
    color: COLORS.black,
    marginBottom: SPACING.lg,
  },
  conversionRateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xl,
  },
  conversionText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
    color: COLORS.black,
    marginHorizontal: SPACING.xs,
  },
  conversionEquals: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
    color: COLORS.black,
    marginHorizontal: SPACING.xs,
  },
  conversionInput: {
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    backgroundColor: COLORS.lightGray,
    minWidth: 150,
    textAlign: 'center',
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
    color: COLORS.black,
    paddingVertical: SPACING.xs,
    marginHorizontal: SPACING.xs,
  },
  switchButton: {
    padding: SPACING.xs,
    marginLeft: SPACING.sm,
  },
  switchIcon: {
    width: 24,
    height: 24,
    tintColor: COLORS.primary,
  },
  errorText: {
    color: COLORS.error,
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  addButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
    marginTop: 'auto',
  },
  addButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
  },
});

export default AlternativeUnitModal;