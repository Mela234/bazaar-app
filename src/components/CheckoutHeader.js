import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { fonts } from '../theme/typography';
import spacing from '../theme/spacing';

export default function CheckoutHeader({ onBack, cartCount = 0 }) {
  return (
    <View style={styles.wrap}>
      <TouchableOpacity style={styles.left} onPress={onBack} activeOpacity={0.7}>
        <Ionicons name="arrow-back" size={20} color={colors.primary} />
        <Text style={styles.brand}>Bazzar</Text>
      </TouchableOpacity>
      <View style={styles.right}>
        <Text style={styles.pickupLabel}>Pickup</Text>
        <View>
          <Ionicons name="basket-outline" size={22} color={colors.primary} />
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    backgroundColor: colors.surface,
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  brand: { fontFamily: fonts.headline, fontSize: 20, color: colors.primary },
  right: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  pickupLabel: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.secondary },
  badge: {
    position: 'absolute',
    top: -4,
    right: -6,
    backgroundColor: colors.primary,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: colors.white, fontSize: 9, fontFamily: fonts.bodyBold },
});
