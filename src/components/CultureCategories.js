import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import colors from '../theme/colors';
import { fonts } from '../theme/typography';
import spacing from '../theme/spacing';
import SectionHeader from './SectionHeader';

export default function CultureCategories({ categories, onSeeAll, onSelect }) {
  return (
    <View style={{ marginBottom: spacing.xl }}>
      <SectionHeader title="Culture Categories" actionLabel="See All" onActionPress={onSeeAll} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {categories.map((cat) => (
          <TouchableOpacity key={cat.id} style={styles.item} onPress={() => onSelect && onSelect(cat)} activeOpacity={0.7}>
            <Image source={{ uri: cat.image }} style={styles.circle} />
            <Text style={styles.label}>{cat.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: spacing.lg, gap: spacing.lg },
  item: { alignItems: 'center', width: 72 },
  circle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginBottom: spacing.xs,
    backgroundColor: colors.border,
  },
  label: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.neutral, textAlign: 'center' },
});
