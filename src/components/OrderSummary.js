import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import colors from '../theme/colors';
import { fonts } from '../theme/typography';
import spacing, { radius } from '../theme/spacing';

export default function OrderSummary({ items }) {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Order Summary</Text>
        <Text style={styles.itemCount}>{items.length} Items</Text>
      </View>
      {items.map((item) => (
        <View key={item.id} style={styles.row}>
          <Image source={{ uri: item.image }} style={styles.image} />
          <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.qty}>{item.qty}</Text>
          </View>
          <Text style={styles.price}>${item.price.toFixed(2)}</Text>
        </View>
      ))}
      <View style={styles.divider} />
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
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
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.md },
  title: { fontFamily: fonts.headline, fontSize: 18, color: colors.neutral },
  itemCount: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.primary },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  image: { width: 48, height: 48, borderRadius: radius.sm, marginRight: spacing.md, backgroundColor: colors.border },
  info: { flex: 1 },
  name: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.neutral },
  qty: { fontFamily: fonts.body, fontSize: 13, color: colors.neutralSoft },
  price: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.neutral },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm, borderStyle: 'dashed' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.xs },
  totalLabel: { fontFamily: fonts.bodySemiBold, fontSize: 16, color: colors.neutral },
  totalValue: { fontFamily: fonts.headline, fontSize: 20, color: colors.primary },
});
