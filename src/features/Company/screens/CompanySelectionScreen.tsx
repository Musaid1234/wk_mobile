import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/main';
import {
  COLORS,
  FONT_SIZES,
  SPACING,
  BORDER_RADIUS,
  FONT_WEIGHTS,
  FONTS,
} from '../../../assets/styles/globals';
import Header from '../../../components/common/Header';
import { commonStyles } from '../../../assets/styles/components';
import { useAuth } from '../../../features/auth/hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';

type NavigationProps = NativeStackNavigationProp<RootStackParamList, 'CompanySelection'>;
type RouteProps = RouteProp<RootStackParamList, 'CompanySelection'>;

type Company = {
  id: string;
  name: string;
  type: string;
  location: string;
};

const CompanySelectionScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProps>();
  const route = useRoute<RouteProps>();
  const { logout, authenticate } = useAuth();

  const mockCompanies: Company[] = [
    { id: '1', name: 'Palma Central', type: 'E-Commerce', location: 'CONAKRY' },
    { id: '2', name: 'Palma Enterprises', type: 'E-Commerce', location: 'CONAKRY' },
  ];

  const [selectedCompany, setSelectedCompany] = useState<Company | null>(mockCompanies[0]);


  const handleChangeNumber = async () => {
    try {
      const { phoneNumber } = route.params;
      const { countryCode } = route.params;
      navigation.navigate('Onboarding', {
        phoneNumber: phoneNumber,
        countryCode: countryCode,
      });
      await logout();
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const handleConfirm = () => {
    authenticate()
  };
  

  return (
    <View style={styles.mainContainer}>
      <Image
        source={require('../../../assets/images/background/pattern.png')}
        style={commonStyles.backgroundPattern}
      />
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.contentContainer}>
          <Header showLanguageToggle={true} />
          <View style={styles.content}>
            <Text style={styles.title}>
              {t('company.foundCompaniesStart')}{' '}
              <Text style={styles.boldText}>{mockCompanies.length}</Text>{' '}
              {t('company.foundCompaniesEnd')}{' '}
              <Text style={styles.boldText}>{route.params?.phoneNumber ?? ''}</Text>
            </Text>
            {mockCompanies.map(company => (
              <TouchableOpacity
                key={company.id}
                style={[
                  styles.companyCard,
                  selectedCompany?.id === company.id && styles.selectedCard,
                ]}
                onPress={() => setSelectedCompany(company)}>
                <Image
                  source={require('../../../assets/images/MultiBusinessScreen/Group.png')}
                  style={styles.companyIcon}
                />
                <View style={styles.companyInfo}>
                  <Text style={styles.companyName}>{company.name}</Text>
                  <Text style={styles.companyType}>{company.type}</Text>
                  <View style={styles.locationContainer}>
                    <Image
                      source={require('../../../assets/images/Icons/location.png')}
                      style={styles.locationIcon}
                    />
                    <Text style={styles.companyType}>{company.location}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={[styles.confirmButton, !selectedCompany && styles.disabledButton]}
            disabled={!selectedCompany}
            onPress={handleConfirm}>
            <Text style={styles.confirmButtonText}>{t('company.confirm')}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleChangeNumber}
            style={styles.changeNumberLink}>
            <Text style={styles.changeNumberText}>{t('company.changeNumber')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 50 : 35,
  },
  contentContainer: {
    flexGrow: 1,
  },
  content: {
    padding: SPACING.md,
    marginTop: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.black,
    marginBottom: SPACING.xl,
    fontFamily: FONTS.medium,
  },
  companyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.mediumGray,
    marginBottom: SPACING.md,
    backgroundColor: COLORS.white,
  },
  companyIcon: {
    width: 61,
    height: 61,
    marginRight: SPACING.md,
  },
  companyInfo: {
    flex: 1,
  },
  companyName: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.black,
    marginBottom: SPACING.xs,
    fontFamily: FONTS.medium,
  },
  companyType: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.darkGray,
    fontFamily: FONTS.medium,
  },
  confirmButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
    marginHorizontal: SPACING.md,
    marginTop: SPACING.xl,
  },
  disabledButton: {
    backgroundColor: COLORS.primaryLight,
  },
  confirmButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    fontFamily: FONTS.medium,
  },
  changeNumberLink: {
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  changeNumberText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.semiBold,
    // @ts-ignore
    underlineColor: COLORS.primary,
    textDecorationLine: 'underline',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  locationIcon: {
    width: 12,
    height: 14,
    resizeMode: 'contain',
    marginRight: SPACING.xs,
  },
  bottomContainer: {
    padding: SPACING.md,
    paddingBottom: Platform.OS === 'ios' ? 34 : SPACING.xl,
    backgroundColor: COLORS.white,
  },
  selectedCard: {
    borderColor: COLORS.primary,
    borderWidth: 2,
  },
  boldText: {
    fontWeight: FONT_WEIGHTS.bold,
    fontFamily: FONTS.medium,
  },
});

export default CompanySelectionScreen;
