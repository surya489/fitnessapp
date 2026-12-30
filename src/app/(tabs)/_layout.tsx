import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Platform } from 'react-native';

type TabLabel = 'Home' | 'Explore' | 'Favorites' | 'Cart' | 'Profile';

function TabIcon({ label, focused }: { label: TabLabel; focused: boolean }) {
  const icons: Record<TabLabel, { active: 'home' | 'search' | 'heart' | 'cart' | 'person'; inactive: 'home-outline' | 'search-outline' | 'heart-outline' | 'cart-outline' | 'person-outline' }> = {
    Home: { active: 'home', inactive: 'home-outline' },
    Explore: { active: 'search', inactive: 'search-outline' },
    Favorites: { active: 'heart', inactive: 'heart-outline' },
    Cart: { active: 'cart', inactive: 'cart-outline' },
    Profile: { active: 'person', inactive: 'person-outline' },
  };
  return <Ionicons name={focused ? icons[label].active : icons[label].inactive} size={21} color={focused ? '#F2692E' : '#9A9A9A'} />;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#F2692E',
        tabBarInactiveTintColor: '#9A9A9A',
        tabBarStyle: {
          height: Platform.OS === 'ios' ? 88 : 68,
          paddingTop: 4,
          paddingBottom: Platform.OS === 'ios' ? 18 : 8,
          backgroundColor: '#FFFFFF',
          borderTopColor: '#F0F0F0',
          borderTopWidth: 1,
        },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ focused }) => <TabIcon label="Home" focused={focused} /> }} />
      <Tabs.Screen name="explore" options={{ title: 'Explore', tabBarIcon: ({ focused }) => <TabIcon label="Explore" focused={focused} /> }} />
      <Tabs.Screen name="favorite" options={{ title: 'Favorites', tabBarIcon: ({ focused }) => <TabIcon label="Favorites" focused={focused} /> }} />
      <Tabs.Screen name="cart" options={{ title: 'Cart', tabBarIcon: ({ focused }) => <TabIcon label="Cart" focused={focused} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ focused }) => <TabIcon label="Profile" focused={focused} /> }} />
    </Tabs>
  );
}