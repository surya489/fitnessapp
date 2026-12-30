import { Pressable, Text, View } from 'react-native';
import { colors } from '@/constants/colors';

export function NavigationCard({ title, subtitle, icon, color, onPress }: { title: string; subtitle: string; icon: string; color: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={{ flex: 1, height: 118, borderRadius: 20, backgroundColor: color, padding: 14, justifyContent: 'space-between' }}>
      <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.9)', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: colors.text, fontSize: 18, fontWeight: '900' }}>{icon}</Text>
      </View>
      <View>
        <Text style={{ color: colors.text, fontSize: 15, fontWeight: '800' }}>{title}</Text>
        <Text style={{ color: colors.muted, fontSize: 11, marginTop: 3 }}>{subtitle}</Text>
      </View>
    </Pressable>
  );
}
