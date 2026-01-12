import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius, shadows } from '../theme';
import { Header } from '../components';

export default function AllOrdersScreen() {
  const { state } = useAppContext();
  const theme = themes[state.theme];
  const mockOrders = state.user?.purchases || [];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <Header showBack showSettings />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Order History</Text>
        {mockOrders.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="receipt-outline" size={80} color={theme.colors.textMuted} />
            <Text style={[styles.emptyText, { color: theme.colors.text }]}>No Orders Yet</Text>
            <Text style={[styles.emptySubtext, { color: theme.colors.textMuted }]}>Your order history will appear here</Text>
          </View>
        ) : (
          <View style={styles.ordersList}>
            {mockOrders.map((order, index) => (
              <View key={index} style={[styles.orderCard, { backgroundColor: theme.colors.card }]}>
                <View style={styles.orderHeader}>
                  <Ionicons name="checkmark-circle" size={24} color={colors.green600} />
                  <Text style={[styles.orderStatus, { color: colors.green600 }]}>Completed</Text>
                </View>
                <Text style={[styles.orderSku, { color: theme.colors.text }]}>{order.sku}</Text>
                <Text style={[styles.orderPrice, { color: colors.opulaGold }]}>${order.price.toLocaleString()}</Text>
                <Text style={[styles.orderDate, { color: theme.colors.textMuted }]}>{new Date(order.purchased_at).toLocaleDateString()}</Text>
              </View>
            ))}
          </View>
        )}
        <View style={styles.bottomPadding} />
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
  ordersList: { gap: spacing[4] },
  orderCard: { padding: spacing[4], borderRadius: borderRadius.lg, ...shadows.sm },
  orderHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing[2], marginBottom: spacing[2] },
  orderStatus: { fontSize: typography.fontSize.sm, fontWeight: typography.fontWeight.semibold },
  orderSku: { fontSize: typography.fontSize.base, fontWeight: typography.fontWeight.medium, marginBottom: spacing[1] },
  orderPrice: { fontSize: typography.fontSize.lg, fontWeight: typography.fontWeight.bold, marginBottom: spacing[1] },
  orderDate: { fontSize: typography.fontSize.sm },
  bottomPadding: { height: 100 },
});
