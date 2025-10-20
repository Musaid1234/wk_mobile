// src/features/products/components/warehouse/WarehouseBottomSheet.tsx

import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  Image
} from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONTS } from '../../../../assets/styles/globals';
import { Warehouse } from '../../types/product.types';
import BottomSheetModal from '../../../../components/common/BottomSheetModal';

interface WarehouseBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  warehouses: Warehouse[];
  onWarehouseSelect: (warehouse: Warehouse) => void;
  loading: boolean;
}

const WarehouseBottomSheet: React.FC<WarehouseBottomSheetProps> = ({
  visible,
  onClose,
  warehouses,
  onWarehouseSelect,
  loading
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredWarehouses = warehouses.filter(warehouse => {
    const searchLower = searchTerm.toLowerCase();
    return (
      warehouse.name.toLowerCase().includes(searchLower) ||
      warehouse.address.toLowerCase().includes(searchLower)
    );
  });

  const renderWarehouseItem = ({ item }: { item: Warehouse }) => (
    <TouchableOpacity 
      style={styles.warehouseItem} 
      onPress={() => onWarehouseSelect(item)}
    >
      <View style={styles.warehouseMainInfo}>
        <Image 
          source={require('../../../../assets/images/AddItems/warehouse.png')}
          style={styles.icon}
        />
        <Text style={styles.warehouseName}>{item.name}</Text>
      </View>
      <View style={styles.warehouseLocationContainer}>
        <View style={styles.locationInfo}>
          <Image 
            source={require('../../../../assets/images/AddItems/location.png')}
            style={styles.locationIcon}
          />
          <Text style={styles.warehouseLocation} numberOfLines={1}>
            {item.address}
          </Text>
        </View>
        <Text style={styles.itemCount}>
          {item.no_of_items} Item Stored
        </Text>
      </View>
    </TouchableOpacity>
  );

  const ListEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No warehouses found</Text>
    </View>
  );

  return (
    <BottomSheetModal
      visible={visible}
      onClose={onClose}
      title="Select Warehouse"
      loading={loading}
      flatListProps={{
        data: filteredWarehouses,
        renderItem: renderWarehouseItem,
        keyExtractor: (item: Warehouse) => item.id,
        ListEmptyComponent: ListEmptyComponent,
        contentContainerStyle: styles.listContainer,
      }} children={undefined}>
      {/* <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search warehouses..."
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
      </View> */}
    </BottomSheetModal>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    marginBottom: SPACING.md,
  },
  listContainer: {
    paddingVertical: SPACING.sm,
  },
  warehouseItem: {
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.sm,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.mediumGray,
  },
  warehouseContent: {
    gap: SPACING.xs,
  },
  warehouseMainInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  warehouseLocationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  icon: {
    width: 24,
    height: 24,
    marginRight: SPACING.xs,
  },
  locationIcon: {
    width: 18,
    height: 18,
    marginRight: SPACING.xs,
    resizeMode: 'contain',
  },
  warehouseName: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
    color: COLORS.black,
  },
  warehouseLocationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  warehouseLocation: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.darkGray,
    flex: 1,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  itemCount: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.primary,
    marginLeft: SPACING.sm,
  },
  emptyContainer: {
    padding: SPACING.lg,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.darkGray,
  }
});

export default WarehouseBottomSheet;