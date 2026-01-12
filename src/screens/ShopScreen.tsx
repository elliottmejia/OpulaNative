import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius } from '../theme';
import { RootStackParamList, Campaign } from '../types';
import { mockCampaigns, mockProducts } from '../data';
import { Header, ImageCard, ProductCard } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop';

export default function ShopScreen() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const theme = themes[state.theme];
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...new Set(mockProducts.map(p => p.category).filter(Boolean))];

  const handleCampaignPress = (campaign: Campaign) => {
    navigation.navigate('Campaign', { campaignId: campaign.id });
  };

  const handleProductPress = (productId: string) => {
    // For now, just show toast - you could navigate to a product detail screen
    dispatch({ type: 'SHOW_TOAST', payload: 'Product Selected' });
  };

  const handleAddToCart = (product: typeof mockProducts[0]) => {
    dispatch({ type: 'ADD_TO_CART', payload: { product, quantity: 1 } });
    dispatch({ type: 'SHOW_TOAST', payload: 'Added to Cart' });
  };

  const filteredProducts = activeCategory === 'All'
    ? mockProducts
    : mockProducts.filter(p => p.category === activeCategory);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <Header showSettings />
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Featured Campaigns */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Featured Campaigns
          </Text>
          <FlatList
            data={mockCampaigns.slice(0, 5)}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.horizontalList}
            renderItem={({ item }) => (
              <TouchableOpacity 
                onPress={() => handleCampaignPress(item)}
                style={styles.campaignCard}
              >
                <ImageCard
                  imageUrl={item.thumbnail || FALLBACK_IMAGE}
                  title={item.name}
                  subtitle={item.brand}
                  height={200}
                />
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Category Filter */}
        <View style={styles.categoryContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryChip,
                  { 
                    backgroundColor: activeCategory === category 
                      ? colors.opulaGold 
                      : theme.colors.card 
                  }
                ]}
                onPress={() => setActiveCategory(category as string)}
              >
                <Text 
                  style={[
                    styles.categoryChipText,
                    { 
                      color: activeCategory === category 
                        ? colors.white 
                        : theme.colors.text 
                    }
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Products Grid */}
        <View style={styles.productsSection}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Shop Products
          </Text>
          <View style={styles.productsGrid}>
            {filteredProducts.slice(0, 12).map((product) => (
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
    marginTop: spacing[4],
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize.xl,
    marginBottom: spacing[4],
    paddingHorizontal: spacing[4],
  },
  horizontalList: {
    paddingHorizontal: spacing[4],
    gap: spacing[4],
  },
  campaignCard: {
    width: 280,
  },
  categoryContainer: {
    marginTop: spacing[6],
  },
  categoryList: {
    paddingHorizontal: spacing[4],
    gap: spacing[2],
  },
  categoryChip: {
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
    borderRadius: borderRadius.full,
  },
  categoryChipText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
  },
  productsSection: {
    marginTop: spacing[6],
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
