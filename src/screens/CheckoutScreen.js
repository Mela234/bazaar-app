import React, { useContext, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  Alert,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import colors from "../theme/colors";
import { fonts } from "../theme/typography";
import spacing from "../theme/spacing";
import CheckoutHeader from "../components/CheckoutHeader";
import OrderSummary from "../components/OrderSummary";
import PickupMapCard from "../components/PickupMapCard";
import PickupInstructions from "../components/PickupInstructions";
import PickupTimeSelector from "../components/PickupTimeSelector";
import PaymentMethodRow from "../components/PaymentMethodRow";
import ConfirmBar from "../components/ConfirmBar";
import { pickupTimes, pickupLocation, paymentMethod } from "../data/mockData";
import { CartContext } from "../navigation/CartContext";
import { useAuth } from "../context/AuthContext";
import AuthScreen from "./AuthScreen";

function addHour(time) {
  const match = time.match(/(\d+):(\d+)\s?(AM|PM)/i);
  if (!match) return time;
  let [, h, m, period] = match;
  h = parseInt(h, 10);
  h = h === 12 ? 1 : h + 1;
  return `${h}:${m} ${period}`;
}

export default function CheckoutScreen({ navigation }) {
  const { cartItems, clearCart } = useContext(CartContext);
  const { signedIn } = useAuth();
  const [selectedTime, setSelectedTime] = useState(pickupTimes[0]);
  const [showAuth, setShowAuth] = useState(false);

  const scheduleLabel = `${selectedTime.label}, ${selectedTime.time} - ${addHour(selectedTime.time)}`;

  const placeOrder = () => {
    Alert.alert(
      "Order Confirmed",
      `Your pickup is scheduled for ${scheduleLabel}.`,
      [
        {
          text: "OK",
          onPress: () => {
            clearCart();
            navigation.getParent()?.navigate("OrdersTab");
          },
        },
      ],
    );
  };

  // Safety-net gate: placing the order needs an account even if a guest
  // somehow reached checkout without signing in at the cart.
  const handleConfirm = () => {
    if (!signedIn) {
      setShowAuth(true);
      return;
    }
    placeOrder();
  };

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={["top"]}>
        <CheckoutHeader onBack={() => navigation.goBack()} cartCount={0} />
        <View style={styles.emptyWrap}>
          <Ionicons
            name="basket-outline"
            size={48}
            color={colors.neutralFaint}
          />
          <Text style={styles.emptyText}>Your cart is empty</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <StatusBar barStyle="dark-content" />
      <CheckoutHeader
        onBack={() => navigation.goBack()}
        cartCount={cartItems.length}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: spacing.xl }}
      >
        <View style={styles.titleBlock}>
          <Text style={styles.title}>Checkout</Text>
          <View style={styles.infoBanner}>
            <Ionicons
              name="information-circle"
              size={18}
              color={colors.secondary}
            />
            <Text style={styles.infoText}>This is a pickup-only order</Text>
          </View>
        </View>

        <OrderSummary items={cartItems} />
        <PickupMapCard location={pickupLocation} />
        <PickupInstructions />
        <PickupTimeSelector
          times={pickupTimes}
          selectedId={selectedTime.id}
          onSelect={setSelectedTime}
        />
        <PaymentMethodRow method={paymentMethod} onEdit={() => {}} />
      </ScrollView>
      <ConfirmBar scheduleLabel={scheduleLabel} onConfirm={handleConfirm} />

      <Modal
        visible={showAuth}
        animationType="slide"
        onRequestClose={() => setShowAuth(false)}
      >
        <AuthScreen
          reason="Sign in to place your order"
          onClose={() => setShowAuth(false)}
          onSuccess={() => {
            setShowAuth(false);
            placeOrder();
          }}
        />
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  titleBlock: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
  },
  title: {
    fontFamily: fonts.headline,
    fontSize: 28,
    color: colors.neutral,
    marginBottom: spacing.md,
  },
  infoBanner: { flexDirection: "row", alignItems: "center" },
  infoText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.secondaryDark,
    marginLeft: 6,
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
});
