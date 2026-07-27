import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import colors from '../theme/colors';
import { fonts } from '../theme/typography';
import spacing, { radius } from '../theme/spacing';

export default function PickupTimeSelector({ times, selectedId, onSelect }) {
  return (
    <View style={{ marginBottom: spacing.lg }}>
      <Text style={styles.title}>Select Pickup Time</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {times.map((t) => {
          const selected = t.id === selectedId;
          return (
            <TouchableOpacity
              key={t.id}
              style={[styles.card, selected && styles.cardSelected]}
              onPress={() => onSelect(t)}
              activeOpacity={0.8}
            >
              <Text style={[styles.label, selected && styles.labelSelected]}>{t.label}</Text>
              <Text style={[styles.time, selected && styles.labelSelected]}>{t.time}</Text>
              <Text style={[styles.duration, selected && styles.labelSelected]}>{t.duration}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: fonts.headline, fontSize: 18, color: colors.neutral, marginHorizontal: spacing.lg, marginBottom: spacing.md },
  row: { paddingHorizontal: spacing.lg, gap: spacing.md },
  card: {
    width: 110,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.md,
    alignItems: 'center',
  },
  cardSelected: { backgroundColor: colors.secondaryLight, borderColor: colors.secondary },
  label: { fontFamily: fonts.body, fontSize: 12, color: colors.neutralSoft },
  time: { fontFamily: fonts.headlineSemi, fontSize: 18, color: colors.neutral, marginVertical: 2 },
  duration: { fontFamily: fonts.body, fontSize: 11, color: colors.neutralSoft },
  labelSelected: { color: colors.secondaryDark },
});
