import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.form}>
            <Text style={styles.title}>Enter your email / phone{'\n'}number to join us or sign in.</Text>

            <Text style={styles.label}>Email / Phone Number <Text style={styles.required}>*</Text></Text>
            <TextInput
              accessibilityLabel="Email or phone number"
              keyboardType="email-address"
              onChangeText={setEmail}
              placeholder="Enter Your Email or Phone Number"
              placeholderTextColor="#9B9DA5"
              style={styles.input}
              value={email}
            />

            <View style={styles.consentRow}>
              <Pressable
                accessibilityRole="checkbox"
                accessibilityState={{ checked: agreed }}
                onPress={() => setAgreed((value) => !value)}
                style={[styles.checkbox, agreed && styles.checkboxChecked]}
              >
                {agreed ? <Ionicons name="checkmark" size={14} color="#FFFFFF" /> : null}
              </Pressable>
              <Text style={styles.consentText}>
                By continuing, I agree to Vivtaa&apos;s{' '}
                <Text style={styles.linkText}>Privacy Policy</Text> and{' '}
                <Text style={styles.linkText}>Terms & Conditions</Text>.
              </Text>
            </View>

            <Pressable
              accessibilityRole="button"
              disabled={!email.trim() || !agreed}
              onPress={() => Alert.alert('Continue', `Sign-in details submitted for ${email.trim()}.`)}
              style={[styles.continueButton, (!email.trim() || !agreed) && styles.continueDisabled]}
            >
              <Text style={styles.continueText}>Continue</Text>
            </Pressable>

            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>or continue with</Text>
              <View style={styles.divider} />
            </View>

            <Pressable accessibilityRole="button" onPress={() => Alert.alert('Apple sign-in', 'Apple sign-in is ready to continue.')} style={styles.socialButton}>
              <Ionicons name="logo-apple" size={25} color="#111111" />
              <Text style={styles.socialText}>Continue with Apple</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => Alert.alert('Google sign-in', 'Google sign-in is ready to continue.')} style={styles.socialButton}>
              <Ionicons name="logo-google" size={20} color="#4285F4" />
              <Text style={styles.socialText}>Continue with Google</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safeArea: { backgroundColor: '#FFFFFF', flex: 1 },
  content: { flexGrow: 1, justifyContent: 'flex-start', paddingHorizontal: 16, paddingTop: 58 },
  form: { width: '100%' },
  title: { color: '#111111', fontSize: 24, fontWeight: '800', lineHeight: 32, marginBottom: 29 },
  label: { color: '#111111', fontSize: 14, fontWeight: '700', marginBottom: 12 },
  required: { color: '#E23D56' },
  input: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D9D9DE',
    borderRadius: 8,
    borderWidth: 1,
    color: '#111111',
    fontSize: 14,
    height: 56,
    paddingHorizontal: 17,
  },
  consentRow: { alignItems: 'flex-start', flexDirection: 'row', marginTop: 20 },
  checkbox: {
    alignItems: 'center',
    borderColor: '#BFC1C6',
    borderRadius: 3,
    borderWidth: 1,
    height: 21,
    justifyContent: 'center',
    marginRight: 9,
    marginTop: 1,
    width: 21,
  },
  checkboxChecked: { backgroundColor: '#627DDB', borderColor: '#627DDB' },
  consentText: { color: '#3D4F66', flex: 1, fontSize: 13, lineHeight: 20 },
  linkText: { color: '#4C73C9', textDecorationLine: 'underline' },
  continueButton: {
    alignItems: 'center',
    backgroundColor: '#627DDB',
    borderRadius: 12,
    height: 60,
    justifyContent: 'center',
    marginTop: 27,
  },
  continueDisabled: { backgroundColor: '#AAB6E8' },
  continueText: { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
  dividerRow: { alignItems: 'center', flexDirection: 'row', marginBottom: 24, marginTop: 24 },
  divider: { borderBottomColor: '#D7D8DC', borderBottomWidth: 1, flex: 1 },
  dividerText: { color: '#777B85', fontSize: 12, marginHorizontal: 10 },
  socialButton: {
    alignItems: 'center',
    borderColor: '#AEB1B7',
    borderRadius: 28,
    borderWidth: 1,
    flexDirection: 'row',
    height: 60,
    justifyContent: 'center',
    marginBottom: 14,
  },
  socialText: { color: '#111111', fontSize: 16, fontWeight: '700', marginLeft: 12 },
});