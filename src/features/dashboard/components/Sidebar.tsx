import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  StyleSheet, 
  Image, 
  TouchableOpacity, 
  ScrollView,
  Dimensions,
  Animated
} from 'react-native';
import { COLORS, SPACING } from '../../../assets/styles/globals';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import SidebarItem from './SidebarItem';
import SidebarNestedItem from './SidebarNestedItem';
import { sidebarData, SidebarItemData } from '../constants/sidebarData';

interface SidebarProps {
  isVisible: boolean;
  onClose: () => void;
}

const Separator = () => <View style={styles.separator} />;

const Sidebar: React.FC<SidebarProps> = ({ isVisible, onClose }) => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const [expandedSections, setExpandedSections] = useState<string[]>([]);
  const [activeItem, setActiveItem] = useState<string>('Dashboard');
  const [isAnimationComplete, setIsAnimationComplete] = useState(true);
  const slideAnim = useRef(new Animated.Value(-300)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isVisible) {
        setIsAnimationComplete(false);
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0.5,
          duration: 300,
          useNativeDriver: true,
        })
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -300,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        })
      ]).start(() => setIsAnimationComplete(true));
    }
  }, [isVisible]);

  const toggleSection = (section: string) => {
    if (expandedSections.includes(section)) {
      setExpandedSections(expandedSections.filter(item => item !== section));
    } else {
      setExpandedSections([...expandedSections, section]);
    }
  };

  const handleItemPress = (item: string) => {
    setActiveItem(item);
    
    const findItem = (items: typeof sidebarData) => {
      for (const dataItem of items) {
        if (dataItem !== 'separator' && dataItem.id === item) {
          return dataItem;
        }
        if (dataItem !== 'separator' && dataItem.children) {
          const child = dataItem.children.find(c => c.id === item);
          if (child) return child;
        }
      }
      return null;
    };
    
    const selectedItem = findItem(sidebarData);
    
    if (selectedItem && selectedItem.route && selectedItem.route !== '') {
      navigation.navigate(selectedItem.route as never);
    }
    
    onClose();
  };

  const isItemActive = (item: SidebarItemData): boolean => {
    if (activeItem === item.id) return true;
    if (item.children) {
      return item.children.some(child => activeItem === child.id);
    }
    return false;
  };

  if (!isVisible && isAnimationComplete) return null;

  return (
    <View style={styles.overlay} pointerEvents={isVisible ? 'auto' : 'none'}>
      <Animated.View 
        style={[
          styles.sidebarContainer, 
          { transform: [{ translateX: slideAnim }] }
        ]}
      >
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.logoContainer}>
            <Image 
              source={require('../../../assets/images/Logo/WakandaBooksLogo.png')} 
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          {sidebarData.map((item, index) => {
            if (item === 'separator') {
              return <Separator key={`separator-${index}`} />;
            }

            const isActive = isItemActive(item);
            const isExpanded = expandedSections.includes(item.id);

            return (
              <React.Fragment key={item.id}>
                <SidebarItem 
                  title={t(item.title)}
                  icon={item.icon}
                  hasChildren={item.hasChildren}
                  isExpanded={isExpanded}
                  isActive={isActive}
                  onPress={() => item.hasChildren ? toggleSection(item.id) : handleItemPress(item.id)}
                />
                
                {item.hasChildren && isExpanded && item.children && (
                  <Animated.View style={styles.nestedContainer}>
                    {item.children.map(child => (
                      <SidebarNestedItem 
                        key={child.id}
                        title={t(child.title)}
                        isActive={activeItem === child.id}
                        onPress={() => handleItemPress(child.id)}
                      />
                    ))}
                  </Animated.View>
                )}
              </React.Fragment>
            );
          })}
        </ScrollView>
      </Animated.View>
      <Animated.View 
        style={[
          styles.overlayTouchable, 
          { opacity: fadeAnim }
        ]}
      >
        <TouchableOpacity 
          style={{ width: '100%', height: '100%' }} 
          onPress={onClose} 
          activeOpacity={1}
        />
      </Animated.View>
    </View>
  );
};

const { width } = Dimensions.get('window');
const sidebarWidth = width * 0.60;

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    zIndex: 1000,
  },
  overlayTouchable: {
    flex: 1,
    backgroundColor: 'rgba(216, 216, 216, 0.5)',
  },
  sidebarContainer: {
    width: sidebarWidth,
    backgroundColor: COLORS.white,
    height: '100%',
    shadowColor: "#000",
    shadowOffset: {
      width: 2,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    paddingVertical : 20,
  },
  scrollView: {
    flex: 1,
  },
  logoContainer: {
    alignItems: 'flex-start',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xs,
  },
  logo: {
    width: sidebarWidth * 0.6,
    height: 35,
    marginLeft: 3,
  },
  nestedContainer: {
    paddingLeft: SPACING.sm,
    backgroundColor: COLORS.white,
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.mediumGray,
    marginVertical: SPACING.xs,
    marginHorizontal: SPACING.md,
  },
});

export default Sidebar;