import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image,
  TextInput,
  Platform,
  SafeAreaView
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SPACING, FONTS, FONT_SIZES, FONT_WEIGHTS } from '../../../assets/styles/globals';
import ScreenHeader from '../../../components/common/ScreenHeader';

const CompanyDetailsScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const [companyName, setCompanyName] = useState('WakanaBooks Private Limited');
  const [contact, setContact] = useState('9078987543');
  const [email, setEmail] = useState('srinivas@gmail.com');
  const [brandName, setBrandName] = useState('WakandaBooks');
  const [pan, setPan] = useState('');
  const [alternativeContact, setAlternativeContact] = useState('9078987543');
  const [website, setWebsite] = useState('wakanda.com');
  
  const handleSaveAndUpdate = () => {
    console.log('Saving company details...');
  };
  
  const handleAddBillingAddress = () => {
    console.log('Adding billing address...');
  };
  
  const handleUploadImage = () => {
    console.log('Uploading company logo...');
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader 
        title={t('company.details')} 
        showBackButton={true}
      />
      <ScrollView style={styles.scrollView}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('more.registeredCompany')}</Text>
          
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoText}>WB</Text>
            </View>
            <TouchableOpacity 
              style={styles.addIconContainer}
              onPress={handleUploadImage}
            >
              <Image 
                source={require('../../../assets/images/MoreScreen/add-icon.png')} 
                style={styles.addIcon} 
              />
            </TouchableOpacity>
          </View>
          
          <View style={styles.formSection}>
            <Text style={styles.fieldLabel}>{t('company.name')}</Text>
            <TextInput
            style={[
                    styles.input,
                    focusedInput === 'companyName' && styles.inputFocused
                  ]}
              value={companyName}
              onChangeText={setCompanyName}
              placeholder={t('company.namePlaceholder')}
              onFocus={() => setFocusedInput('companyName')}
              onBlur={() => setFocusedInput(null)}
            />
            
            <Text style={styles.fieldLabel}>{t('company.contact')}</Text>
            <TextInput
                style={[
                    styles.input,
                    focusedInput === 'contact' && styles.inputFocused
                  ]}
              value={contact}
              onChangeText={setContact}
              keyboardType="phone-pad"
              placeholder={t('company.contactPlaceholder')}
              onFocus={() => setFocusedInput('contact')}
              onBlur={() => setFocusedInput(null)}
            />
            
            <Text style={styles.fieldLabel}>{t('company.email')}</Text>
            <TextInput
                style={[
                    styles.input,
                    focusedInput === 'email-address' && styles.inputFocused
                  ]}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              placeholder={t('company.emailPlaceholder')}
              onFocus={() => setFocusedInput('email-address')}
              onBlur={() => setFocusedInput(null)}
            />
            
            <Text style={styles.fieldLabel}>{t('company.brandName')}</Text>
            <TextInput
                style={[
                    styles.input,
                    focusedInput === 'brand' && styles.inputFocused
                  ]}
              value={brandName}
              onChangeText={setBrandName}
              placeholder={t('company.brandNamePlaceholder')}
              onFocus={() => setFocusedInput('brand')}
              onBlur={() => setFocusedInput(null)}
            />
          </View>
          
          <View style={styles.separator} />
          
          <View style={styles.billingSection}>
            <Text style={styles.sectionTitle}>{t('company.billingAddress')}</Text>
            <TouchableOpacity 
              style={styles.addBillingButton}
              onPress={handleAddBillingAddress}
            >
              <Image 
                source={require('../../../assets/images/MoreScreen/add-icon.png')} 
                style={styles.addBillingIcon} 
              />
              <Text style={styles.addBillingText}>{t('company.addBillingAddress')}</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.separator} />
          
          <View style={styles.optionalSection}>
            <Text style={styles.sectionTitle}>{t('company.optionalField')}</Text>
            
            <Text style={styles.fieldLabel}>{t('company.pan')}</Text>
            <TextInput
                style={[
                    styles.input,
                    focusedInput === 'PAN' && styles.inputFocused
                  ]}
              value={pan}
              onChangeText={setPan}
              placeholder={t('company.panPlaceholder')}
              onFocus={() => setFocusedInput('PAN')}
              onBlur={() => setFocusedInput(null)}
            />
            
            <Text style={styles.fieldLabel}>{t('company.alternativeContact')}</Text>
            <TextInput
                style={[
                    styles.input,
                    focusedInput === 'alternate' && styles.inputFocused
                  ]}
              value={alternativeContact}
              onChangeText={setAlternativeContact}
              keyboardType="phone-pad"
              placeholder={t('company.alternativeContactPlaceholder')}
              onFocus={() => setFocusedInput('alternate')}
              onBlur={() => setFocusedInput(null)}
            />
            
            <Text style={styles.fieldLabel}>{t('company.website')}</Text>
            <TextInput
                style={[
                    styles.input,
                    focusedInput === 'website' && styles.inputFocused
                  ]}
              value={website}
              onChangeText={setWebsite}
              keyboardType="url"
              placeholder={t('company.websitePlaceholder')}
              onFocus={() => setFocusedInput('website')}
              onBlur={() => setFocusedInput(null)}
            />
          </View>
          
          <View style={styles.bottomSpace} />
        </View>
      </ScrollView>
      
      <View style={styles.fixedButtonContainer}>
        <TouchableOpacity 
          style={styles.saveButton}
          onPress={handleSaveAndUpdate}
        >
          <Text style={styles.saveButtonText}>{t('company.saveAndUpdate')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollView: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  section: {
    padding: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.black,
    marginBottom: SPACING.md,
    marginTop: SPACING.sm,
  },
  logoContainer: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginVertical: SPACING.md,
    position: 'relative',
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.seconday100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: FONT_SIZES.xl,
    fontFamily: FONTS.bold,
    fontWeight: FONT_WEIGHTS.bold, 
    color: COLORS.secondary,
  },
  addIconContainer: {
    position: 'absolute',
    bottom: -5,
    right: '78%',
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 2,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  addIcon: {
    width: 24,
    height: 24,
  },
  formSection: {
    marginBottom: SPACING.lg,
  },
  fieldLabel: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.regular,
    color: COLORS.darkGray,
    marginBottom: SPACING.sm,
  },
  input: {
    height: 50,
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.regular,
    color: COLORS.black,
    borderWidth: 1,
    borderColor: COLORS.mediumGray,
  },
  inputFocused: {
    borderColor: COLORS.primary,
  },
  separator: {
    height: 8,
    backgroundColor: COLORS.lightGray,
    marginHorizontal: -SPACING.md,
    marginVertical: SPACING.md,
  },
  billingSection: {
    marginBottom: SPACING.lg,
  },
  addBillingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.white,
  },
  addBillingIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.primary,
    marginRight: SPACING.xs,
  },
  addBillingText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
  },
  optionalSection: {
    marginBottom: SPACING.lg,
  },
  bottomSpace: {
    height: 80, // Space to scroll past the fixed button
  },
  fixedButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderTopWidth: 5,
    borderTopColor: COLORS.lightGray,
    elevation: 5,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  saveButton: {
    height: 50,
    borderRadius: 8,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.bold,
    color: COLORS.white,
  },
});

export default CompanyDetailsScreen;