import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/constants/colors';

const settings = [
  ['Profile information', 'Personal details and preferences'],
  ['Payment methods', 'Manage cards and billing'],
  ['Notifications', 'Activity and reminders'],
  ['Support', 'Help center and contact'],
];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 30 }}>
        <View style={{ alignItems: 'center', marginVertical: 24 }}>
          <View style={{ width: 92, height: 92, borderRadius: 46, backgroundColor: '#DCE5FF', alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#596FBB', fontSize: 34, fontWeight: '900' }}>JD</Text>
          </View>
          <Text style={{ color: colors.text, fontSize: 22, fontWeight: '800', marginTop: 12 }}>Jordan Davis</Text>
          <Text style={{ color: colors.muted, fontSize: 13, marginTop: 4 }}>jordan.davis@example.com</Text>
        </View>

        <View style={{ flexDirection: 'row', backgroundColor: colors.white, borderRadius: 18, paddingVertical: 16, marginBottom: 20, borderWidth: 1, borderColor: '#EEE' }}>
          {[['12', 'Workouts'], ['3', 'Favorites'], ['4', 'Reviews']].map(([value, label]) => (
            <View key={label} style={{ flex: 1, alignItems: 'center', borderRightWidth: label === 'Reviews' ? 0 : 1, borderRightColor: '#EEE' }}>
              <Text style={{ color: colors.text, fontSize: 20, fontWeight: '900' }}>{value}</Text>
              <Text style={{ color: colors.muted, fontSize: 12, marginTop: 4 }}>{label}</Text>
            </View>
          ))}
        </View>

        {settings.map(([title, subtitle]) => (
          <Pressable key={title} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: 16, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: '#EEE' }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontSize: 15, fontWeight: '800' }}>{title}</Text>
              <Text style={{ color: colors.muted, fontSize: 12, marginTop: 4 }}>{subtitle}</Text>
            </View>
            <Text style={{ color: '#AAA', fontSize: 20 }}>›</Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}