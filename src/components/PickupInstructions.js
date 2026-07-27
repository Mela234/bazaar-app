import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { fonts } from '../theme/typography';
import spacing, { radius } from '../theme/spacing';

export default function PickupInstructions({ text }) {
  return (
    <View style={styles.wrap}>
      <Ionicons name="car" size={18} color={colors.secondary} style={{ marginTop: 2 }} />
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>Pickup Instructions</Text>
        <Text style={styles.body}>{text}</Text>
      </View>
    </View>
  );
}

PickupInstructions.defaultProps = {
  text: 'Park in designated spot #3. Once parked, tap "I\'m Here" in the app or call the store.',
};

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    gap: spacing.sm,
    backgroundColor: colors.secondarySoft,
    marginHorizontal: spacing.lg,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  title: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.secondaryDark, marginBottom: 4 },
  body: { fontFamily: fonts.body, fontSize: 13, color: colors.secondaryDark, lineHeight: 18 },
});
