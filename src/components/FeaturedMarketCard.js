import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { fonts } from '../theme/typography';
import spacing, { radius } from '../theme/spacing';

export default function FeaturedMarketCard({ market, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <Image source={{ uri: market.image }} style={styles.image} />
      <View style={styles.overlay} />
      {market.tag ? (
        <View style={styles.tag}>
          <Text style={styles.tagText}>{market.tag}</Text>
        </View>
      ) : null}
      <View style={styles.textBlock}>
        <Text style={styles.name}>{market.name}</Text>
        <Text style={styles.meta}>{market.cuisine} • {market.distance}</Text>
      </View>
      <View style={styles.arrowButton}>
        <Ionicons name="arrow-forward" size={20} color={colors.primary} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.lg,
    borderRadius: radius.lg,
    overflow: 'hidden',
    height: 220,
    justifyContent: 'flex-end',
    marginBottom: spacing.xl,
    backgroundColor: colors.neutral,
  },
  image: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.28)',
  },
  tag: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    backgroundColor: colors.tertiary,
    borderRadius: radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: { fontFamily: fonts.bodySemiBold, fontSize: 12, color: colors.neutral },
  textBlock: { padding: spacing.lg, paddingRight: 70 },
  name: { fontFamily: fonts.headline, fontSize: 24, color: colors.white, marginBottom: 4 },
  meta: { fontFamily: fonts.bodyMedium, fontSize: 14, color: colors.white },
  arrowButton: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.lg,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
