import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '@/components/common/Header';
import { colors } from '@/constants/colors';
import { useApp } from '@/hooks/useApp';
import { services } from '@/data/services';
import { ServiceCard } from '@/components/explore/ServiceCard';
import {
  doorstepTrainers,
  meetOurTrainers,
  nearbyStudios,
  onlineTrainers,
  yogaStudios,
  zumbaStudios,
  type MarketplaceListing,
} from '@/data/exploreData';
import { MarketplaceListingCard } from '@/components/explore/MarketplaceCards';

export default function FavoritesScreen() {
  const { favorites, toggleFavorite } = useApp();
  const listings: MarketplaceListing[] = [
    ...nearbyStudios,
    ...doorstepTrainers,
    ...yogaStudios,
    ...onlineTrainers,
    ...meetOurTrainers,
    ...zumbaStudios,
  ];
  const favoriteServices = services.filter((service) => favorites.includes(service.id));
  const favoriteListings = listings.filter((listing) => favorites.includes(listing.id));
  const favoriteCount = favoriteServices.length + favoriteListings.length;
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 30 }}>
        <Header title="Favorites" subtitle="Saved for later" />
        {favoriteCount ? (
          <View>
            {favoriteListings.map((listing) => (
              <View key={listing.id} style={{ marginBottom: 14 }}>
                <MarketplaceListingCard
                  listing={listing}
                  favorite
                  onFavorite={() => toggleFavorite(listing.id)}
                />
              </View>
            ))}
            {favoriteServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </View>
        ) : (
          <View style={{ alignItems: 'center', paddingTop: 130 }}>
            <Text style={{ fontSize: 52 }}>♡</Text>
            <Text style={{ color: colors.text, fontSize: 20, fontWeight: '800', marginTop: 14 }}>No favorites yet</Text>
            <Text style={{ color: colors.muted, fontSize: 14, marginTop: 8, textAlign: 'center' }}>Tap the heart on a studio to save it here.</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}