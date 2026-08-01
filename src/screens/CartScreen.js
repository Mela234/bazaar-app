import React, { useContext, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import colors from "../theme/colors";
import { fonts } from "../theme/typography";
import spacing, { radius } from "../theme/spacing";
import { CartContext } from "../navigation/CartContext";
import { useAuth } from "../context/AuthContext";
import AuthScreen from "./AuthScreen";

export default function CartScreen({ navigation }) {
  const { cartItems } = useContext(CartContext);
  const { signedIn } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  // Guests can fill a cart, but checking out requires an account.
  const proceedToCheckout = () => {
    if (!signedIn) {
      setShowAuth(true);
      return;
    }
    navigation.navigate("Checkout");
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Cart</Text>
      </View>

      {cartItems.length === 0 ? (
        <View style={styles.emptyWrap}>
          <Ionicons
            name="basket-outline"
            size={48}
            color={colors.neutralFaint}
          />
          <Text style={styles.emptyText}>Your cart is empty</Text>
          <TouchableOpacity
            style={styles.browseButton}
            onPress={() => navigation.navigate("ExploreTab")}
          >
            <Text style={styles.browseText}>Browse Markets</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
            {cartItems.map((item) => (
              <View key={item.id} style={styles.row}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={styles.info}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.qty}>{item.qty}</Text>
                </View>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>
              </View>
            ))}
          </ScrollView>
          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
            </View>
            <TouchableOpacity
              style={styles.checkoutButton}
              onPress={proceedToCheckout}
            >
              <Text style={styles.checkoutText}>Proceed to Checkout</Text>
              <Ionicons name="arrow-forward" size={18} color={colors.white} />
            </TouchableOpacity>
          </View>
        </>
      )}

      <Modal
        visible={showAuth}
        animationType="slide"
        onRequestClose={() => setShowAuth(false)}
      >
        <AuthScreen
          reason="Sign in to check out"
          onClose={() => setShowAuth(false)}
          onSuccess={() => {
            setShowAuth(false);
            navigation.navigate("Checkout");
          }}
        />
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  headerTitle: {
    fontFamily: fonts.headline,
    fontSize: 26,
    color: colors.neutral,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.lg,
    backgroundColor: colors.background,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: radius.sm,
    marginRight: spacing.md,
    backgroundColor: colors.border,
  },
  info: { flex: 1 },
  name: { fontFamily: fonts.bodySemiBold, fontSize: 15, color: colors.neutral },
  qty: { fontFamily: fonts.body, fontSize: 13, color: colors.neutralSoft },
  price: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    color: colors.neutral,
  },
  footer: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  totalLabel: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 16,
    color: colors.neutral,
  },
  totalValue: {
    fontFamily: fonts.headline,
    fontSize: 20,
    color: colors.primary,
  },
  checkoutButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
  },
  checkoutText: {
    color: colors.white,
    fontFamily: fonts.bodySemiBold,
    fontSize: 16,
  },
  emptyWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.md,
  },
  emptyText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 16,
    color: colors.neutralSoft,
  },
  browseButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  browseText: {
    color: colors.white,
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
  },
});
