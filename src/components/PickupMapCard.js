import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { fonts } from '../theme/typography';
import spacing, { radius } from '../theme/spacing';

export default function PickupMapCard({ location }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: location.mapImage }} style={styles.map} />
      <View style={styles.infoRow}>
        <View style={styles.iconWrap}>
          <Ionicons name="storefront" size={18} color={colors.secondary} />
        </View>
        <View>
          <Text style={styles.name}>{location.name}</Text>
          <Text style={styles.address}>{location.address}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  map: { width: '100%', height: 160, backgroundColor: colors.border },
  infoRow: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, gap: spacing.md },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.secondarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.neutral },
  address: { fontFamily: fonts.body, fontSize: 13, color: colors.neutralSoft },
});
