// src/features/products/components/common/BottomSheetModal.tsx

import React, { ReactNode } from 'react';
import { 
  View, 
  Text, 
  Modal, 
  StyleSheet, 
  TouchableOpacity, 
  TouchableWithoutFeedback,
  Dimensions,
  ScrollView,
  ActivityIndicator,
  FlatList
} from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, FONTS, FONT_SIZES, FONT_WEIGHTS } from '../../assets/styles/globals';

interface BottomSheetModalProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  loading?: boolean;
  height?: number | string;
  flatListProps?: any;
}

const BottomSheetModal: React.FC<BottomSheetModalProps> = ({ 
  visible, 
  onClose, 
  title, 
  children, 
  loading = false,
  height = '80%',
  flatListProps
}) => {
  const screenHeight = Dimensions.get('window').height;
  const modalHeight = typeof height === 'number' ? height : screenHeight * 0.8;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View 
              style={[
                styles.container, 
                // @ts-ignore
                { height: typeof height === 'string' ? height : modalHeight }
              ]}
            >
              <View style={styles.headerContainer}>
                <Text style={styles.title}>{title}</Text>
                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                  <Text style={styles.closeIcon}>×</Text>
                </TouchableOpacity>
              </View>
              
              {loading ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="large" color={COLORS.primary} />
                  <Text style={styles.loadingText}>Loading...</Text>
                </View>
              ) : flatListProps ? (
                <FlatList
                  {...flatListProps}
                  style={styles.content}
                />
              ) : (
                <ScrollView style={styles.content}>
                  {children}
                </ScrollView>
              )}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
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
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: SPACING.sm,
    paddingTop: SPACING.sm, 
    paddingBottom: SPACING.md,
    borderBottomWidth: 3,
    borderBottomColor: COLORS.mediumGray,
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.mediumGray,
    opacity: 0.2,
    width: '100%',
    position: 'absolute',
    bottom: 0,
  },
  title: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.medium,
    color: COLORS.black,
    textAlign: 'center',
    fontWeight: FONT_WEIGHTS.bold,
  },
  closeButton: {
    position: 'absolute',
    right: 0,
    top: 0,
    padding: SPACING.xs,
    borderRadius: 20,
    backgroundColor: COLORS.mediumGray,
    width: 35,
    height: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: {
    fontSize: 24,
    color: COLORS.white,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 24,
  },
  content: {
    flex: 1,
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
    fontFamily: FONTS.medium,
  },
});

export default BottomSheetModal;