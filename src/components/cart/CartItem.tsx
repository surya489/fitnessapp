import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { CartItem as CartItemType } from '@/types';

export function CartItem({ item, onRemove }: { item: CartItemType; onRemove: () => void }) {
  return (
    <View style={{ flexDirection: 'row', backgroundColor: colors.white, borderRadius: 18, padding: 10, marginBottom: 12, borderWidth: 1, borderColor: '#EEE' }}>
      <Image source={{ uri: item.service.image }} style={{ width: 92, height: 92, borderRadius: 14 }} contentFit="cover" />
      <View style={{ flex: 1, paddingHorizontal: 12, justifyContent: 'center' }}>
        <Text numberOfLines={1} style={{ color: colors.text, fontSize: 16, fontWeight: '800' }}>{item.service.name}</Text>
        <Text style={{ color: colors.muted, fontSize: 12, marginTop: 5 }}>{item.service.category} · Qty {item.quantity}</Text>
        <Text style={{ color: colors.primary, fontSize: 16, fontWeight: '800', marginTop: 8 }}>${item.service.price * item.quantity}</Text>
      </View>
      <Pressable onPress={onRemove} style={{ alignSelf: 'flex-start', padding: 6 }}>
        <Text style={{ color: colors.muted, fontSize: 18 }}>×</Text>
      </Pressable>
    </View>
  );
}
