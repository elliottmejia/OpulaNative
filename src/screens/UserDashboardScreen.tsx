import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius, shadows } from '../theme';
import { RootStackParamList, Product } from '../types';
import { ProductCard } from '../components';
import { Header } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function UserDashboardScreen() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const theme = themes[state.theme];

  const handleRemoveFavorite = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_FAVORITES', payload: productId });
  };

  const handleProductPress = (product: Product) => {
    dispatch({ type: 'ADD_TO_CART', payload: { product, quantity: 1 } });
    dispatch({ type: 'SHOW_TOAST', payload: 'Added to Cart' });
  };

  if (!state.isAuthenticated) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
        <Header showBack showSettings />
        <View style={styles.notAuthenticated}>
          <Ionicons name="person-outline" size={80} color={theme.colors.textMuted} />
          <Text style={[styles.notAuthText, { color: theme.colors.text }]}>
            Sign in to view your dashboard
          </Text>
          <TouchableOpacity
            style={[styles.signInButton, { backgroundColor: colors.opulaGold }]}
            onPress={() => navigation.navigate('LoginSignUp')}
          >
            <Text style={styles.signInButtonText}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <Header showBack showSettings />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* User Info */}
        <View style={[styles.userCard, { backgroundColor: theme.colors.card }]}>
          <Image
            source={{ uri: state.user?.avatar }}
            style={styles.avatar}
            contentFit="cover"
          />
          <View style={styles.userInfo}>
            <Text style={[styles.userName, { color: theme.colors.text }]}>
              {state.user?.name}
            </Text>
            <Text style={[styles.userEmail, { color: theme.colors.textMuted }]}>
              {state.user?.email}
            </Text>
            <View style={styles.tierBadge}>
              <Text style={styles.tierText}>{state.user?.membershipTier}</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsGrid}>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: theme.colors.card }]}
            onPress={() => navigation.navigate('UserProfile')}
          >
            <Ionicons name="person-outline" size={24} color={colors.opulaGold} />
            <Text style={[styles.actionText, { color: theme.colors.text }]}>Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: theme.colors.card }]}
            onPress={() => navigation.navigate('ActiveOrders')}
          >
            <Ionicons name="cube-outline" size={24} color={colors.opulaGold} />
            <Text style={[styles.actionText, { color: theme.colors.text }]}>Orders</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: theme.colors.card }]}
            onPress={() => navigation.navigate('Checkout')}
          >
            <Ionicons name="cart-outline" size={24} color={colors.opulaGold} />
            <Text style={[styles.actionText, { color: theme.colors.text }]}>Cart</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: theme.colors.card }]}
            onPress={() => dispatch({ type: 'OPEN_CONCIERGE_MODAL' })}
          >
            <Ionicons name="chatbubble-outline" size={24} color={colors.opulaGold} />
            <Text style={[styles.actionText, { color: theme.colors.text }]}>Concierge</Text>
          </TouchableOpacity>
        </View>

        {/* Favorites */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Favorites
          </Text>
          {state.favorites.length === 0 ? (
            <View style={[styles.emptySection, { backgroundColor: theme.colors.card }]}>
              <Ionicons name="heart-outline" size={40} color={theme.colors.textMuted} />
              <Text style={[styles.emptyText, { color: theme.colors.textMuted }]}>
                No favorites yet
              </Text>
            </View>
          ) : (
            <FlatList
              data={state.favorites}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.favoritesList}
              renderItem={({ item }) => (
                <ProductCard
                  imageUrl={item.image}
                  name={item.name}
                  brand={item.brand}
                  price={item.price}
                  onPress={() => handleProductPress(item)}
                />
              )}
            />
          )}
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Recent Activity
          </Text>
          <View style={[styles.activityCard, { backgroundColor: theme.colors.card }]}>
            {state.user?.videosWatched.slice(0, 3).map((video, index) => (
              <View key={index} style={styles.activityItem}>
                <Ionicons name="play-circle-outline" size={20} color={colors.opulaGold} />
                <Text style={[styles.activityText, { color: theme.colors.text }]}>
                  Watched: {video.title}
                </Text>
              </View>
            ))}
            {state.user?.purchases.slice(0, 2).map((purchase, index) => (
              <View key={index} style={styles.activityItem}>
                <Ionicons name="bag-check-outline" size={20} color={colors.opulaGold} />
                <Text style={[styles.activityText, { color: theme.colors.text }]}>
                  Purchased: ${purchase.price.toLocaleString()}
                </Text>
              </View>
            ))}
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
  notAuthenticated: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[4],
  },
  notAuthText: {
    fontSize: typography.fontSize.lg,
    marginTop: spacing[4],
    marginBottom: spacing[6],
    textAlign: 'center',
  },
  signInButton: {
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[8],
    borderRadius: borderRadius.lg,
  },
  signInButtonText: {
    color: colors.white,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing[4],
    borderRadius: borderRadius.lg,
    marginTop: spacing[4],
    ...shadows.sm,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 3,
    borderColor: colors.opulaGold,
  },
  userInfo: {
    marginLeft: spacing[4],
    flex: 1,
  },
  userName: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
  },
  userEmail: {
    fontSize: typography.fontSize.sm,
    marginTop: 2,
  },
  tierBadge: {
    backgroundColor: colors.opulaGold,
    paddingHorizontal: spacing[2],
    paddingVertical: spacing[1],
    borderRadius: borderRadius.sm,
    alignSelf: 'flex-start',
    marginTop: spacing[2],
  },
  tierText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: spacing[4],
    gap: spacing[3],
  },
  actionCard: {
    width: '47%',
    padding: spacing[4],
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    ...shadows.sm,
  },
  actionText: {
    fontSize: typography.fontSize.sm,
    marginTop: spacing[2],
  },
  section: {
    marginTop: spacing[6],
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize.xl,
    marginBottom: spacing[4],
  },
  emptySection: {
    alignItems: 'center',
    padding: spacing[8],
    borderRadius: borderRadius.lg,
  },
  emptyText: {
    fontSize: typography.fontSize.sm,
    marginTop: spacing[2],
  },
  favoritesList: {
    gap: spacing[3],
  },
  activityCard: {
    padding: spacing[4],
    borderRadius: borderRadius.lg,
    ...shadows.sm,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
    paddingVertical: spacing[2],
  },
  activityText: {
    fontSize: typography.fontSize.sm,
    flex: 1,
  },
  bottomPadding: {
    height: 100,
  },
});
