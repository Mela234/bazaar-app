import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { fonts } from '../theme/typography';
import spacing, { radius } from '../theme/spacing';

const menuItems = [
  { id: 'addresses', label: 'Pickup Addresses', icon: 'location-outline' },
  { id: 'payment', label: 'Payment Methods', icon: 'card-outline' },
  { id: 'preferences', label: 'Cultural Preferences', icon: 'heart-outline' },
  { id: 'notifications', label: 'Notifications', icon: 'notifications-outline' },
  { id: 'help', label: 'Help & Support', icon: 'help-circle-outline' },
];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={28} color={colors.white} />
        </View>
        <View>
          <Text style={styles.name}>Jordan Lee</Text>
          <Text style={styles.email}>jordan.lee@email.com</Text>
        </View>
      </View>

      <View style={styles.menu}>
        {menuItems.map((item) => (
          <TouchableOpacity key={item.id} style={styles.menuRow} activeOpacity={0.7}>
            <Ionicons name={item.icon} size={20} color={colors.neutral} />
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.neutralFaint} style={{ marginLeft: 'auto' }} />
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { fontFamily: fonts.headline, fontSize: 18, color: colors.neutral },
  email: { fontFamily: fonts.body, fontSize: 13, color: colors.neutralSoft },
  menu: { paddingHorizontal: spacing.lg },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuLabel: { fontFamily: fonts.bodyMedium, fontSize: 15, color: colors.neutral },
});
