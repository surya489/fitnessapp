import { Pressable, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { Category } from '@/types';

export function CategoryList({ categories, selected, onSelect }: { categories: Category[]; selected: string; onSelect: (id: string) => void }) {
  return (
    <View style={{ flexDirection: 'row', gap: 10, paddingVertical: 4 }}>
      {categories.map((category) => {
        const active = selected === category.id;
        return (
          <Pressable key={category.id} onPress={() => onSelect(category.id)} style={{ alignItems: 'center', width: 74 }}>
            <View style={{ width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', backgroundColor: active ? colors.primary : category.color, borderWidth: active ? 0 : 1, borderColor: '#EEE' }}>
              <Text style={{ color: active ? colors.white : colors.text, fontSize: 20, fontWeight: '900' }}>{category.icon}</Text>
            </View>
            <Text style={{ color: active ? colors.primary : colors.text, fontSize: 12, fontWeight: '700', marginTop: 7 }}>{category.name}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
