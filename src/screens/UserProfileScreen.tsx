import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius, shadows } from '../theme';
import { RootStackParamList } from '../types';
import { Header } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function UserProfileScreen() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const theme = themes[state.theme];

  if (!state.isAuthenticated || !state.user) {
    navigation.navigate('LoginSignUp');
    return null;
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <Header showBack showSettings />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          My Profile
        </Text>

        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          <Image
            source={{ uri: state.user.avatar }}
            style={styles.avatar}
            contentFit="cover"
          />
          <View style={styles.tierBadge}>
            <Text style={styles.tierText}>{state.user.membershipTier}</Text>
          </View>
        </View>

        {/* Profile Fields */}
        <View style={[styles.section, { backgroundColor: theme.colors.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Personal Information
          </Text>
          
          <View style={styles.field}>
            <Text style={[styles.fieldLabel, { color: theme.colors.textMuted }]}>Name</Text>
            <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
              {state.user.name}
            </Text>
          </View>
          
          <View style={styles.field}>
            <Text style={[styles.fieldLabel, { color: theme.colors.textMuted }]}>Email</Text>
            <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
              {state.user.email}
            </Text>
          </View>
          
          <View style={styles.field}>
            <Text style={[styles.fieldLabel, { color: theme.colors.textMuted }]}>Address</Text>
            <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
              {state.user.address}
            </Text>
          </View>
          
          <View style={styles.field}>
            <Text style={[styles.fieldLabel, { color: theme.colors.textMuted }]}>Country</Text>
            <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
              {state.user.country}
            </Text>
          </View>
        </View>

        {/* Preferences Section */}
        <View style={[styles.section, { backgroundColor: theme.colors.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Preferences
          </Text>
          
          <View style={styles.field}>
            <Text style={[styles.fieldLabel, { color: theme.colors.textMuted }]}>
              Favorite Brands
            </Text>
            <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
              {state.user.preferences.favoriteBrands.join(', ')}
            </Text>
          </View>
          
          <View style={styles.field}>
            <Text style={[styles.fieldLabel, { color: theme.colors.textMuted }]}>
              Interests
            </Text>
            <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
              {state.user.preferences.interests}
            </Text>
          </View>
        </View>

        {/* Payment Method */}
        <View style={[styles.section, { backgroundColor: theme.colors.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Payment Method
          </Text>
          
          <View style={styles.paymentCard}>
            <Ionicons name="card" size={24} color={colors.opulaGold} />
            <Text style={[styles.paymentText, { color: theme.colors.text }]}>
              {state.user.paymentMethod.cardNumber}
            </Text>
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: spacing[4],
  },
  title: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize['2xl'],
    marginVertical: spacing[4],
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: spacing[6],
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: colors.opulaGold,
  },
  tierBadge: {
    backgroundColor: colors.opulaGold,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
    borderRadius: borderRadius.full,
    marginTop: -spacing[4],
  },
  tierText: {
    color: colors.white,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
  },
  section: {
    padding: spacing[4],
    borderRadius: borderRadius.lg,
    marginBottom: spacing[4],
    ...shadows.sm,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing[4],
  },
  field: {
    marginBottom: spacing[4],
  },
  fieldLabel: {
    fontSize: typography.fontSize.sm,
    marginBottom: spacing[1],
  },
  fieldValue: {
    fontSize: typography.fontSize.base,
  },
  paymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
  },
  paymentText: {
    fontSize: typography.fontSize.base,
  },
  bottomPadding: {
    height: 100,
  },
});
