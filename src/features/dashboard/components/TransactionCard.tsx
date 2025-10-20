import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, FONTS, FONT_SIZES } from '../../../assets/styles/globals';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

interface TransactionCardProps {
  title: string;
  icon: any;
  onPress: () => void;
}

const TransactionCard: React.FC<TransactionCardProps> = ({ title, icon, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.iconWrapper}>
        <View style={styles.iconBackground} />
        <Image source={icon} style={styles.icon} />
      </View>
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: wp('28%'),
    height: wp('28%'),
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.sm,
    padding: SPACING.sm,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    justifyContent: 'space-between',
    marginBottom: hp('2%'),
    position: 'relative',
    overflow: 'hidden'
  },
  iconWrapper: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBackground: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#E7EFFF',
  },
  icon: {
    width: 27,
    height: 27,
    tintColor: '#4F6DFF',
    position: 'absolute',
    top: 15,
    right: 15,
  },
  title: {
    fontSize: FONT_SIZES.xs,
    color: '#666666',
    fontFamily: FONTS.medium,
    position: 'absolute',
    bottom: SPACING.sm,
    left: SPACING.sm,
    width: '80%',
    lineHeight: 16,
  },
});

export default TransactionCard;