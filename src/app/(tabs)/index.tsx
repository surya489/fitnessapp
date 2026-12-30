import { useState } from 'react';
import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '@/components/common/Header';
import { SearchBar } from '@/components/common/SearchBar';
import { SectionHeader } from '@/components/common/SectionHeader';
import { NavigationCard } from '@/components/home/NavigationCard';
import { CategoryCard } from '@/components/home/CategoryCard';
import { ServiceCard } from '@/components/explore/ServiceCard';
import { colors } from '@/constants/colors';
import { categories } from '@/data/categories';
import { services } from '@/data/services';

export default function HomeScreen() {
  const [query, setQuery] = useState('');
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
        <Header title="Good morning!" subtitle="Find your next workout" />
        <SearchBar value={query} onChangeText={setQuery} />

        <View style={{ flexDirection: 'row', gap: 12, marginTop: 20 }}>
          <NavigationCard title="Explore" subtitle="Discover activities" icon="◉" color="#EDF4FF" onPress={() => router.push('/explore')} />
          <NavigationCard title="Favorites" subtitle="Your saved places" icon="♥" color="#FFF0F0" onPress={() => router.push('/favorite')} />
        </View>

        <View style={{ marginTop: 26 }}>
          <SectionHeader title="Categories" onAction={() => router.push('/explore')} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} onPress={() => router.push('/explore')} />
            ))}
          </ScrollView>
        </View>

        <View style={{ marginTop: 24 }}>
          <SectionHeader title="Popular near you" onAction={() => router.push('/explore')} />
          {services.slice(0, 2).map((service) => <ServiceCard key={service.id} service={service} />)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}