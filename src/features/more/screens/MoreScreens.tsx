import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SPACING, FONTS, FONT_SIZES, FONT_WEIGHTS } from '../../../assets/styles/globals';
import { useAuth } from '../../../features/auth/hooks/useAuth';
import { menuSections } from '../constants/menuData';
import ScreenHeader from '../../../components/common/ScreenHeader';

const MoreScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const { user, logout } = useAuth();
  
  // @ts-ignore
  const companyName = user?.company?.name || 'WB Pvt Limited';

  const handleLogout = async () => {
    await logout();
  };
  
  const handleMenuItemPress = (route: string) => {
    if (route === 'logout') {
      handleLogout();
      return;
    }
    
    if (route) {
      navigation.navigate(route as never);
    }
  };
  
  const handleTabPress = (tabName: string) => {
    if (tabName !== 'more') {
      if (tabName === 'home') {
        navigation.navigate('Dashboard' as never);
      } else if (tabName === 'products') {
      } else if (tabName === 'customer') {
      }
    }
  };
  
  const renderMenuItem = (item: any) => {
    return (
    <TouchableOpacity 
        key={item.id} 
        style={styles.menuItem}
        onPress={() => handleMenuItemPress(item.route)}
      >
        <View style={styles.menuItemLeft}>
          <View style={styles.iconCircleBackground}>
            <Image 
              source={item.icon} 
              style={styles.menuIcon} 
            />
          </View>
          <Text style={styles.menuText}>{t(item.title)}</Text>
        </View>
        
        <Image 
          source={require('../../../assets/images/MoreScreen/arrow.png')} 
          style={styles.arrowIcon} 
        />
      </TouchableOpacity>
    );
  };
  
  return (
    <View style={styles.container}>
    <ScreenHeader 
      title={t('common.more')} 
      showBackButton={false}
    />
      <ScrollView style={styles.scrollView}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('more.registeredCompany')}</Text>
          
          <View style={styles.companyContainer}>
            <View style={styles.companyInfo}>
              <Image 
                source={require('../../../assets/images/MoreScreen/company.png')} 
                style={styles.companyIcon} 
              />
              <Text style={styles.companyName}>{companyName}</Text>
            </View>
            
            <TouchableOpacity>
              <Image 
                source={require('../../../assets/images/MoreScreen/add-icon.png')} 
                style={styles.addIcon} 
              />
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity 
            style={styles.companyDetailsLink}
            onPress={() => {console.log("navigation  :  ",navigation.getState()); navigation.navigate('CompanyDetails')}}
          >
            <View style={styles.companyDetailsContainer}>
              <Text style={styles.companyDetailsText}>{t('more.viewCompanyDetails')}</Text>
              <Image 
                source={require('../../../assets/images/MoreScreen/arrow.png')} 
                style={[styles.arrowIcon, styles.companyDetailsArrow]} 
              />
            </View>
          </TouchableOpacity>
        </View>
        
        <View style={styles.dottedDivider} />
        
        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => []}
        >
          <View style={styles.menuItemLeft}>
            <View style={styles.iconCircleBackground}>
              <Image 
                source={require('../../../assets/images/MoreScreen/user.png')} 
                style={styles.menuIcon} 
              />
            </View>
            <Text style={styles.menuText}>{t('more.userProfile')}</Text>
          </View>
          
          <Image 
            source={require('../../../assets/images/MoreScreen/arrow.png')} 
            style={styles.arrowIcon} 
          />
        </TouchableOpacity>
        
        {menuSections.map((section, index) => (
          <React.Fragment key={section.id}>
            <View style={styles.divider} />
            
            <View>
              <Text style={styles.sectionTitle2}>{t(section.title)}</Text>
              {section.items.map(item => renderMenuItem(item))}
            </View>
          </React.Fragment>
        ))}
        
        <View style={styles.divider} />
        <TouchableOpacity 
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Image 
            source={require('../../../assets/images/MoreScreen/logout.png')} 
            style={styles.logoutIcon} 
          />
          <Text style={styles.logoutText}>{t('more.logout')}</Text>
        </TouchableOpacity>
        
        <View style={styles.footer}>
          <Image 
            source={require('../../../assets/images/Logo/WakandaBooksLogo.png')} 
            style={styles.logo} 
            resizeMode="contain"
          />
          <Text style={styles.versionText}>v18.27.0(2)</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container : {
      flex: 1,
      backgroundColor: COLORS.white,
    },
    scrollView: {
      flex: 1,
    },
    section: {
      padding: SPACING.xs,
      paddingHorizontal: SPACING.md,
    },
    sectionTitle: {
      fontSize: FONT_SIZES.sm,
      fontFamily: FONTS.medium,
      fontWeight: FONT_WEIGHTS.bold,
      color: COLORS.black,
      marginBottom: SPACING.lg,
      marginTop: SPACING.sm,
    },
    sectionTitle2 : {
        fontSize: FONT_SIZES.sm,
        fontFamily: FONTS.medium,
        fontWeight: FONT_WEIGHTS.bold,
        color: COLORS.black,
        marginLeft: SPACING.md,
        marginBottom: SPACING.md,
        marginTop: SPACING.sm,
    },
    companyContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: SPACING.sm,
      paddingRight: SPACING.sm,
    },
    companyInfo: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    companyIcon: {
      width: 30,
      height: 30,
      marginRight: SPACING.sm,
    },
    companyName: {
      fontSize: FONT_SIZES.sm,
      fontFamily: FONTS.medium,
      fontWeight: '700',
      color: COLORS.darkGray,
    },
    addIcon: {
      width: 24,
      height: 24,
    },
    companyDetailsLink: {
      marginTop: SPACING.xs,
      marginBottom: SPACING.sm,
    },
    companyDetailsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    companyDetailsText: {
      color: COLORS.primary,
      fontSize: FONT_SIZES.xs,
      fontFamily: FONTS.medium,
      fontWeight: FONT_WEIGHTS.semiBold,
      marginRight: SPACING.xs,
    },
    companyDetailsArrow: {
      marginLeft: 0,
    },
    divider: {
      height: 8,
      backgroundColor: COLORS.lightGray,
    },
    dottedDivider: {
      height: 1,
      borderStyle: 'dotted',
      borderWidth: 1,
      borderColor: COLORS.mediumGray,
      marginHorizontal: SPACING.md,
      marginVertical: SPACING.sm,
    },
    menuItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: SPACING.md,
      paddingHorizontal: SPACING.md,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.lightGray,
    },
    menuItemLeft: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    iconCircleBackground: {
      width: 30,
      height: 30,
      borderRadius: 15,
      backgroundColor: COLORS.lightGray,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: SPACING.md,
    },
    menuIcon: {
      width: 20,
      height: 20,
    },
    menuText: {
      fontSize: FONT_SIZES.md,
      fontFamily: FONTS.regular,
      color: COLORS.black,
    },
    arrowIcon: {
      width: 12,
      height: 12,
      tintColor: COLORS.primary,
      resizeMode: 'contain',
    },
    logoutButton: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: SPACING.md,
      paddingHorizontal: SPACING.md,
    },
    logoutIcon: {
      width: 30,
      height: 30,
      marginRight: SPACING.md,
      tintColor: COLORS.error,
    },
    logoutText: {
      fontSize: FONT_SIZES.md,
      fontFamily: FONTS.medium,
      color: COLORS.error,
    },
    footer: {
      alignItems: 'center',
      padding: SPACING.lg,
      marginBottom: 80,
    },
    logo: {
      width: 150,
      height: 40,
      marginBottom: SPACING.sm,
    },
    versionText: {
      fontSize: FONT_SIZES.xs,
      fontFamily: FONTS.regular,
      color: COLORS.darkGray,
    },
  });

export default MoreScreen;