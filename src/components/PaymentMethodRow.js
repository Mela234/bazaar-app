import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { fonts } from '../theme/typography';
import spacing, { radius } from '../theme/spacing';

export default function PaymentMethodRow({ method, onEdit }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.left}>
        <Ionicons name="card-outline" size={20} color={colors.neutral} />
        <View>
          <Text style={styles.title}>Payment Method</Text>
          <Text style={styles.value}>{method.type} •••• {method.last4}</Text>
        </View>
      </View>
      <TouchableOpacity onPress={onEdit}>
        <Text style={styles.edit}>Edit</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    marginHorizontal: spacing.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  title: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.neutral },
  value: { fontFamily: fonts.body, fontSize: 13, color: colors.neutralSoft },
  edit: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.primary },
});
