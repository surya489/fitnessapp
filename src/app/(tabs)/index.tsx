import { useState } from 'react';
import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '@/components/common/Header';
import { CategoryCard } from '@/components/home/CategoryCard';
import { colors } from '@/constants/colors';
import { categories } from '@/data/categories';

export default function HomeScreen() {
  const [query, setQuery] = useState('');
  const normalizedQuery = query.trim().toLowerCase();
  const filteredCategories = normalizedQuery
    ? categories.filter((category) => category.name.toLowerCase().includes(normalizedQuery))
    : categories;
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
        <Header searchValue={query} onSearchChange={setQuery} />
        <View style={{ marginTop: 6 }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6, paddingRight: 20 }}>
            {filteredCategories.map((category) => (
              <CategoryCard key={category.id} category={category} onPress={() => router.push('/explore')} />
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}