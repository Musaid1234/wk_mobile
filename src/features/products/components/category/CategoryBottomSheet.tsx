// src/features/products/components/category/CategoryBottomSheet.tsx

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
import { Category } from '../../types/product.types';
import BottomSheetModal from '../../../../components/common/BottomSheetModal';
import { useTranslation } from 'react-i18next';

interface CategoryBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  categories: Category[];
  onCategorySelect: (category: Category) => void;
  onAddNewCategory: () => void;
  loading: boolean;
}

const CategoryBottomSheet: React.FC<CategoryBottomSheetProps> = ({
  visible,
  onClose,
  categories,
  onCategorySelect,
  onAddNewCategory,
  loading
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const {t} = useTranslation();

  const filteredCategories = categories.filter(category => {
    const searchLower = searchTerm.toLowerCase();
    return (
      category.name.toLowerCase().includes(searchLower) ||
      (category.description && category.description.toLowerCase().includes(searchLower))
    );
  });

  const ListHeaderComponent = () => (
    <>
      <TouchableOpacity 
        style={styles.addNewButton}
        onPress={onAddNewCategory}
      >
        <Text style={styles.addNewButtonText}>{t('product.addNewCategory')}</Text>
      </TouchableOpacity>
    </>
  );

  const ListEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>{t('product.noCategoryFound')} </Text>
      {searchTerm && (
        <TouchableOpacity 
          style={styles.createNewButton}
          onPress={onAddNewCategory}
        >
          <Text style={styles.createNewButtonText}>Create "{searchTerm}"</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  const renderCategoryItem = ({ item }: { item: Category }) => (
    <TouchableOpacity 
      style={styles.categoryItem} 
      onPress={() => onCategorySelect(item)}
    >
      <Text style={styles.categoryName}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <BottomSheetModal
      visible={visible}
      onClose={onClose}
      title={t('product.selectCategory')}
      loading={loading}
      flatListProps={{
        data: filteredCategories,
        renderItem: renderCategoryItem,
        keyExtractor: (item: Category) => item.id,
        ListHeaderComponent: ListHeaderComponent,
        ListEmptyComponent: ListEmptyComponent,
        contentContainerStyle: styles.listContent
      }} 
      children={undefined}    
      />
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
  addNewButton: {
    padding: SPACING.sm,
    alignItems: 'flex-end',
  },
  addNewButtonText: {
    color: 'red',
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
  },
  categoryItem: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.mediumGray,
  },
  categoryName: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
    color: COLORS.black,
    marginBottom: 2,
  },
  categoryDescription: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.darkGray,
  },
  emptyContainer: {
    padding: SPACING.lg,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.darkGray,
    marginBottom: SPACING.md,
  },
  createNewButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: SPACING.lg,
  },
  createNewButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
  }
});

export default CategoryBottomSheet;