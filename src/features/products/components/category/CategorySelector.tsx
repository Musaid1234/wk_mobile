// src/features/products/components/category/CategorySelector.tsx

import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONTS, FONT_WEIGHTS } from '../../../../assets/styles/globals';
import { Category } from '../../types/product.types';
import productService from '../../services/product.service';
import AddCategoryModal from './AddCategoryModal';
import CategoryBottomSheet from './CategoryBottomSheet';
import { useTranslation } from 'react-i18next';

interface CategorySelectorProps {
  selectedCategory: Category | null;
  onCategorySelect: (category: Category) => void;
  disabled?: boolean;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({
  selectedCategory,
  onCategorySelect,
  disabled = false,
}) => {
  const [isCategoryModalVisible, setIsCategoryModalVisible] = useState(false);
  const [isAddCategoryModalVisible, setIsAddCategoryModalVisible] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {t} = useTranslation();
  
  useEffect(() => {
    if (isCategoryModalVisible) {
      fetchCategories();
    }
  }, [isCategoryModalVisible]);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await productService.getCategories(1, 100);
      setCategories(response.data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch categories';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleCategorySelect = (category: Category) => {
    onCategorySelect(category);
    setIsCategoryModalVisible(false);
  };

  const handleAddCategory = async (name: string, description: string) => {
    setIsAddCategoryModalVisible(false);
    // In a real implementation, we would call the API to create a category
    // and then refresh the categories list
    // Since we don't have the company_id available, we'll just close the modal
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{t('product.category')}</Text>
      <TouchableOpacity
        style={[styles.categorySelector, disabled && styles.disabled]}
        onPress={() => !disabled && setIsCategoryModalVisible(true)}
        disabled={disabled}
      >
        <Text style={styles.categoryText}>
          {selectedCategory ? selectedCategory.name : t('product.selectCategory')}
        </Text>
        <View style={styles.plusIconContainer}>
          <Text style={styles.plusIcon}>+</Text>
        </View>
      </TouchableOpacity>

      <CategoryBottomSheet
        visible={isCategoryModalVisible}
        onClose={() => setIsCategoryModalVisible(false)}
        categories={categories}
        onCategorySelect={handleCategorySelect}
        onAddNewCategory={() => {
          setIsCategoryModalVisible(false);
          setIsAddCategoryModalVisible(true);
        }}
        loading={loading}
      />

      <AddCategoryModal
        visible={isAddCategoryModalVisible}
        onClose={() => setIsAddCategoryModalVisible(false)}
        onAddCategory={handleAddCategory}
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
  categorySelector: {
    height: 50,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.lightGray,
    paddingHorizontal: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryText: {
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

export default CategorySelector;