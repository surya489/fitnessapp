import { Text, TextInput, View } from 'react-native';
import { colors } from '@/constants/colors';

export function SearchBar({ value, onChangeText, placeholder = 'Search studios, trainers...' }: { value: string; onChangeText: (text: string) => void; placeholder?: string }) {
  return (
    <View style={{ height: 52, borderRadius: 16, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 }}>
      <Text style={{ fontSize: 18, color: colors.muted, marginRight: 10 }}>⌕</Text>
      <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#A0A0A0" style={{ flex: 1, fontSize: 15, color: colors.text }} />
    </View>
  );
}
