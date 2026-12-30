import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { Category } from '@/types';

export function CategoryCard({ category, onPress }: { category: Category; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={{ width: 82, alignItems: 'center' }}>
      <View style={{ width: 68, height: 68, borderRadius: 34, backgroundColor: category.color, alignItems: 'center', justifyContent: 'center' }}>
        {category.image ? (
          <Image source={category.image} contentFit="contain" style={{ width: 54, height: 54 }} />
        ) : (
          <Text style={{ color: colors.text, fontSize: 20, fontWeight: '900' }}>{category.icon}</Text>
        )}
      </View>
      <Text style={{ color: colors.text, fontSize: 13, fontWeight: '700', marginTop: 8 }}>{category.name}</Text>
    </Pressable>
  );
}
