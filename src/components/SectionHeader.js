import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '../theme/colors';
import { fonts } from '../theme/typography';
import spacing from '../theme/spacing';

export default function SectionHeader({ title, actionLabel, onActionPress, dark = false }) {
  return (
    <View style={styles.wrap}>
      <Text style={[styles.title, dark && { color: colors.white }]}>{title}</Text>
      {actionLabel ? (
        <TouchableOpacity onPress={onActionPress}>
          <Text style={[styles.action, dark && { color: colors.secondaryLight }]}>{actionLabel}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  title: { fontFamily: fonts.headline, fontSize: 22, color: colors.neutral },
  action: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.secondary },
});
