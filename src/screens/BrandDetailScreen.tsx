import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius, shadows } from '../theme';
import { RootStackParamList, BrandSection, Product } from '../types';
import { mockBrands, mockProducts, mockCampaigns } from '../data';
import { Header, ProductCard, ImageCard } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type BrandDetailRouteProp = RouteProp<RootStackParamList, 'BrandDetail'>;

const { width } = Dimensions.get('window');

export default function BrandDetailScreen() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<BrandDetailRouteProp>();
  const theme = themes[state.theme];

  // Find brand, handling redirects
  let brand = mockBrands.find(b => b.id === route.params.brandId);
  
  // Handle redirect to another brand
  useEffect(() => {
    if (brand?.redirectToBrand) {
      navigation.replace('BrandDetail', { brandId: brand.redirectToBrand });
    }
  }, [brand?.redirectToBrand, navigation]);

  // If redirecting, show loading
  if (brand?.redirectToBrand) {
    const targetBrand = mockBrands.find(b => b.id === brand!.redirectToBrand);
    brand = targetBrand || brand;
  }

  const brandProducts = mockProducts.filter(p => p.brand === brand?.name).slice(0, 6);
  const brandCampaigns = mockCampaigns.filter(c => c.brand === brand?.name).slice(0, 3);
  const featuredProduct = brand?.featuredProductId 
    ? mockProducts.find(p => p.id === brand!.featuredProductId) 
    : null;

  const handleBack = () => {
    navigation.goBack();
  };

  const handleProductPress = (productId: string) => {
    dispatch({ type: 'SHOW_TOAST', payload: 'Product Selected' });
  };

  const handleCampaignPress = (campaignId: string) => {
    navigation.navigate('Campaign', { campaignId });
  };

  const handleAddToCart = (product: Product) => {
    dispatch({ type: 'ADD_TO_CART', payload: { product, quantity: 1 } });
    dispatch({ type: 'SHOW_TOAST', payload: 'Added to Cart' });
  };

  const handleBuyNow = (product: Product) => {
    dispatch({ type: 'ADD_TO_CART', payload: { product, quantity: 1 } });
    navigation.navigate('Checkout');
  };

  const handleBookmark = (product: Product) => {
    dispatch({ type: 'SHOW_TOAST', payload: 'Added to Bookmarks' });
  };

  const renderSection = (section: BrandSection, index: number) => {
    switch (section.type) {
      case 'header':
        return (
          <View key={index} style={styles.sectionHeader}>
            <Text style={[styles.sectionHeaderTitle, { color: theme.colors.text }]}>
              {section.title}
            </Text>
            {section.subtitle && (
              <Text style={[styles.sectionHeaderSubtitle, { color: theme.colors.textSecondary }]}>
                {section.subtitle}
              </Text>
            )}
          </View>
        );
      
      case 'image':
        const imageSource = section.localImage || { uri: section.imageUrl };
        return (
          <View key={index} style={styles.imageSection}>
            <Image
              source={imageSource}
              style={styles.sectionImage}
              contentFit="cover"
            />
            {section.caption && (
              <Text style={[styles.imageCaption, { color: theme.colors.textMuted }]}>
                {section.caption}
              </Text>
            )}
          </View>
        );
      
      case 'text':
        return (
          <View key={index} style={styles.textSection}>
            {section.title && (
              <Text style={[styles.textTitle, { color: theme.colors.text }]}>
                {section.title}
              </Text>
            )}
            {section.subtitle && (
              <Text style={[styles.textBody, { color: theme.colors.textSecondary }]}>
                {section.subtitle}
              </Text>
            )}
          </View>
        );
      
      case 'product-cta':
        if (!featuredProduct) return null;
        return (
          <View key={index} style={[styles.productCta, { backgroundColor: theme.colors.card }]}>
            <Image
              source={{ uri: featuredProduct.image }}
              style={styles.ctaProductImage}
              contentFit="cover"
            />
            <Text style={[styles.ctaProductName, { color: theme.colors.text }]}>
              {featuredProduct.name}
            </Text>
            <Text style={[styles.ctaProductPrice, { color: colors.opulaGold }]}>
              ${featuredProduct.price}
            </Text>
            <View style={styles.ctaButtons}>
              <TouchableOpacity 
                style={[styles.ctaButton, styles.ctaButtonPrimary]}
                onPress={() => handleBuyNow(featuredProduct)}
              >
                <Text style={styles.ctaButtonTextPrimary}>Buy Now</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.ctaButton, { borderColor: theme.colors.border }]}
                onPress={() => handleAddToCart(featuredProduct)}
              >
                <Text style={[styles.ctaButtonText, { color: theme.colors.text }]}>Add to Cart</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.bookmarkButton}
                onPress={() => handleBookmark(featuredProduct)}
              >
                <Ionicons name="bookmark-outline" size={24} color={theme.colors.text} />
              </TouchableOpacity>
            </View>
          </View>
        );
      
      default:
        return null;
    }
  };

  if (!brand) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Header showBack showSettings />
        <View style={styles.notFound}>
          <Text style={[styles.notFoundText, { color: theme.colors.text }]}>
            Brand not found
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // Check if this is a custom brand page (has sections)
  const isCustomBrandPage = brand.sections && brand.sections.length > 0;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <Header showBack showSettings />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Image for custom brand pages */}
        {isCustomBrandPage && (brand.heroImage || brand.localHeroImage) && (
          <View style={styles.heroContainer}>
            <Image
              source={brand.localHeroImage || { uri: brand.heroImage }}
              style={styles.heroImage}
              contentFit="cover"
            />
            <View style={styles.heroOverlay}>
              <Text style={styles.heroTitle}>{brand.name}</Text>
              {brand.description && (
                <Text style={styles.heroSubtitle}>{brand.description}</Text>
              )}
            </View>
          </View>
        )}

        {/* Standard Brand Header (for non-custom pages) */}
        {!isCustomBrandPage && (
          <View style={[styles.brandHeader, { backgroundColor: theme.colors.card }]}>
            {brand.logo ? (
              <Image
                source={{ uri: brand.logo }}
                style={styles.brandLogo}
                contentFit="contain"
              />
            ) : (
              <View style={styles.placeholderLogo}>
                <Text style={styles.placeholderText}>{brand.name.charAt(0)}</Text>
              </View>
            )}
            <Text style={[styles.brandName, { color: theme.colors.text }]}>
              {brand.name}
            </Text>
          </View>
        )}

        {/* Custom Sections */}
        {isCustomBrandPage && brand.sections!.map((section, index) => renderSection(section, index))}

        {/* Campaigns (for standard pages) */}
        {!isCustomBrandPage && brandCampaigns.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Campaigns
            </Text>
            <FlatList
              data={brandCampaigns}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.horizontalList}
              renderItem={({ item }) => (
                <TouchableOpacity onPress={() => handleCampaignPress(item.id)} style={styles.campaignCard}>
                  <ImageCard
                    imageUrl={item.thumbnail}
                    title={item.name}
                    height={180}
                  />
                </TouchableOpacity>
              )}
            />
          </View>
        )}

        {/* Products (for standard pages) */}
        {!isCustomBrandPage && brandProducts.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Products
            </Text>
            <View style={styles.productsGrid}>
              {brandProducts.map((product) => (
                <View key={product.id} style={styles.productWrapper}>
                  <ProductCard
                    imageUrl={product.image}
                    name={product.name}
                    brand={product.brand}
                    price={product.price}
                    onPress={() => handleProductPress(product.id)}
                    style={styles.productCard}
                  />
                </View>
              ))}
            </View>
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
  // Hero styles
  heroContainer: {
    width: width,
    height: width * 1.4,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing[6],
    paddingBottom: spacing[8],
    background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
  },
  heroTitle: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize['4xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  heroSubtitle: {
    fontSize: typography.fontSize.lg,
    color: 'rgba(255,255,255,0.9)',
    marginTop: spacing[2],
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  // Standard brand header
  brandHeader: {
    alignItems: 'center',
    paddingVertical: spacing[8],
    marginHorizontal: spacing[4],
    marginTop: spacing[4],
    borderRadius: borderRadius.lg,
  },
  brandLogo: {
    width: 100,
    height: 100,
    marginBottom: spacing[4],
  },
  placeholderLogo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.opulaGold,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[4],
  },
  placeholderText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: colors.white,
  },
  brandName: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
  },
  // Section styles
  section: {
    marginTop: spacing[6],
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize.xl,
    marginBottom: spacing[4],
    paddingHorizontal: spacing[4],
  },
  // Custom section styles
  sectionHeader: {
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[6],
    marginTop: spacing[4],
  },
  sectionHeaderTitle: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    textAlign: 'center',
  },
  sectionHeaderSubtitle: {
    fontSize: typography.fontSize.base,
    textAlign: 'center',
    marginTop: spacing[2],
  },
  imageSection: {
    marginHorizontal: spacing[4],
    marginBottom: spacing[4],
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  sectionImage: {
    width: '100%',
    height: 220,
    borderRadius: borderRadius.lg,
  },
  imageCaption: {
    fontSize: typography.fontSize.sm,
    textAlign: 'center',
    paddingVertical: spacing[2],
    fontStyle: 'italic',
  },
  textSection: {
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[4],
  },
  textTitle: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing[2],
  },
  textBody: {
    fontSize: typography.fontSize.base,
    lineHeight: 24,
  },
  // Product CTA styles
  productCta: {
    marginHorizontal: spacing[4],
    marginVertical: spacing[6],
    padding: spacing[4],
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    ...shadows.lg,
  },
  ctaProductImage: {
    width: 200,
    height: 200,
    borderRadius: borderRadius.lg,
    marginBottom: spacing[4],
  },
  ctaProductName: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
    textAlign: 'center',
    marginBottom: spacing[2],
  },
  ctaProductPrice: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing[4],
  },
  ctaButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
  },
  ctaButton: {
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[5],
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  ctaButtonPrimary: {
    backgroundColor: colors.opulaGold,
  },
  ctaButtonText: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
  },
  ctaButtonTextPrimary: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.white,
  },
  bookmarkButton: {
    padding: spacing[3],
  },
  // List styles
  horizontalList: {
    paddingHorizontal: spacing[4],
    gap: spacing[4],
  },
  campaignCard: {
    width: 250,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing[4],
    justifyContent: 'space-between',
  },
  productWrapper: {
    width: '48%',
    marginBottom: spacing[4],
  },
  productCard: {
    width: '100%',
  },
  bottomPadding: {
    height: 100,
  },
});
