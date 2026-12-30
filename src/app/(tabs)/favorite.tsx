import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '@/components/common/Header';
import { ServiceCard } from '@/components/explore/ServiceCard';
import { colors } from '@/constants/colors';
import { useApp } from '@/hooks/useApp';
import { services } from '@/data/services';

export default function FavoritesScreen() {
  const { favorites } = useApp();
  const favoriteServices = services.filter((service) => favorites.includes(service.id));
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 30 }}>
        <Header title="Favorites" subtitle="Saved for later" />
        {favoriteServices.length ? (
          favoriteServices.map((service) => <ServiceCard key={service.id} service={service} />)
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