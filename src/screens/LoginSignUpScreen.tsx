import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius, shadows } from '../theme';
import { RootStackParamList } from '../types';
import { Header } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function LoginSignUpScreen() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const theme = themes[state.theme];
  
  const [email, setEmail] = useState('test@opula.test');
  const [password, setPassword] = useState('Test1234');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter your email and password');
      return;
    }
    
    dispatch({ type: 'LOGIN', payload: { type: 'user' } });
    dispatch({ type: 'SHOW_TOAST', payload: 'Welcome back!' });
    navigation.navigate('MainTabs');
  };

  const handleSignUp = () => {
    navigation.navigate('SignUp');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <Header showBack />
      
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          Welcome to Opula
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>
          Sign in to access your personalized luxury experience
        </Text>

        <View style={[styles.inputContainer, { backgroundColor: theme.colors.card }]}>
          <Ionicons name="mail-outline" size={20} color={theme.colors.textMuted} />
          <TextInput
            style={[styles.input, { color: theme.colors.text }]}
            placeholder="Email"
            placeholderTextColor={theme.colors.textMuted}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={[styles.inputContainer, { backgroundColor: theme.colors.card }]}>
          <Ionicons name="lock-closed-outline" size={20} color={theme.colors.textMuted} />
          <TextInput
            style={[styles.input, { color: theme.colors.text }]}
            placeholder="Password"
            placeholderTextColor={theme.colors.textMuted}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons 
              name={showPassword ? 'eye-off-outline' : 'eye-outline'} 
              size={20} 
              color={theme.colors.textMuted} 
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.forgotPassword}>
          <Text style={[styles.forgotPasswordText, { color: colors.opulaGold }]}>
            Forgot Password?
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.signInButton} onPress={handleLogin}>
          <Text style={styles.signInButtonText}>Sign In</Text>
        </TouchableOpacity>

        <View style={styles.divider}>
          <View style={[styles.dividerLine, { backgroundColor: theme.colors.border }]} />
          <Text style={[styles.dividerText, { color: theme.colors.textMuted }]}>or</Text>
          <View style={[styles.dividerLine, { backgroundColor: theme.colors.border }]} />
        </View>

        <TouchableOpacity style={styles.signUpLink} onPress={handleSignUp}>
          <Text style={[styles.signUpText, { color: theme.colors.text }]}>
            Don't have an account? <Text style={{ color: colors.opulaGold, fontWeight: 'bold' }}>Sign Up</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingHorizontal: spacing[6], paddingTop: spacing[8] },
  title: { fontFamily: typography.fontFamily.serif, fontSize: typography.fontSize['3xl'], textAlign: 'center', marginBottom: spacing[2] },
  subtitle: { fontSize: typography.fontSize.base, textAlign: 'center', marginBottom: spacing[8] },
  inputContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing[4], paddingVertical: spacing[3], borderRadius: borderRadius.lg, marginBottom: spacing[4], gap: spacing[3] },
  input: { flex: 1, fontSize: typography.fontSize.base },
  forgotPassword: { alignSelf: 'flex-end', marginBottom: spacing[6] },
  forgotPasswordText: { fontSize: typography.fontSize.sm, fontWeight: typography.fontWeight.medium },
  signInButton: { backgroundColor: colors.opulaGold, paddingVertical: spacing[4], borderRadius: borderRadius.lg, alignItems: 'center', ...shadows.md },
  signInButtonText: { color: colors.white, fontSize: typography.fontSize.lg, fontWeight: typography.fontWeight.bold },
  divider: { flexDirection: 'row', alignItems: 'center', marginVertical: spacing[6] },
  dividerLine: { flex: 1, height: 1 },
  dividerText: { marginHorizontal: spacing[4], fontSize: typography.fontSize.sm },
  signUpLink: { alignItems: 'center' },
  signUpText: { fontSize: typography.fontSize.base },
});
