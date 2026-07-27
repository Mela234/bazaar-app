import React, { useContext } from 'react';
import { View, ScrollView, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import TopBar from '../components/TopBar';
import SearchBar from '../components/SearchBar';
import CultureCategories from '../components/CultureCategories';
import QuickPickup from '../components/QuickPickup';
import SectionHeader from '../components/SectionHeader';
import FeaturedMarketCard from '../components/FeaturedMarketCard';
import MarketCard from '../components/MarketCard';
import ExploreNearbyBanner from '../components/ExploreNearbyBanner';
import spacing from '../theme/spacing';
import { cultureCategories, quickPickups, featuredMarket, nearbyMarkets, pickupLocation } from '../data/mockData';
import { CartContext } from '../navigation/CartContext';

export default function ExploreScreen({ navigation }) {
  const { cartItems } = useContext(CartContext);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <TopBar
        cartCount={cartItems.length}
        onCartPress={() => navigation.getParent()?.navigate('CartTab')}
      />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: spacing.xxl }}>
        <SearchBar />

        <CultureCategories
          categories={cultureCategories}
          onSelect={(cat) => navigation.navigate('MarketDetail', { title: cat.name })}
        />

        <QuickPickup items={quickPickups} onSelect={(m) => navigation.navigate('MarketDetail', { title: m.name })} />

        <SectionHeader title="Featured Markets" actionLabel="View Map" />
        <FeaturedMarketCard
          market={featuredMarket}
          onPress={() => navigation.navigate('MarketDetail', { title: featuredMarket.name })}
        />

        <View style={styles.grid}>
          {nearbyMarkets.slice(0, 2).map((m) => (
            <MarketCard
              key={m.id}
              market={m}
              style={styles.gridItem}
              onPress={() => navigation.navigate('MarketDetail', { title: m.name })}
            />
          ))}
        </View>
        <View style={styles.grid}>
          {nearbyMarkets.slice(2, 4).map((m) => (
            <MarketCard
              key={m.id}
              market={m}
              style={styles.gridItem}
              onPress={() => navigation.navigate('MarketDetail', { title: m.name })}
            />
          ))}
        </View>

        <ExploreNearbyBanner mapImage={pickupLocation.mapImage} onPress={() => {}} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  grid: { flexDirection: 'row', gap: spacing.lg, paddingHorizontal: spacing.lg, marginBottom: spacing.lg },
  gridItem: { flex: 1 },
});
