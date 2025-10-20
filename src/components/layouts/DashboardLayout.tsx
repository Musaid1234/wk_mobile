import React from 'react';
import { View, StyleSheet, SafeAreaView, Platform } from 'react-native';
import { COLORS } from '../../assets/styles/globals';
import DashboardHeader from '../../features/dashboard/components/DashboardHeader';
import BottomTabBar from '../../features/dashboard/components/BottomTabBar';

interface DashboardLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabPress: (tabName: string) => void;
  onMenuPress: () => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  activeTab,
  onTabPress,
  onMenuPress,
}) => {
  return (
    <SafeAreaView style={styles.container}>
      <DashboardHeader onMenuPress={onMenuPress} />
      <View style={styles.content}>{children}</View>
      <BottomTabBar activeTab={activeTab} onTabPress={onTabPress} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingTop: Platform.OS === 'ios' ? 50 : 35,
  },
  content: {
    flex: 1,
  },
});

export default DashboardLayout;