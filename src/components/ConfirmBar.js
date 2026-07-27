import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { fonts } from '../theme/typography';
import spacing, { radius } from '../theme/spacing';

export default function ConfirmBar({ scheduleLabel, onConfirm, buttonLabel = 'Confirm Pickup Order' }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.scheduleRow}>
        <Text style={styles.scheduleLabel}>SCHEDULED PICKUP</Text>
        <Text style={styles.scheduleValue}>{scheduleLabel}</Text>
      </View>
      <TouchableOpacity style={styles.button} onPress={onConfirm} activeOpacity={0.85}>
        <Text style={styles.buttonText}>{buttonLabel}</Text>
        <Ionicons name="checkmark-circle" size={20} color={colors.white} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  scheduleRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.md },
  scheduleLabel: { fontFamily: fonts.bodySemiBold, fontSize: 11, color: colors.neutralSoft, letterSpacing: 0.5 },
  scheduleValue: { fontFamily: fonts.bodySemiBold, fontSize: 12, color: colors.secondary },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
  },
  buttonText: { color: colors.white, fontFamily: fonts.bodySemiBold, fontSize: 16 },
});
