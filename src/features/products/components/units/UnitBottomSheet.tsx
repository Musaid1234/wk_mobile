// src/features/products/components/units/UnitBottomSheet.tsx

import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  FlatList, 
  TextInput 
} from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONTS, FONT_WEIGHTS } from '../../../../assets/styles/globals';
import { Unit } from '../../types/product.types';
import BottomSheetModal from '../../../../components/common/BottomSheetModal';
import { useTranslation } from 'react-i18next';

interface UnitBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  units: Unit[];
  onUnitSelect: (unit: Unit) => void;
  loading: boolean;
}

const UnitBottomSheet: React.FC<UnitBottomSheetProps> = ({
  visible,
  onClose,
  units,
  onUnitSelect,
  loading
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const {t} = useTranslation();

  const filteredUnits = units.filter(unit => {
    const searchLower = searchTerm.toLowerCase();
    return (
      unit.name.toLowerCase().includes(searchLower) ||
      unit.symbol.toLowerCase().includes(searchLower)
    );
  });

  const renderUnitItem = ({ item }: { item: Unit }) => (
    <TouchableOpacity 
      style={styles.unitItem} 
      onPress={() => onUnitSelect(item)}
    >      
      <Text style={styles.unitSymbol}>{item.symbol.toUpperCase()}</Text>
      <Text>|</Text>
      <Text style={styles.unitName}>{item.name}</Text>
    </TouchableOpacity>
  );

  const ListEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>{t('product.unit.noUnits')}</Text>
    </View>
  );

  return (
    <BottomSheetModal
      visible={visible}
      onClose={onClose}
      title={t('product.unit.label')}
      loading={loading}
      flatListProps={{
        data: filteredUnits,
        renderItem: renderUnitItem,
        keyExtractor: (item: Unit) => item.id,
        ListEmptyComponent: ListEmptyComponent,
        contentContainerStyle: styles.listContent
      }}
    >
      {null}
    </BottomSheetModal>
  );
};

const styles = StyleSheet.create({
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
  unitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.mediumGray,
  },
  unitName: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    color: COLORS.darkGray,
    marginLeft: SPACING.lg,
  },
  unitSymbol: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.black,
    width: 70,
  },
  emptyContainer: {
    padding: SPACING.lg,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.darkGray,
  },
  listContent: {
    flexGrow: 1,
  },
});

export default UnitBottomSheet;