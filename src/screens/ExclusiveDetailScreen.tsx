import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius, shadows } from '../theme';
import { RootStackParamList } from '../types';
import { mockExclusives } from '../data';
import { Header } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type ExclusiveDetailRouteProp = RouteProp<RootStackParamList, 'ExclusiveDetail'>;

export default function ExclusiveDetailScreen() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ExclusiveDetailRouteProp>();
  const theme = themes[state.theme];

  const exclusive = mockExclusives.find(e => e.id === route.params.exclusiveId);

  const handleInquire = () => {
    dispatch({ type: 'SHOW_TOAST', payload: 'Inquiry Submitted' });
  };

  if (!exclusive) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Header showBack showSettings />
        <View style={styles.notFound}>
          <Text style={[styles.notFoundText, { color: theme.colors.text }]}>
            Exclusive not found
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <Header showBack showSettings />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <Image
          source={{ uri: exclusive.image }}
          style={styles.heroImage}
          contentFit="cover"
        />

        {/* Exclusive Info */}
        <View style={styles.content}>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            {exclusive.name}
          </Text>
          
          <Text style={[styles.price, { color: colors.opulaGold }]}>
            {exclusive.priceDisplay}
          </Text>

          <View style={[styles.provenanceCard, { backgroundColor: theme.colors.card }]}>
            <Text style={[styles.provenanceLabel, { color: theme.colors.textMuted }]}>
              Provenance
            </Text>
            <Text style={[styles.provenanceText, { color: theme.colors.text }]}>
              {exclusive.provenance}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.inquireButton}
            onPress={handleInquire}
          >
            <Text style={styles.inquireButtonText}>Inquire About This Item</Text>
          </TouchableOpacity>

          <Text style={[styles.disclaimer, { color: theme.colors.textMuted }]}>
            All exclusive items are subject to verification and availability. 
            A member of our concierge team will contact you within 24 hours.
          </Text>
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
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundText: {
    fontSize: typography.fontSize.lg,
  },
  heroImage: {
    width: '100%',
    height: 350,
  },
  content: {
    padding: spacing[4],
  },
  title: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing[3],
  },
  price: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing[6],
  },
  provenanceCard: {
    padding: spacing[4],
    borderRadius: borderRadius.lg,
    marginBottom: spacing[6],
    ...shadows.sm,
  },
  provenanceLabel: {
    fontSize: typography.fontSize.sm,
    textTransform: 'uppercase',
    letterSpacing: typography.letterSpacing.wider,
    marginBottom: spacing[2],
  },
  provenanceText: {
    fontSize: typography.fontSize.base,
    lineHeight: 24,
  },
  inquireButton: {
    backgroundColor: colors.opulaGold,
    paddingVertical: spacing[4],
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    marginBottom: spacing[4],
    ...shadows.md,
  },
  inquireButtonText: {
    color: colors.white,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
  },
  disclaimer: {
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
    textAlign: 'center',
  },
  bottomPadding: {
    height: 100,
  },
});
