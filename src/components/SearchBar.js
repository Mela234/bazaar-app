import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { fonts } from '../theme/typography';
import spacing, { radius } from '../theme/spacing';

export default function SearchBar({ placeholder = 'Search markets or specific items...', value, onChangeText }) {
  return (
    <View style={styles.wrap}>
      <Ionicons name="search" size={18} color={colors.neutralFaint} style={{ marginRight: 8 }} />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={colors.neutralFaint}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    height: 46,
  },
  input: { flex: 1, fontFamily: fonts.body, fontSize: 15, color: colors.neutral },
});
