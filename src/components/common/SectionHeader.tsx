import { Pressable, Text, View } from 'react-native';
import { colors } from '@/constants/colors';

export function SectionHeader({ title, action = 'See all', onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
      <Text style={{ color: colors.text, fontSize: 20, fontWeight: '800' }}>{title}</Text>
      <Pressable onPress={onAction}>
        <Text style={{ color: colors.primary, fontSize: 14, fontWeight: '700' }}>{action}</Text>
      </Pressable>
    </View>
  );
}
