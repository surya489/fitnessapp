import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '@/components/common/Header';
import { CartItem } from '@/components/cart/CartItem';
import { colors } from '@/constants/colors';
import { useApp } from '@/hooks/useApp';

export default function CartScreen() {
  const { cart, removeFromCart } = useApp();
  const total = cart.reduce((sum, item) => sum + item.service.price * item.quantity, 0);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 30 }}>
        <Header title="My Cart" subtitle={`${cart.length} session${cart.length === 1 ? '' : 's'}`} />
        {cart.length ? (
          <>
            {cart.map((item) => <CartItem key={item.service.id} item={item} onRemove={() => removeFromCart(item.service.id)} />)}
            <View style={{ backgroundColor: colors.white, borderRadius: 18, padding: 18, marginTop: 8, borderWidth: 1, borderColor: '#EEE' }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ color: colors.muted, fontSize: 15 }}>Total</Text>
                <Text style={{ color: colors.text, fontSize: 22, fontWeight: '900' }}>${total}</Text>
              </View>
              <Pressable style={{ backgroundColor: colors.primary, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginTop: 16 }}>
                <Text style={{ color: colors.white, fontSize: 16, fontWeight: '800' }}>Continue to checkout</Text>
              </Pressable>
            </View>
          </>
        ) : (
          <View style={{ alignItems: 'center', paddingTop: 130 }}>
            <Text style={{ fontSize: 52 }}>⊞</Text>
            <Text style={{ color: colors.text, fontSize: 20, fontWeight: '800', marginTop: 14 }}>Your cart is empty</Text>
            <Text style={{ color: colors.muted, fontSize: 14, marginTop: 8 }}>Add a session to get started.</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}