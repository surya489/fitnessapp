import { Pressable, Text, View } from 'react-native';
import { colors } from '@/constants/colors';

type HeaderProps = {
  title: string;
  subtitle?: string;
};

export function Header({ title, subtitle }: HeaderProps) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
      <View>
        {subtitle ? <Text style={{ color: colors.muted, fontSize: 13, marginBottom: 3 }}>{subtitle}</Text> : null}
        <Text style={{ color: colors.text, fontSize: 26, fontWeight: '800', letterSpacing: -0.5 }}>{title}</Text>
      </View>
      <Pressable style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: '#F1F1F1', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 20 }}>◯</Text>
      </Pressable>
    </View>
  );
}
