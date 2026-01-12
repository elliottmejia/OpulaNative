import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context';
import { themes, typography, spacing } from '../theme';
import { Header } from '../components';

export default function ActiveOrdersScreen() {
  const { state } = useAppContext();
  const theme = themes[state.theme];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <Header showBack showSettings />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Active Orders</Text>
        <View style={styles.emptyState}>
          <Ionicons name="cube-outline" size={80} color={theme.colors.textMuted} />
          <Text style={[styles.emptyText, { color: theme.colors.text }]}>No Active Orders</Text>
          <Text style={[styles.emptySubtext, { color: theme.colors.textMuted }]}>Your active orders will appear here</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollView: { flex: 1, paddingHorizontal: spacing[4] },
  title: { fontFamily: typography.fontFamily.serif, fontSize: typography.fontSize['2xl'], marginVertical: spacing[4] },
  emptyState: { alignItems: 'center', paddingTop: spacing[16] },
  emptyText: { fontSize: typography.fontSize.xl, fontWeight: typography.fontWeight.semibold, marginTop: spacing[4] },
  emptySubtext: { fontSize: typography.fontSize.base, marginTop: spacing[2] },
});
