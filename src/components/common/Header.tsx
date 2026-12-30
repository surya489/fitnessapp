import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { colors } from '@/constants/colors';

type HeaderProps = {
  title?: string;
  subtitle?: string;
  searchValue?: string;
  onSearchChange?: (text: string) => void;
};

export function Header({ title, subtitle, searchValue, onSearchChange }: HeaderProps) {
  if (title) {
    return (
      <View style={{ marginBottom: 18 }}>
        {subtitle ? <Text style={{ color: colors.muted, fontSize: 13, marginBottom: 3 }}>{subtitle}</Text> : null}
        <Text style={{ color: colors.text, fontSize: 26, fontWeight: '800', letterSpacing: -0.5 }}>{title}</Text>
      </View>
    );
  }

  return (
    <View style={{ marginBottom: 18 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ width: 39, height: 39, borderRadius: 13, backgroundColor: '#FFF4EB', alignItems: 'center', justifyContent: 'center', marginRight: 10 }}>
            <Ionicons name="location" size={19} color="#F2692E" />
          </View>
          <View>
            <Pressable accessibilityRole="button" onPress={() => Alert.alert('Location', 'Showing services around Coimbatore, Tamil Nadu.')} style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
              <Text style={{ color: colors.text, fontSize: 16, fontWeight: '800' }}>Coimbatore</Text>
              <Ionicons name="chevron-down" size={14} color={colors.text} />
            </Pressable>
            <Text style={{ color: colors.muted, fontSize: 11, marginTop: 3 }}>Tamil Nadu, India</Text>
          </View>
        </View>
        <View style={{ flexDirection: 'row', gap: 9 }}>
          <Pressable accessibilityRole="button" accessibilityLabel="Open favorites" onPress={() => router.push('/favorite')} style={{ width: 38, height: 38, borderRadius: 17, borderWidth: 1, borderColor: '#ECEBE8', backgroundColor: '#F7F6F4', alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="heart-outline" size={21} color={colors.text} />
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Open cart" onPress={() => router.push('/cart')} style={{ width: 38, height: 38, borderRadius: 17, borderWidth: 1, borderColor: '#ECEBE8', backgroundColor: '#F7F6F4', alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="cart-outline" size={21} color={colors.text} />
          </Pressable>
        </View>
      </View>
      {onSearchChange ? (
        <View style={{ height: 49, borderRadius: 16, backgroundColor: '#FAF9F7', borderWidth: 1, borderColor: '#ECEBE8', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, marginTop: 16 }}>
          <Ionicons name="search-outline" size={19} color="#777774" />
          <TextInput
            accessibilityLabel="Search fitness services"
            value={searchValue}
            onChangeText={onSearchChange}
            placeholder="Search for Cricket Pitch"
            placeholderTextColor="#A09D98"
            style={{ flex: 1, fontSize: 13, color: colors.text, marginHorizontal: 10, paddingVertical: 0 }}
          />
          <Ionicons name="mic-outline" size={19} color="#777774" />
        </View>
      ) : null}
    </View>
  );
}
