import React from 'react';
import { View, Text, StyleSheet, FlatList, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { fonts } from '../theme/typography';
import spacing, { radius } from '../theme/spacing';

const pastOrders = [
  { id: '1', market: 'Habesha Market', date: 'Today, 9:12 AM', status: 'Ready for pickup', total: '$18.40' },
  { id: '2', market: 'Saffron & Spice House', date: 'Jul 22', status: 'Completed', total: '$32.10' },
  { id: '3', market: 'La Esperanza', date: 'Jul 15', status: 'Completed', total: '$14.75' },
];

function OrderRow({ item }) {
  const isActive = item.status === 'Ready for pickup';
  return (
    <View style={styles.row}>
      <View style={styles.iconWrap}>
        <Ionicons name="bag-handle-outline" size={20} color={colors.secondary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.market}>{item.market}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={styles.total}>{item.total}</Text>
        <Text style={[styles.status, isActive && styles.statusActive]}>{item.status}</Text>
      </View>
    </View>
  );
}

export default function OrdersScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Orders</Text>
      </View>
      <FlatList
        data={pastOrders}
        keyExtractor={(item) => item.id}
        renderItem={OrderRow}
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.xl }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.md },
  headerTitle: { fontFamily: fonts.headline, fontSize: 26, color: colors.neutral },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.secondarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  market: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.neutral },
  date: { fontFamily: fonts.body, fontSize: 13, color: colors.neutralSoft },
  total: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.neutral },
  status: { fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.neutralSoft },
  statusActive: { color: colors.secondary },
});
