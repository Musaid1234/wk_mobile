// src/features/products/components/category/AddCategoryModal.tsx

import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity,
  ActivityIndicator
} from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONTS } from '../../../../assets/styles/globals';
import BottomSheetModal from '../../../../components/common/BottomSheetModal';
import TextInputField from '../../../../components/common/TextInputField';

interface AddCategoryModalProps {
  visible: boolean;
  onClose: () => void;
  onAddCategory: (name: string, description: string) => void;
}

const AddCategoryModal: React.FC<AddCategoryModalProps> = ({
  visible,
  onClose,
  onAddCategory
}) => {
  const [categoryName, setCategoryName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [nameError, setNameError] = useState<string | null>(null);

  useEffect(() => {
    if (visible) {
      setCategoryName('');
      setDescription('');
      setNameError(null);
    }
  }, [visible]);

  const handleAddCategory = () => {
    if (!categoryName.trim()) {
      setNameError('Category name is required');
      return;
    }

    setLoading(true);
    
    // In a real app, we would call the API here
    setTimeout(() => {
      onAddCategory(categoryName.trim(), description.trim());
      setLoading(false);
    }, 500);
  };

  return (
    <BottomSheetModal
      visible={visible}
      onClose={onClose}
      title="Add New Category"
      height="70%"
    >
            <View style={styles.container}>
        <TextInputField
          label="Category Name"
          value={categoryName}
          onChangeText={(text) => {
            setCategoryName(text);
            if (text.trim()) setNameError(null);
          }}
          placeholder="Enter category name"
          required={true}
          autoFocus={true}
        />

        <TextInputField
          label="Description (Optional)"
          value={description}
          onChangeText={setDescription}
          placeholder="Enter category description"
          multiline={true}
          numberOfLines={3}
        />

        <TouchableOpacity 
          style={[
            styles.continueButton, 
            (!categoryName.trim() || loading) && styles.continueButtonDisabled
          ]} 
          onPress={handleAddCategory}
          disabled={!categoryName.trim() || loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color={COLORS.white} />
          ) : (
            <Text style={styles.continueButtonText}>Continue</Text>
          )}
        </TouchableOpacity>
      </View>
    </BottomSheetModal>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: SPACING.md,
    flex: 1,
    justifyContent: 'space-between',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.xl,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  continueButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
  },
  addButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
    marginLeft: SPACING.sm,
  },
  addButtonDisabled: {
    backgroundColor: COLORS.primaryLight,
  },
  addButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
  },
  continueButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
    marginTop: SPACING.xl,
    marginBottom: SPACING.md,
  },
  continueButtonDisabled: {
    backgroundColor: COLORS.primaryLight,
  },
});

export default AddCategoryModal;