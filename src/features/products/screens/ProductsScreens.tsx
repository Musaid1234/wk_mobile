// src/features/products/screens/ProductsScreen.tsx

import React, { useState } from 'react';
import { 
  View, 
  StyleSheet, 
  TouchableOpacity, 
  Text,
  Image,
  FlatList
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { COLORS, SPACING, FONT_SIZES, FONTS, BORDER_RADIUS } from '../../../assets/styles/globals';
import ScreenLayout from '../../../components/layouts/ScreenLayout';
import ScreenHeader from '../../../components/common/ScreenHeader';
    
const ProductsScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  
  const goToAddProduct = () => {
    navigation.navigate('AddProduct' as never);
  };
  
  // This is a placeholder for the empty state
  return (
      <View style={styles.container}>
      <ScreenHeader 
        title={t('product.products')} 
        showBackButton={false}
      />
        <View style={styles.emptyStateContainer}>
          <Image 
            source={require('../../../assets/images/Icons/BottomTab/products.png')} 
            style={styles.emptyStateIcon}
          />
          <Text style={styles.emptyStateText}>{t('product.noProductsYet')}</Text>
          <Text style={styles.emptyStateDescription}>
            {t('product.addProductsDescription')}
          </Text>
          
          <TouchableOpacity 
            style={styles.addButton}
            onPress={goToAddProduct}
          >
            <Text style={styles.addButtonText}>{t('product.addItem')}</Text>
          </TouchableOpacity>
        </View>
      </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyStateIcon: {
    width: 80,
    height: 80,
    marginBottom: SPACING.md,
    tintColor: COLORS.mediumGray,
  },
  emptyStateText: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.medium,
    color: COLORS.black,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  emptyStateDescription: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.darkGray,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  addButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.sm,
  },
  addButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
  },
});

export default ProductsScreen;