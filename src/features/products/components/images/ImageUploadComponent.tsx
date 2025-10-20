// src/features/products/components/images/ImageUploadComponent.tsx

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, Alert } from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONTS, FONT_WEIGHTS } from '../../../../assets/styles/globals';
import { useTranslation } from 'react-i18next';
import * as ImagePicker from 'react-native-image-picker';

interface ImageUploadComponentProps {
  onImageSelect: (selectedImage: { uri: string, type: string, name: string }) => void;
  images: Array<{ uri: string, type?: string, name?: string }>;
  onImageRemove?: (index: number) => void;
  disabled?: boolean;
}

const ImageUploadComponent: React.FC<ImageUploadComponentProps> = ({
  onImageSelect,
  images,
  onImageRemove,
  disabled = false,
}) => {
  const {t} = useTranslation();

  const handleImageSelection = () => {
    const options = {
      mediaType: 'photo' as const,
      includeBase64: false,
      maxHeight: 2000,
      maxWidth: 2000,
      quality: 0.8,
    };

    //@ts-ignore
    ImagePicker.launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
        Alert.alert('Error', 'Something went wrong when picking the image.');
      } else if (response.assets && response.assets.length > 0) {
        const asset = response.assets[0];
        const fileType = asset.type?.toLowerCase();
        
        if (!fileType || !['image/jpeg', 'image/jpg', 'image/png'].includes(fileType)) {
          Alert.alert('Error', 'Please select a JPG or PNG image');
          return;
        }

        onImageSelect({
          uri: asset.uri || '',
          type: fileType,
          name: asset.fileName || 'image.jpg'
        });
      }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{t('product.productImageRequirements')}</Text>
      
      <TouchableOpacity 
        style={[styles.uploadContainer, disabled && styles.disabled,           images.length > 0 && styles.uploadContainerWithImage]} 
        onPress={handleImageSelection}
        disabled={disabled}
      >
        {images.length > 0 ? (
          <View style={styles.imagePreviewWrapper}>
            <Image 
              source={{ uri: images[0].uri }} 
              style={styles.imagePreview} 
              resizeMode="cover"
            />
            {onImageRemove && (
              <TouchableOpacity 
                style={styles.removeButton}
                onPress={() => onImageRemove(0)}
              >
                <Text style={styles.removeButtonText}>×</Text>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          <>
            <Image 
              source={require('../../../../assets/images/AddItems/image.png')} 
              style={styles.imageIcon} 
              resizeMode="contain"
            />
            <Text style={styles.uploadText}>{t('product.newImages')}</Text>
          </>
        )}
      </TouchableOpacity>
    </View>
  );
};

// Styles remain the same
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
  uploadContainer: {
    height: 100,
    borderWidth: 1,
    borderColor: COLORS.mediumGray,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadContainerWithImage: {
    alignItems: 'flex-start',
    paddingLeft: SPACING.md,
  },
  disabled: {
    backgroundColor: COLORS.lightGray,
    opacity: 0.7,
  },
  imageIcon: {
    width: 32,
    height: 32,
    marginBottom: SPACING.xs,
    tintColor: COLORS.darkGray,
  },
  uploadText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.darkGray,
    fontFamily: FONTS.medium,
  },
  imagesPreviewContainer: {
    marginTop: SPACING.sm,
  },
  imagePreviewWrapper: {
    marginRight: SPACING.sm,
    position: 'relative',
  },
  imagePreview: {
    width: 80,
    height: 80,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.lightGray,
  },
  removeButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: COLORS.error,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.lg,
    lineHeight: 24,
    textAlign: 'center',
  },
  uploadedImage: {
    width: '100%',
    height: '100%',
    borderRadius: BORDER_RADIUS.sm,
  },
});

export default ImageUploadComponent;