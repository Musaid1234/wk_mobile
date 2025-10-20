import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONT_WEIGHTS, FONTS } from '../../../assets/styles/globals';
import CompanyTypeBottomSheet from './CompanyTypeBottomSheet';
import { BusinessFormData, CompanyType } from '../types/company.types';

type CompanyTypeStepProps = {
  businessData: BusinessFormData;
  updateBusinessData: (data: Partial<BusinessFormData>) => void;
  onNext: () => void;
  loading?: boolean;
  companyTypes: CompanyType[];
  fetchCompanyTypes: () => Promise<any>;
  searchCompanyTypes: (searchTerm: string) => Promise<any>;
};

const CompanyTypeStep = ({ 
  businessData, 
  updateBusinessData, 
  onNext,
  loading = false,
  companyTypes,
  fetchCompanyTypes,
  searchCompanyTypes
}: CompanyTypeStepProps) => {
  const { t } = useTranslation();
  const [selectedType, setSelectedType] = useState('');
  const [isBottomSheetVisible, setIsBottomSheetVisible] = useState(false);
  const [fetchingTypes, setFetchingTypes] = useState(false);

  useEffect(() => {
    if (isBottomSheetVisible) {
      refreshCompanyTypes();
    }
  }, [isBottomSheetVisible]);
  
  useEffect(() => {
    refreshCompanyTypes();
  }, []);

  const handleTypeSelect = (companyType: CompanyType) => {
    try {
      if (!companyType || !companyType.id) {
        console.error('Invalid company type selected:', companyType);
        return;
      }
      
      updateBusinessData({ 
        companyTypeId: companyType.id,
        typeName: companyType.name
      });
      
      setIsBottomSheetVisible(false);
    } catch (error) {
      console.error('Error selecting company type:', error);
    }
  };

  const handleCustomTypeSelect = (typeName: string) => {
    updateBusinessData({ typeName });
    setIsBottomSheetVisible(false);
  };

  const handleNext = () => {
    if (businessData.typeName) {
      onNext();
    }
  };

  const getDisplayTypes = () => {
    const types = [...companyTypes];
    if (businessData.companyTypeId) {
      const selectedTypeIndex = types.findIndex(t => t.id === businessData.companyTypeId);
      if (selectedTypeIndex > -1) {
        const selectedType = types.splice(selectedTypeIndex, 1)[0];
        types.unshift(selectedType);
      }
    }
    return types.slice(0, 5);
  };

  const refreshCompanyTypes = async () => {
    setFetchingTypes(true);
    try {
      await fetchCompanyTypes();
    } catch (error) {
      console.error('Failed to fetch company types:', error);
    } finally {
      setFetchingTypes(false);
    }
  };
  
  const displayTypes = getDisplayTypes();

  return (
    <View style={styles.content}>
      <Image
        source={require('../../../assets/images/CreateBusinessScreen/companytype.png')}
        style={[styles.image, { width: 232, height: 232 }]}
      />
      <View style={styles.textContainer}>
        <Text style={styles.helpText}>{t('createBusiness.helpText')}</Text>
        <Text style={styles.label}>{t('createBusiness.companyTypeLabel')}</Text>
      </View>

      {fetchingTypes ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>{t('common.loading')}</Text>
        </View>
      ) : (
        <View style={styles.chipsContainer}>
          {displayTypes.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[
                styles.chip, 
                businessData.companyTypeId === type.id && styles.selectedChip
              ]}
              onPress={() => handleTypeSelect(type)}>
              <Text 
                style={[
                  styles.chipText, 
                  businessData.companyTypeId === type.id && styles.selectedChipText
                ]}
              >
                {type.name}
              </Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            onPress={() => setIsBottomSheetVisible(true)}
            style={styles.othersLink}>
            <Text style={styles.othersText}>{t('common.others')}</Text>
          </TouchableOpacity>
        </View>
      )}

      <TouchableOpacity
        style={[
          styles.button, 
          (!businessData.typeName || loading) && styles.buttonDisabled
        ]}
        disabled={!businessData.typeName || loading}
        onPress={handleNext}>
        <Text style={styles.buttonText}>
          {loading ? t('common.loading') : t('common.continue')}
        </Text>
      </TouchableOpacity>

      <CompanyTypeBottomSheet
        visible={isBottomSheetVisible}
        onClose={() => setIsBottomSheetVisible(false)}
        onSelect={handleTypeSelect}
        onSearch={searchCompanyTypes}
        companyTypes={companyTypes}
        loading={fetchingTypes}
        fetchCompanyTypes={fetchCompanyTypes}
      />
    </View>
  );
};

const styles = StyleSheet.create({
    content: {
      flex: 1,
      alignItems: 'center',
      paddingHorizontal: SPACING.lg,
    },
    image: {
      width: 232,
      height: 232,
      resizeMode: 'contain',
      marginVertical: SPACING.xxl,
    },
    textContainer: {
      alignSelf: 'flex-start',
      marginBottom: SPACING.md,
      marginTop: SPACING.md,
    },
    helpText: {
      fontSize: FONT_SIZES.md,
      color: COLORS.black,
      marginBottom: SPACING.sm,
      fontFamily: FONTS.regular,
    },
    label: {
      fontSize: FONT_SIZES.lg,
      color: COLORS.primary,
      fontWeight: FONT_WEIGHTS.semiBold,
      marginBottom: SPACING.sm,
    },
    chipsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'flex-start',
      width: '100%',
      marginBottom: SPACING.xl,
      gap: SPACING.md,
    },
    chip: {
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.sm,
      backgroundColor: COLORS.lightGray,
      borderRadius: BORDER_RADIUS.sm,
      borderWidth: 1,
      borderColor: COLORS.white100,
    },
    selectedChip: {
      backgroundColor: COLORS.primary,
      borderColor: COLORS.primary,
    },
    chipText: {
      fontSize: FONT_SIZES.sm,
      color: COLORS.darkGray,
      fontFamily: FONTS.medium,
    },
    selectedChipText: {
      color: COLORS.white,
    },
    button: {
      width: '100%',
      backgroundColor: COLORS.primary,
      paddingVertical: SPACING.md,
      borderRadius: BORDER_RADIUS.sm,
      alignItems: 'center',
    },
    buttonDisabled: {
      backgroundColor: COLORS.primaryLight,
    },
    othersLink: {
        paddingVertical: SPACING.xs,
    },
    othersText: {
        color: COLORS.primary,
        fontSize: FONT_SIZES.sm,
        fontFamily: FONTS.medium,
      },
    buttonText: {
      color: COLORS.white,
      fontSize: FONT_SIZES.md,
      fontFamily: FONTS.medium,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: SPACING.lg,
    },
    loadingText: {
      marginTop: SPACING.sm,
      color: COLORS.darkGray,
      fontSize: FONT_SIZES.md,
      fontFamily: FONTS.medium,
    },
  });

export default CompanyTypeStep;