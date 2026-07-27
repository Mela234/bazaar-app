import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { fonts } from '../theme/typography';
import spacing, { radius } from '../theme/spacing';
import SectionHeader from './SectionHeader';

export default function QuickPickup({ items, onSelect }) {
  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <View style={styles.titleRow}>
          <Ionicons name="flash" size={18} color={colors.secondary} />
          <Text style={styles.title}>Quick Pickup</Text>
        </View>
        <View style={styles.pill}>
          <Text style={styles.pillText}>Next 2 Hrs</Text>
        </View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {items.map((item) => (
          <TouchableOpacity key={item.id} style={styles.card} onPress={() => onSelect && onSelect(item)} activeOpacity={0.8}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.cardBody}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.ready}>{item.readyIn}</Text>
              <View style={styles.slotRow}>
                <Ionicons name="time-outline" size={13} color={colors.secondary} />
                <Text style={styles.slots}>{item.slotsLeft} slots left</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { backgroundColor: colors.secondarySoft, paddingVertical: spacing.lg, marginBottom: spacing.xl },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  title: { fontFamily: fonts.headline, fontSize: 20, color: colors.neutral },
  pill: { backgroundColor: colors.secondary, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4 },
  pillText: { color: colors.white, fontFamily: fonts.bodySemiBold, fontSize: 11 },
  row: { paddingHorizontal: spacing.lg, gap: spacing.md },
  card: {
    width: 190,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  image: { width: '100%', height: 100 },
  cardBody: { padding: spacing.md },
  name: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.neutral, marginBottom: 2 },
  ready: { fontFamily: fonts.body, fontSize: 13, color: colors.neutralSoft, marginBottom: 4 },
  slotRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  slots: { fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.secondary },
});
