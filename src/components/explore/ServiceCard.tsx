import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { useApp } from '@/hooks/useApp';
import { Service } from '@/types';

export function ServiceCard({ service, compact = false }: { service: Service; compact?: boolean }) {
  const { favorites, toggleFavorite, addToCart } = useApp();
  const favorite = favorites.includes(service.id);

  return (
    <View style={{ backgroundColor: colors.white, borderRadius: 20, overflow: 'hidden', marginBottom: 16, width: compact ? 260 : '100%', borderWidth: 1, borderColor: '#EEEEEE' }}>
      <View style={{ height: compact ? 150 : 180 }}>
        <Image source={{ uri: service.image }} style={{ width: '100%', height: '100%' }} contentFit="cover" />
        {service.featured ? (
          <View style={{ position: 'absolute', top: 12, left: 12, backgroundColor: colors.primary, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 6 }}>
            <Text style={{ color: colors.white, fontSize: 11, fontWeight: '800' }}>POPULAR</Text>
          </View>
        ) : null}
        <Pressable onPress={() => toggleFavorite(service.id)} style={{ position: 'absolute', top: 12, right: 12, width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.94)', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: favorite ? colors.primary : '#777', fontSize: 20 }}>{favorite ? '♥' : '♡'}</Text>
        </Pressable>
      </View>
      <View style={{ padding: 14 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={{ flex: 1, paddingRight: 8 }}>
            <Text numberOfLines={1} style={{ color: colors.text, fontSize: 17, fontWeight: '800' }}>{service.name}</Text>
            <Text style={{ color: colors.muted, fontSize: 13, marginTop: 4 }}>{service.location} · {service.distance}</Text>
          </View>
          <Text style={{ color: colors.text, fontSize: 13, fontWeight: '800' }}>★ {service.rating}</Text>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
          <Text style={{ color: colors.text, fontSize: 16, fontWeight: '800' }}>${service.price}<Text style={{ color: colors.muted, fontSize: 12, fontWeight: '500' }}> / session</Text></Text>
          <Pressable onPress={() => addToCart(service)} style={{ backgroundColor: colors.primary, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 9 }}>
            <Text style={{ color: colors.white, fontWeight: '800', fontSize: 13 }}>Add</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
