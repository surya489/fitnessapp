import { Image } from 'expo-image';
import { Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { Trainer } from '@/types';

export function TrainerCard({ trainer }: { trainer: Trainer }) {
  return (
    <View style={{ width: 148, marginRight: 12, alignItems: 'center' }}>
      <View style={{ width: 148, height: 148, borderRadius: 74, overflow: 'hidden', backgroundColor: '#EEE' }}>
        <Image source={{ uri: trainer.image }} style={{ width: '100%', height: '100%' }} contentFit="cover" />
      </View>
      <Text numberOfLines={1} style={{ color: colors.text, fontSize: 15, fontWeight: '800', marginTop: 10 }}>{trainer.name}</Text>
      <Text numberOfLines={1} style={{ color: colors.muted, fontSize: 12, marginTop: 3 }}>{trainer.specialty}</Text>
    </View>
  );
}
