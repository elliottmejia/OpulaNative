import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius, shadows } from '../theme';
import { RootStackParamList } from '../types';
import { mockCampaigns } from '../data';
import { Header, ProductCard } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type CampaignRouteProp = RouteProp<RootStackParamList, 'Campaign'>;

const { width } = Dimensions.get('window');

export default function CampaignScreen() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CampaignRouteProp>();
  const theme = themes[state.theme];

  const campaign = mockCampaigns.find(c => c.id === route.params.campaignId);

  const handleAddToCart = () => {
    if (campaign?.product) {
      dispatch({ type: 'ADD_TO_CART', payload: { product: campaign.product, quantity: 1 } });
      dispatch({ type: 'SHOW_TOAST', payload: 'Added to Cart' });
    }
  };

  if (!campaign) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Header showBack showSettings />
        <View style={styles.notFound}>
          <Text style={[styles.notFoundText, { color: theme.colors.text }]}>
            Campaign not found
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
          source={{ uri: campaign.thumbnail }}
          style={styles.heroImage}
          contentFit="cover"
        />

        {/* Campaign Info */}
        <View style={styles.content}>
          <Text style={[styles.category, { color: colors.opulaGold }]}>
            {campaign.category}
          </Text>
          <Text style={[styles.brand, { color: theme.colors.textMuted }]}>
            {campaign.brand}
          </Text>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            {campaign.name}
          </Text>
        </View>

        {/* Featured Product */}
        <View style={styles.productSection}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Featured Product
          </Text>
          <View style={[styles.productCard, { backgroundColor: theme.colors.card }]}>
            <Image
              source={{ uri: campaign.product.image }}
              style={styles.productImage}
              contentFit="cover"
            />
            <View style={styles.productInfo}>
              <Text style={[styles.productName, { color: theme.colors.text }]}>
                {campaign.product.name}
              </Text>
              <Text style={[styles.productDescription, { color: theme.colors.textSecondary }]}>
                {campaign.product.description}
              </Text>
              <Text style={[styles.productPrice, { color: colors.opulaGold }]}>
                ${campaign.product.price.toLocaleString()}
              </Text>
              
              <TouchableOpacity
                style={styles.addToCartButton}
                onPress={handleAddToCart}
              >
                <Text style={styles.addToCartText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Campaign Images */}
        {campaign.campaignImages.length > 1 && (
          <View style={styles.gallerySection}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Campaign Gallery
            </Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.gallery}
            >
              {campaign.campaignImages.map((image, index) => (
                <Image
                  key={index}
                  source={{ uri: image }}
                  style={styles.galleryImage}
                  contentFit="cover"
                />
              ))}
            </ScrollView>
          </View>
        )}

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
    width,
    height: 300,
  },
  content: {
    padding: spacing[4],
  },
  category: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    textTransform: 'uppercase',
    letterSpacing: typography.letterSpacing.wider,
    marginBottom: spacing[1],
  },
  brand: {
    fontSize: typography.fontSize.base,
    marginBottom: spacing[2],
  },
  title: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
  },
  productSection: {
    padding: spacing[4],
    paddingTop: 0,
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize.lg,
    marginBottom: spacing[4],
  },
  productCard: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.md,
  },
  productImage: {
    width: '100%',
    height: 200,
  },
  productInfo: {
    padding: spacing[4],
  },
  productName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing[2],
  },
  productDescription: {
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
    marginBottom: spacing[3],
  },
  productPrice: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing[4],
  },
  addToCartButton: {
    backgroundColor: colors.opulaGold,
    paddingVertical: spacing[3],
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  addToCartText: {
    color: colors.white,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
  },
  gallerySection: {
    padding: spacing[4],
    paddingTop: 0,
  },
  gallery: {
    gap: spacing[3],
  },
  galleryImage: {
    width: 200,
    height: 150,
    borderRadius: borderRadius.lg,
  },
  bottomPadding: {
    height: 100,
  },
});
