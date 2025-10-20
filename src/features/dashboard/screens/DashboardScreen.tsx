import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { RouteProp, useNavigation } from '@react-navigation/native';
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
import TransactionCard from '../components/TransactionCard';
import DashboardLayout from '../../../components/layouts/DashboardLayout';
import DashboardHeader from '../components/DashboardHeader';


const DashboardScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('home');

  const handleMenuPress = () => {
    console.log('Menu pressed');
  };

  const handleTabPress = (tabName: string) => {
    setActiveTab(tabName);
  };

  const handleTransactionPress = (transactionType: string) => {
    console.log(`Transaction pressed: ${transactionType}`);
  };

  return (
      <View style={styles.container}>
        <DashboardHeader onMenuPress={handleMenuPress} />
        <ScrollView contentContainerStyle={styles.contentContainer}>
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>{t('dashboard.saleTransaction')}</Text>
            <View style={styles.cardsContainer}>
              <TransactionCard
                title={t('dashboard.paymentIn')}
                icon={require('../../../assets/images/Icons/payment-in.png')}
                onPress={() => handleTransactionPress('payment-in')}
              />
              <TransactionCard
                title={t('dashboard.saleReturn')}
                icon={require('../../../assets/images/Icons/sale-return.png')}
                onPress={() => handleTransactionPress('sale-return')}
              />
              <TransactionCard
                title={t('dashboard.quotation')}
                icon={require('../../../assets/images/Icons/quotation.png')}
                onPress={() => handleTransactionPress('quotation')}
              />
              <TransactionCard
                title={t('dashboard.proformaInvoice')}
                icon={require('../../../assets/images/Icons/proforma-invoice.png')}
                onPress={() => handleTransactionPress('proforma-invoice')}
              />
              <TransactionCard
                title={t('dashboard.saleOrder')}
                icon={require('../../../assets/images/Icons/sale-order.png')}
                onPress={() => handleTransactionPress('sale-order')}
              />
              <TransactionCard
                title={t('dashboard.salesInvoice')}
                icon={require('../../../assets/images/Icons/sales-invoice.png')}
                onPress={() => handleTransactionPress('sales-invoice')}
              />
            </View>
          </View>
          
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>{t('dashboard.purchaseTransaction')}</Text>
            <View style={styles.cardsContainer}>
              <TransactionCard
                title={t('dashboard.purchase')}
                icon={require('../../../assets/images/Icons/purchase.png')}
                onPress={() => handleTransactionPress('purchase')}
              />
              <TransactionCard
                title={t('dashboard.paymentOut')}
                icon={require('../../../assets/images/Icons/payment-out.png')}
                onPress={() => handleTransactionPress('payment-out')}
              />
              <TransactionCard
                title={t('dashboard.purchaseReturn')}
                icon={require('../../../assets/images/Icons/purchase-return.png')}
                onPress={() => handleTransactionPress('purchase-return')}
              />
            </View>
          </View>
          
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>{t('dashboard.otherTransaction')}</Text>
            <View style={styles.cardsContainer}>
              <TransactionCard
                title={t('dashboard.expenses')}
                icon={require('../../../assets/images/Icons/expenses.png')}
                onPress={() => handleTransactionPress('expenses')}
              />
            </View>
          </View>
        </ScrollView>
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
    backgroundColor: COLORS.white,
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: SPACING.xl,
  },
  sectionContainer: {
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 5,
    borderBottomColor: COLORS.lightGray,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.medium,
    color: COLORS.black,
    fontWeight: FONT_WEIGHTS.bold,
    marginBottom: SPACING.md,
  },
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});

export default DashboardScreen;