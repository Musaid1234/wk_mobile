import React from 'react';
import { View, StyleSheet, SafeAreaView, Platform, StatusBar } from 'react-native';
import { COLORS } from '../../assets/styles/globals';
import ScreenHeader from '../common/ScreenHeader';
import BottomTabBar from '../../features/dashboard/components/BottomTabBar';

interface ScreenLayoutProps {
  children: React.ReactNode;
  title: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  activeTab?: string;
  onTabPress?: (tabName: string) => void;
  showBottomTab?: boolean;
}

const ScreenLayout: React.FC<ScreenLayoutProps> = ({
  children,
  title,
  showBackButton = true,
  onBackPress,
  activeTab = 'more',
  onTabPress = () => {},
  showBottomTab = true,
}) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor={COLORS.white}
        barStyle="dark-content"
      />
      <ScreenHeader 
        title={title} 
        showBackButton={showBackButton} 
        onBackPress={onBackPress} 
      />
      <View style={styles.content}>{children}</View>
      {showBottomTab && (
        <BottomTabBar activeTab={activeTab} onTabPress={onTabPress} />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  content: {
    flex: 1,
  },
});

export default ScreenLayout;