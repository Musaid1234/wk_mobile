import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, ActivityIndicator, Image } from 'react-native';
import { Text } from 'react-native';
import { COLORS, FONT_SIZES, FONTS } from '../assets/styles/globals';

import OnboardingScreen from '../features/auth/screens/OnboardingScreen';
import OTPVerificationScreen from '../features/auth/screens/OTPVerificationScreen';
import CompanySelectionScreen from '../features/Company/screens/CompanySelectionScreen';
import CreateBusinessScreen from '../features/Company/screens/CreateBusinessScreen';
import { useAuth } from '../features/auth/hooks/useAuth';
import DashboardScreen from '../features/dashboard/screens/DashboardScreen';
import MoreScreen from '../features/more/screens/MoreScreens';
import CompanyDetailsScreen from '../features/Company/screens/CompanyDetailsScreen';
import ProductsScreen from '../features/products/screens/ProductsScreens';
import AddProductScreen from '../features/products/screens/AddProductScreen';
import { useTranslation } from 'react-i18next';
import CustomBottomTabs from './CustomBottomTabs';

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  Onboarding: {
    phoneNumber?: string;
    countryCode?: string;
  } | undefined;
  OTPVerification: {
    phoneNumber: string;
    countryCode: string;
    resendTimer: number;
  };
  CompanySelection: {
    phoneNumber?: string;
    countryCode?: string;
  };
  CreateBusiness: undefined;
  CompanyDetails: undefined;
  AddProduct: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  Products: undefined;
  Customer: undefined;
  More: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
  const { t } = useTranslation();
  
  return (
    <Tab.Navigator
      tabBar={props => <CustomBottomTabs {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen 
        name="Dashboard" 
        component={DashboardScreen} 
      />
      <Tab.Screen 
        name="Products" 
        component={ProductsScreen} 
        navigationKey='Products'
      />
      <Tab.Screen 
        name="Customer" 
        component={() => <View style={{ flex: 1, backgroundColor: COLORS.white }} />} 
      />
      <Tab.Screen 
        name="More" 
        component={MoreScreen} 
      />
    </Tab.Navigator>
  );
}

const AppNavigator = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <>
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
            <Stack.Screen name="CompanySelection" component={CompanySelectionScreen} />
            <Stack.Screen name="CreateBusiness" component={CreateBusinessScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="CompanyDetails" component={CompanyDetailsScreen} />
            <Stack.Screen name="AddProduct" component={AddProductScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;