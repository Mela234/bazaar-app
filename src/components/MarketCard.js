import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { fonts } from '../theme/typography';
import spacing, { radius } from '../theme/spacing';

export default function MarketCard({ market, onPress, style }) {
  return (
    <TouchableOpacity style={[styles.card, style]} onPress={onPress} activeOpacity={0.85}>
      <Image source={{ uri: market.image }} style={styles.image} />
      <Text style={styles.name}>{market.name}</Text>
      <Text style={styles.meta}>{market.cuisine} • {market.distance}</Text>
      <View style={styles.ratingRow}>
        <Ionicons name="star" size={13} color={colors.tertiary} />
        <Text style={styles.rating}>{market.rating}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1 },
  image: { width: '100%', height: 120, borderRadius: radius.md, marginBottom: spacing.sm, backgroundColor: colors.border },
  name: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.neutral },
  meta: { fontFamily: fonts.body, fontSize: 13, color: colors.neutralSoft, marginBottom: 4 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rating: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.neutral },
});
