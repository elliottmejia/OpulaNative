import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius, shadows } from '../theme';
import { RootStackParamList, Exclusive } from '../types';
import { mockExclusives } from '../data';
import { Header, ImageCard } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function ExclusivesScreen() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const theme = themes[state.theme];

  const handleExclusivePress = (exclusive: Exclusive) => {
    if (exclusive.disabled) {
      dispatch({ type: 'SHOW_TOAST', payload: 'Coming Soon' });
      return;
    }
    navigation.navigate('ExclusiveDetail', { exclusiveId: exclusive.id });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <Header showSettings />
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            Opula Exclusives
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>
            Rare and extraordinary acquisitions, available only through Opula
          </Text>
        </View>

        <View style={styles.exclusivesList}>
          {mockExclusives.map((exclusive) => (
            <TouchableOpacity
              key={exclusive.id}
              onPress={() => handleExclusivePress(exclusive)}
              activeOpacity={0.9}
              style={[
                styles.exclusiveCard,
                exclusive.disabled && styles.disabled,
              ]}
            >
              <ImageCard
                imageUrl={exclusive.image}
                height={280}
                hideOverlay
              />
              <View style={[styles.exclusiveInfo, { backgroundColor: theme.colors.card }]}>
                <Text style={[styles.exclusiveName, { color: theme.colors.text }]} numberOfLines={2}>
                  {exclusive.name}
                </Text>
                <Text style={[styles.exclusiveProvenance, { color: theme.colors.textMuted }]} numberOfLines={2}>
                  {exclusive.provenance}
                </Text>
                <Text style={[styles.exclusivePrice, { color: colors.opulaGold }]}>
                  {exclusive.priceDisplay}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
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
  section: {
    paddingHorizontal: spacing[4],
    marginTop: spacing[4],
  },
  title: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize['2xl'],
    marginBottom: spacing[2],
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    lineHeight: 24,
    marginBottom: spacing[4],
  },
  exclusivesList: {
    paddingHorizontal: spacing[4],
    gap: spacing[6],
  },
  exclusiveCard: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.lg,
  },
  disabled: {
    opacity: 0.6,
  },
  exclusiveInfo: {
    padding: spacing[4],
  },
  exclusiveName: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing[2],
  },
  exclusiveProvenance: {
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
    marginBottom: spacing[3],
  },
  exclusivePrice: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
  },
  bottomPadding: {
    height: 100,
  },
});
