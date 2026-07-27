import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { fonts } from '../theme/typography';
import spacing from '../theme/spacing';

export default function TopBar({ location = 'Seattle, WA', onCartPress, cartCount = 0 }) {
  return (
    <View style={styles.wrap}>
      <View>
        <TouchableOpacity style={styles.locationRow} activeOpacity={0.7}>
          <Text style={styles.locationLabel}>Pickup from: </Text>
          <Text style={styles.locationValue}>{location}</Text>
          <Ionicons name="chevron-down" size={14} color={colors.primary} style={{ marginLeft: 2 }} />
        </TouchableOpacity>
        <Text style={styles.brand}>Bazzar</Text>
      </View>
      <TouchableOpacity onPress={onCartPress} style={styles.cartButton} activeOpacity={0.7}>
        <Ionicons name="basket-outline" size={26} color={colors.primary} />
        {cartCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{cartCount}</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    backgroundColor: colors.surface,
  },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
  locationLabel: { fontFamily: fonts.body, fontSize: 13, color: colors.neutralSoft },
  locationValue: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.primary },
  brand: { fontFamily: fonts.headline, fontSize: 26, color: colors.primary },
  cartButton: { padding: 4 },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: colors.primary,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: { color: colors.white, fontSize: 10, fontFamily: fonts.bodyBold },
});
