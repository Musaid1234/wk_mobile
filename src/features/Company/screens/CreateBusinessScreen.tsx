import React, { useCallback, useState } from 'react';
import { 
  View, 
  Image, 
  StyleSheet, 
  Platform, 
  Alert,
  BackHandler,
  ScrollView
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { COLORS } from '../../../assets/styles/globals';
import Header from '../../../components/common/Header';
import Stepper from '../components/Stepper';
import { commonStyles } from '../../../assets/styles/components';
import CompanyNameStep from '../components/CompanyNameStep';
import CompanyTypeStep from '../components/CompanyTypeStep';
import CompanyLocationStep from '../components/CompanyLocationStep';
import { useCompany } from '../hooks/useComapny';
import { KeyboardAvoidingView } from 'react-native';
import Toast from '../../../components/common/Toast';
import { useAuth } from '../../auth/hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';



const CreateBusinessScreen = () => {
  const { t } = useTranslation();
  const {
    loading,
    error,
    companyTypes,
    businessData,
    fetchCompanyTypes,
    searchCompanyTypes,
    updateBusinessData,
    goToNextStep,
    goToPreviousStep,
    createBusiness
  } = useCompany();
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const navigation = useNavigation();
  const {authenticate} = useAuth()
  
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (businessData.step > 1) {
          goToPreviousStep();
          return true;
        }
        return false;
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () => subscription.remove();
    }, [businessData.step, goToPreviousStep])
  );

  const handleSubmit = async () => {
    try {
      await createBusiness();
      setShowSuccessToast(true);
      
      const phoneData = await AsyncStorage.getItem('phoneData');
      if (phoneData) {
        navigation.reset({
          index: 0,
          routes: [{ 
            name: 'CompanySelection',
            params: JSON.parse(phoneData)
          }],
        });
      } else {
        await authenticate();
      }
    } catch (error) {
      Alert.alert(
        t('common.error'),
        typeof error === 'string' ? error : (error instanceof Error ? error.message : t('createBusiness.createError')),
        [{ text: t('common.ok') }]
      );
    }
  };

  if (error) {
    Alert.alert(
      t('common.error'),
      error,
      [{ text: t('common.ok'), onPress: () => updateBusinessData({ step: 1 }) }]
    );
  }

  const renderStep = () => {
    switch (businessData.step) {
      case 1:
        return (
          <CompanyNameStep 
            businessData={businessData}
            updateBusinessData={updateBusinessData}
            onNext={goToNextStep}
            loading={loading}
          />
        );
      case 2:
        return (
          <CompanyTypeStep 
            businessData={businessData}
            updateBusinessData={updateBusinessData}
            onNext={goToNextStep}
            loading={loading}
            companyTypes={companyTypes}
            fetchCompanyTypes={fetchCompanyTypes}
            searchCompanyTypes={searchCompanyTypes}
          />
        );
      case 3:
        return (
          <CompanyLocationStep 
            businessData={businessData}
            updateBusinessData={updateBusinessData}
            onSubmit={handleSubmit}
            loading={loading}
          />
        );
      default:
        return (
          <CompanyNameStep 
            businessData={businessData}
            updateBusinessData={updateBusinessData}
            onNext={goToNextStep}
            loading={loading}
          />
        );
    }
  };

  const handleStepPress = (step: number) => {
    updateBusinessData({ step });
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
            <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        bounces={false}
      >
      <View style={styles.container}>
        {showSuccessToast && (
          <Toast message={t('createBusiness.successMessage')} type="success" />
        )}
        <Image
          source={require('../../../assets/images/background/pattern.png')}
          style={commonStyles.backgroundPattern}
        />
        <Header showLanguageToggle={true} />
        <Stepper currentStep={businessData.step} totalSteps={3} onStepPress={handleStepPress} />
        {renderStep()}
      </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingTop: Platform.OS === 'ios' ? 50 : 35,
  },
});

export default CreateBusinessScreen;