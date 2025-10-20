// src/features/products/components/sections/AdditionalInformationSection.tsx

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONTS } from '../../../../assets/styles/globals';
import TextInputField from '../../../../components/common/TextInputField';
import CategorySelector from '../category/CategorySelector';
import ImageUploadComponent from '../images/ImageUploadComponent';
import DescriptionComponent from '../description/DescriptionComponent';
import { Category } from '../../types/product.types';
import { useTranslation } from 'react-i18next';

interface AdditionalInformationSectionProps {
  purchasePrice: string;
  setPurchasePrice: (price: string) => void;
  selectedCategory: Category | null;
  onCategorySelect: (category: Category) => void;
  description: string;
  setDescription: (description: string) => void;
  onImageSelect: () => void;
  images: Array<{ uri: string, type?: string, name?: string }>;
  setImages: (images: Array<{ uri: string, type?: string, name?: string }>) => void;
  onGenerateAI: () => void;
  errors: {
    purchasePrice?: string;
    category?: string;
  };
}

const AdditionalInformationSection: React.FC<AdditionalInformationSectionProps> = ({
  purchasePrice,
  setPurchasePrice,
  selectedCategory,
  onCategorySelect,
  description,
  setDescription,
  images,
  setImages,
  onGenerateAI,
  errors
}) => {
  const {t} = useTranslation();

  const handleImageSelect = (newImage: { uri: string, type?: string, name?: string }) => {
    setImages([newImage]);
  };

  const handleImageRemove = (index: number) => {
    setImages([]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>{t('product.additionalInformation')}</Text>
      
      <TextInputField
        label={t('product.purchasePrice')}
        value={purchasePrice}
        onChangeText={setPurchasePrice}
        placeholder="0.00"
        keyboardType="decimal-pad"
        error={errors.purchasePrice}
      />
      
      <CategorySelector
        selectedCategory={selectedCategory}
        onCategorySelect={onCategorySelect}
      />
      
      <ImageUploadComponent
        onImageSelect={handleImageSelect}
        images={images}
        onImageRemove={handleImageRemove}
      />
      
      <DescriptionComponent
        value={description}
        onValueChange={setDescription}
        onGenerateAI={onGenerateAI}
      />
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
  }
});

export default AdditionalInformationSection;