// src/features/products/screens/AddProductScreen.tsx

import React, { useState, useEffect } from 'react';
import { 
  View, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity, 
  Text,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { COLORS, SPACING, FONT_SIZES, FONTS, BORDER_RADIUS } from '../../../assets/styles/globals';
import ScreenHeader from '../../../components/common/ScreenHeader';
import BasicInformationSection from '../components/sections/BasicInformationSection';
import AdditionalInformationSection from '../components/sections/AdditionalInformationSection';
import WarehouseInformationSection from '../components/sections/WarehouseInformationSection';
import { 
  Unit, 
  Category, 
  Warehouse, 
  AlternativeUnit, 
  WarehouseItem 
} from '../types/product.types';
import productService from '../services/product.service';
import * as ImagePicker from 'react-native-image-picker';
import Toast from '../../../components/common/Toast';

const AddProductScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  
  const [productType, setProductType] = useState<'product' | 'service'>('product');
  const [productName, setProductName] = useState('');
  const [sellingPrice, setSellingPrice] = useState('');
  const [barcode, setBarcode] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<any[]>([]);
  
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedWarehouse, setSelectedWarehouse] = useState<Warehouse | null>(null);
  const [alternativeUnits, setAlternativeUnits] = useState<AlternativeUnit[]>([]);
  const [warehouseItem, setWarehouseItem] = useState<WarehouseItem>({
    warehouse_id: '',
    warehouse_name: '',
    location: '',
    opening_stock: '',
    opening_purchase_price: '',
    selling_price: '',
    minimum_qty: '',
    opening_stock_date: new Date().toISOString().split('T')[0],
    opening_stock_value: ''
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  const [loading, setLoading] = useState(false);
  const [unitsLoading, setUnitsLoading] = useState(false);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [warehousesLoading, setWarehousesLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  const [units, setUnits] = useState<Unit[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const generatedBarcode = productService.generateTimestampBarcode();
    setBarcode(generatedBarcode);
    
    fetchUnits();
    fetchCategories();
    fetchWarehouses();
  }, []);

  const fetchUnits = async () => {
    try {
      setUnitsLoading(true);
      const response = await productService.getUnits(1, 100);
      setUnits(response.data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch units';
      setError(errorMessage);
    } finally {
      setUnitsLoading(false);
    }
  };
  
  const fetchCategories = async () => {
    try {
      setCategoriesLoading(true);
      const response = await productService.getCategories(1, 100);
      setCategories(response.data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch categories';
      setError(errorMessage);
    } finally {
      setCategoriesLoading(false);
    }
  };
  
  const fetchWarehouses = async () => {
    try {
      setWarehousesLoading(true);
      const response = await productService.getWarehouses(1, 100);
      setWarehouses(response.data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch warehouses';
      setError(errorMessage);
    } finally {
      setWarehousesLoading(false);
    }
  };

  const updateWarehouseItem = (key: keyof WarehouseItem, value: string) => {
    setWarehouseItem(prev => {
      const updated = { ...prev, [key]: value };
      
      if ((key === 'opening_stock' || key === 'opening_purchase_price') &&
          updated.opening_stock && 
          updated.opening_purchase_price) {
        const openingStock = parseFloat(updated.opening_stock);
        const purchasePrice = parseFloat(updated.opening_purchase_price);
        if (!isNaN(openingStock) && !isNaN(purchasePrice)) {
          updated.opening_stock_value = (openingStock * purchasePrice).toString();
        }
      }
      
      return updated;
    });
  };

  const handleAddAlternativeUnit = (alternativeUnit: AlternativeUnit) => {
    const apiAlternativeUnit: AlternativeUnit = {
      primary_unit_id: alternativeUnit.primary_unit_id || alternativeUnit.origin_unit_id || '',
      alternative_unit_id: alternativeUnit.alternative_unit_id || alternativeUnit.destination_unit_id || '',
      alternative_unit_name: alternativeUnit.alternative_unit_name || '',
      alternative_unit_symbol: alternativeUnit.alternative_unit_symbol || '',
      conversion_rate: alternativeUnit.conversion_rate,
      origin_unit_id: alternativeUnit.origin_unit_id || alternativeUnit.primary_unit_id || '',
      destination_unit_id: alternativeUnit.destination_unit_id || alternativeUnit.alternative_unit_id || ''
    };
    
    setAlternativeUnits(prev => [...prev, apiAlternativeUnit]);
  };

  const handleRemoveAlternativeUnit = (alternativeUnitId: string) => {
    setAlternativeUnits(prev => 
      prev.filter(unit => 
        (unit.alternative_unit_id !== alternativeUnitId) && 
        (unit.destination_unit_id !== alternativeUnitId)
      )
    );
  };

  const handleImageSelect = async () => {
    try {
      const options: ImagePicker.ImageLibraryOptions = {
        mediaType: 'photo',
        includeBase64: false,
        maxHeight: 2000,
        maxWidth: 2000,
        quality: 0.8 as ImagePicker.PhotoQuality,
      };

      ImagePicker.launchImageLibrary(options, (response) => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorCode) {
          console.log('ImagePicker Error: ', response.errorMessage);
          Alert.alert('Error', 'Something went wrong when picking the image.');
        } else if (response.assets && response.assets.length > 0) {
          const asset = response.assets[0];
          
          // Validate file type
          const fileType = asset.type?.toLowerCase();
          if (!fileType || !['image/jpeg', 'image/jpg', 'image/png'].includes(fileType)) {
            Alert.alert('Error', 'Please select a JPG or PNG image');
            return;
          }

          // Set image preview
          setImagePreview(asset.uri || null);
          
          // Set image data
          setImages([{
            uri: asset.uri,
            type: fileType,
            name: asset.fileName || 'image.jpg'
          }]);
        }
      });
    } catch (err) {
      Alert.alert('Error', 'Failed to select image');
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setImages([]);
  };

  const generateAIDescription = () => {
    const generatedDescription = `${productName || 'This product'} is a high-quality item suitable for various uses. It comes with excellent features and offers great value for money.`;
    setDescription(generatedDescription);
  };

  const handleAddAnotherWarehouse = () => {
    Alert.alert('Add Warehouse', 'Support for multiple warehouses will be implemented later.');
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!productName.trim()) {
      newErrors.productName = 'Product name is required';
    }
    
    if (!selectedUnit) {
      newErrors.unit = 'Unit is required';
    }
    
    if (!sellingPrice) {
      newErrors.sellingPrice = 'Selling price is required';
    } else if (isNaN(parseFloat(sellingPrice)) || parseFloat(sellingPrice) <= 0) {
      newErrors.sellingPrice = 'Enter a valid selling price';
    }
    
    if (purchasePrice && (isNaN(parseFloat(purchasePrice)) || parseFloat(purchasePrice) < 0)) {
      newErrors.purchasePrice = 'Enter a valid purchase price';
    }
    
    if (warehouseItem.warehouse_id && !warehouseItem.location) {
      newErrors.location = 'Location is required';
    }
    
    if (warehouseItem.opening_stock && isNaN(parseFloat(warehouseItem.opening_stock))) {
      newErrors.openingStock = 'Enter a valid number';
    }
    
    if (warehouseItem.opening_purchase_price && isNaN(parseFloat(warehouseItem.opening_purchase_price))) {
      newErrors.openingPurchasePrice = 'Enter a valid price';
    }
    
    if (warehouseItem.selling_price && isNaN(parseFloat(warehouseItem.selling_price))) {
      newErrors.warehouseSellingPrice = 'Enter a valid price';
    }
    
    if (warehouseItem.minimum_qty && isNaN(parseFloat(warehouseItem.minimum_qty))) {
      newErrors.minimumQty = 'Enter a valid number';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please correct the errors before submitting.');
      return;
    }
    
    try {
      setLoading(true);
      setError(null);
      
      const validWarehouseItems = [];
      if (warehouseItem.warehouse_id) {
        validWarehouseItems.push(warehouseItem);
      }
      
      const formData = new FormData();
      
      formData.append('type', productType);
      formData.append('name', productName);
      formData.append('unit_id', selectedUnit?.id || '');
      formData.append('selling_price', sellingPrice);
      formData.append('purchase_price', purchasePrice || '');
      formData.append('category_id', selectedCategory?.id || '');
      formData.append('bar_code', barcode);
      formData.append('description', description || '');
      
      if (images.length > 0 && images[0].uri) {
        const imageFile = {
          uri: images[0].uri,
          type: images[0].type || 'image/jpeg',
          name: images[0].name || 'image.jpg',
        };
        formData.append('image_url', imageFile);
      }
      
      formData.append('warehouse_items', JSON.stringify(validWarehouseItems));
      
      if (alternativeUnits.length > 0) {
        const formattedAlternativeUnits = alternativeUnits.map(unit => ({
          primary_unit_id: unit.origin_unit_id || unit.primary_unit_id || '',
          alternative_unit_id: unit.destination_unit_id || unit.alternative_unit_id || '',
          alternative_unit_name: unit.alternative_unit_name || '',
          alternative_unit_symbol: unit.alternative_unit_symbol || '',
          conversion_rate: unit.conversion_rate,
          origin_unit_id: unit.origin_unit_id || unit.primary_unit_id || '',
          destination_unit_id: unit.destination_unit_id || unit.alternative_unit_id || ''
        }));
        
        formData.append('alternative_units', JSON.stringify(formattedAlternativeUnits));
      }

      console.log('Product creation payload (FormData):', formData);
      
      const response = await productService.createProduct(formData);

      setToastMessage('Product created successfully');
      setToastType('success');
      setShowToast(true);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create product';
      setError(errorMessage);
      setToastMessage(errorMessage);
      setToastType('error');
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      <ScreenHeader 
        title={t('product.addItem')} 
        showBackButton={true}
        onBackPress={() => navigation.goBack()}
      />
      
      <ScrollView style={styles.scrollView}>
        <BasicInformationSection
          productType={productType}
          setProductType={setProductType}
          productName={productName}
          setProductName={setProductName}
          barcode={barcode}
          setBarcode={setBarcode}
          sellingPrice={sellingPrice}
          setSellingPrice={setSellingPrice}
          selectedUnit={selectedUnit}
          onUnitSelect={setSelectedUnit}
          alternativeUnits={alternativeUnits}
          onAlternativeUnitAdd={handleAddAlternativeUnit}
          onAlternativeUnitRemove={handleRemoveAlternativeUnit}
          errors={errors}
        />
        
        <AdditionalInformationSection
          purchasePrice={purchasePrice}
          setPurchasePrice={setPurchasePrice}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
          description={description}
          setDescription={setDescription}
          onImageSelect={handleImageSelect}
          images={images}
          setImages={setImages}
          onGenerateAI={generateAIDescription}
          errors={errors}
        />
        
        <WarehouseInformationSection
          warehouseItem={warehouseItem}
          updateWarehouseItem={updateWarehouseItem}
          selectedWarehouse={selectedWarehouse}
          onWarehouseSelect={setSelectedWarehouse}
          mainSellingPrice={sellingPrice}
          errors={errors}
          productName={productName}
          onAddAnotherWarehouse={handleAddAnotherWarehouse}
        />
      </ScrollView>
      
      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.saveButton}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.white} size="small" />
          ) : (
            <Text style={styles.saveButtonText}>{t('common.confirm')}</Text>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollView: {
    flex: 1,
  },
  footer: {
    padding: SPACING.md,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
    opacity: 0.5,
  },
  saveButtonActive: {
    opacity: 1,
  },
  saveButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
  },
});

export default AddProductScreen;