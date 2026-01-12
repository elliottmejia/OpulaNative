import React from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius, shadows } from '../theme';
import { RootStackParamList } from '../types';
import { mockBrands, mockProducts, mockCampaigns } from '../data';
import { Header, ProductCard, ImageCard } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type BrandDetailRouteProp = RouteProp<RootStackParamList, 'BrandDetail'>;

export default function BrandDetailScreen() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<BrandDetailRouteProp>();
  const theme = themes[state.theme];

  const brand = mockBrands.find(b => b.id === route.params.brandId);
  const brandProducts = mockProducts.filter(p => p.brand === brand?.name).slice(0, 6);
  const brandCampaigns = mockCampaigns.filter(c => c.brand === brand?.name).slice(0, 3);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleProductPress = (productId: string) => {
    dispatch({ type: 'SHOW_TOAST', payload: 'Product Selected' });
  };

  const handleCampaignPress = (campaignId: string) => {
    navigation.navigate('Campaign', { campaignId });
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

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <Header showBack showSettings />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Brand Header */}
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

        {/* Campaigns */}
        {brandCampaigns.length > 0 && (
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

        {/* Products */}
        {brandProducts.length > 0 && (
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
  section: {
    marginTop: spacing[6],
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
