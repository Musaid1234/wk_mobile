import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal, ScrollView, ActivityIndicator, Image } from 'react-native';
import { COLORS, FONT_SIZES, SPACING, BORDER_RADIUS, FONTS } from '../../../assets/styles/globals';
import { CompanyType } from '../types/company.types';
import { useTranslation } from 'react-i18next';
import companyService from '../services/company.service';

type CompanyTypeBottomSheetProps = {
  visible: boolean;
  onClose: () => void;
  onSelect: (companyType: CompanyType) => void;
  onSearch: (searchTerm: string) => Promise<any>;
  companyTypes: CompanyType[];
  loading?: boolean;
  fetchCompanyTypes: () => Promise<void>
};  

const CompanyTypeBottomSheet = ({ 
  visible, 
  onClose, 
  onSelect, 
  onSearch,
  companyTypes,
  loading = false,
  fetchCompanyTypes
}: CompanyTypeBottomSheetProps) => {
  const { t } = useTranslation();
  const [searchText, setSearchText] = useState('');
  const [selectedTypeId, setSelectedTypeId] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<CompanyType[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchTimeoutId, setSearchTimeoutId] = useState<NodeJS.Timeout | null>(null);
  const [creatingType, setCreatingType] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);

  useEffect(() => {
    if (visible) {
      setSearchText('');
      setSelectedTypeId(null);
      setSearchResults([]);
    }
  }, [visible]);

  useEffect(() => {
    if (visible) {
      fetchCompanyTypes();
    }
  }, [visible, fetchCompanyTypes]);


  useEffect(() => {
    if (searchTimeoutId) {
      clearTimeout(searchTimeoutId);
    }

    if (searchText.trim().length > 0) {
      const timeoutId = setTimeout(async () => {
        setSearching(true);
        try {
          const results = await onSearch(searchText);
          setSearchResults(results);
        } catch (error) {
          console.error('Error searching company types:', error);
        } finally {
          setSearching(false);
        }
      }, 500);
      
      setSearchTimeoutId(timeoutId);
    } else {
      setSearchResults([]);
    }

    return () => {
      if (searchTimeoutId) {
        clearTimeout(searchTimeoutId);
      }
    };
  }, [searchText, onSearch]);



  const handleSelect = (type: CompanyType) => {
    setSelectedTypeId(type.id);
  };

  const handleContinue = () => {
    const selectedType = [...companyTypes, ...searchResults].find(
      type => type.id === selectedTypeId
    );

    if (selectedType) {
      onSelect(selectedType);
    }
  };

  const handleCreateAndSelectType = async () => {
    if (!searchText.trim()) return;
    
    setCreatingType(true);
    try {
      const response = await companyService.createCompanyType({
        name: searchText.trim()
      });
      
      if (response.success && response.data) {
        await fetchCompanyTypes();
        setSearchText('');
        setSearchResults([]);
        setTimeout(() => {
          const newType = response.data;
          setSelectedTypeId(newType.id);
          onSelect(newType);
          onClose();
        }, 300);
      }
    } catch (error) {
      console.error('Error creating company type:', error);
    } finally {
      setCreatingType(false);
    }
  };

  const typesToDisplay = searchText.trim().length > 0 ? searchResults : companyTypes;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity 
        style={styles.overlay} 
        activeOpacity={1} 
        onPress={onClose}
      >
        <View style={styles.container} onStartShouldSetResponder={() => true}>
          <View style={styles.handle} />
          <Text style={styles.title}>{t('createBusiness.selectCompanyType')}</Text>
          
          <View style={styles.searchContainer}>
            <View style={styles.searchInputWrapper}>
              <Image
                source={require('../../../assets/images/Icons/search.png')}
                style={styles.searchIcon}
              />
              <TextInput
                style={[
                  styles.searchInput,
                  isInputFocused && styles.searchInputFocused
                ]}
                placeholder={t('common.searchHere')}
                value={searchText}
                onChangeText={setSearchText}
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
              />
            </View>
            {searching && (
              <ActivityIndicator 
                size="small" 
                color={COLORS.primary} 
                style={styles.searchingIndicator} 
              />
            )}
          </View>
          
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={COLORS.primary} />
              <Text style={styles.loadingText}>{t('common.loading')}</Text>
            </View>
          ) : (
            <ScrollView style={styles.chipsList}>
              <View style={styles.chipsContainer}>
                {typesToDisplay.length > 0 ? (
                  typesToDisplay.map((type) => (
                    <TouchableOpacity
                      key={type.id}
                      style={[styles.chip, selectedTypeId === type.id && styles.selectedChip]}
                      onPress={() => handleSelect(type)}
                    >
                      <Text style={[styles.chipText, selectedTypeId === type.id && styles.selectedChipText]}>
                        {type.name}
                      </Text>
                    </TouchableOpacity>
                  ))
                ) : searchText.trim().length > 0 && !searching ? (
                  <View style={styles.noResultsWrapper}>
          <View style={styles.noResultsContainer}>
            <Text style={styles.noResultsText}>
              {t('common.noResultsFound')}
            </Text>
            <TouchableOpacity
              style={styles.createTypeButton}
              onPress={handleCreateAndSelectType}
              disabled={creatingType}
            >
              {creatingType ? (
                <ActivityIndicator size="small" color={COLORS.white} />
              ) : (
                <Text style={styles.createTypeButtonText}>
                  {t('createBusiness.createNewType')}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      ) : null}
              </View>
            </ScrollView>
          )}
          
          <TouchableOpacity
            style={[styles.button, !selectedTypeId && styles.buttonDisabled]}
            disabled={!selectedTypeId}
            onPress={handleContinue}
          >
            <Text style={styles.buttonText}>{t('common.continue')}</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: BORDER_RADIUS.lg,
    borderTopRightRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xl,
    height: '80%',
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: COLORS.mediumGray,
    borderRadius: BORDER_RADIUS.full,
    alignSelf: 'center',
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 600,
    color: COLORS.black,
    marginBottom: SPACING.md,
  },
  searchInput: {
    backgroundColor: COLORS.lightGray,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.xl + SPACING.md,
    paddingVertical: SPACING.sm,
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    marginBottom: SPACING.md,
    width: '100%',
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  searchInputFocused: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.white,
  },
  searchInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    position: 'relative',
  },
  searchIcon: {
    width: 20,
    height: 20,
    position: 'absolute',
    left: SPACING.md,
    zIndex: 1,
    top: '21%',
  },
  chipsList: {
    flex: 1,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    paddingBottom: SPACING.xl,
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
  searchingIndicator: {
    position: 'absolute',
    right: SPACING.md,
  },
  selectedChipText: {
    color: COLORS.white,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  button: {
    width: '100%',
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  buttonDisabled: {
    backgroundColor: COLORS.primaryLight,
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
  },
  loadingText: {
    marginTop: SPACING.sm,
    color: COLORS.darkGray,
    fontSize: FONT_SIZES.md,
  },
  noResultsText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.darkGray,
    textAlign: 'center',
    marginBottom: SPACING.md,
    fontFamily: FONTS.medium,
  },
  noResultsWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  noResultsContainer: {
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    width: '80%',
  },
  createTypeButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.sm,
    width: '100%',
    alignItems: 'center',
  },
  createTypeButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
  },
});

export default CompanyTypeBottomSheet;