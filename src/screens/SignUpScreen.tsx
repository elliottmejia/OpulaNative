import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius, shadows } from '../theme';
import { RootStackParamList } from '../types';
import { Header } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function SignUpScreen() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const theme = themes[state.theme];
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignUp = () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    dispatch({ type: 'LOGIN', payload: { type: 'user' } });
    dispatch({ type: 'SHOW_TOAST', payload: 'Account created successfully!' });
    navigation.navigate('MainTabs');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <Header showBack />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={[styles.title, { color: theme.colors.text }]}>Create Account</Text>
          <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>Join the world of luxury with Opula</Text>

          <View style={[styles.inputContainer, { backgroundColor: theme.colors.card }]}>
            <Ionicons name="person-outline" size={20} color={theme.colors.textMuted} />
            <TextInput style={[styles.input, { color: theme.colors.text }]} placeholder="Full Name" placeholderTextColor={theme.colors.textMuted} value={name} onChangeText={setName} />
          </View>

          <View style={[styles.inputContainer, { backgroundColor: theme.colors.card }]}>
            <Ionicons name="mail-outline" size={20} color={theme.colors.textMuted} />
            <TextInput style={[styles.input, { color: theme.colors.text }]} placeholder="Email" placeholderTextColor={theme.colors.textMuted} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
          </View>

          <View style={[styles.inputContainer, { backgroundColor: theme.colors.card }]}>
            <Ionicons name="lock-closed-outline" size={20} color={theme.colors.textMuted} />
            <TextInput style={[styles.input, { color: theme.colors.text }]} placeholder="Password" placeholderTextColor={theme.colors.textMuted} value={password} onChangeText={setPassword} secureTextEntry={!showPassword} />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color={theme.colors.textMuted} />
            </TouchableOpacity>
          </View>

          <View style={[styles.inputContainer, { backgroundColor: theme.colors.card }]}>
            <Ionicons name="lock-closed-outline" size={20} color={theme.colors.textMuted} />
            <TextInput style={[styles.input, { color: theme.colors.text }]} placeholder="Confirm Password" placeholderTextColor={theme.colors.textMuted} value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry={!showPassword} />
          </View>

          <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
            <Text style={styles.signUpButtonText}>Create Account</Text>
          </TouchableOpacity>

          <Text style={[styles.terms, { color: theme.colors.textMuted }]}>
            By signing up, you agree to our <Text style={{ color: colors.opulaGold }}>Terms of Service</Text> and <Text style={{ color: colors.opulaGold }}>Privacy Policy</Text>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollView: { flex: 1 },
  content: { paddingHorizontal: spacing[6], paddingTop: spacing[8], paddingBottom: spacing[16] },
  title: { fontFamily: typography.fontFamily.serif, fontSize: typography.fontSize['3xl'], textAlign: 'center', marginBottom: spacing[2] },
  subtitle: { fontSize: typography.fontSize.base, textAlign: 'center', marginBottom: spacing[8] },
  inputContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing[4], paddingVertical: spacing[3], borderRadius: borderRadius.lg, marginBottom: spacing[4], gap: spacing[3] },
  input: { flex: 1, fontSize: typography.fontSize.base },
  signUpButton: { backgroundColor: colors.opulaGold, paddingVertical: spacing[4], borderRadius: borderRadius.lg, alignItems: 'center', marginTop: spacing[4], ...shadows.md },
  signUpButtonText: { color: colors.white, fontSize: typography.fontSize.lg, fontWeight: typography.fontWeight.bold },
  terms: { fontSize: typography.fontSize.sm, textAlign: 'center', marginTop: spacing[6], lineHeight: 20 },
});
