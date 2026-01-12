import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius, shadows } from '../theme';
import { RootStackParamList, Brand } from '../types';
import { mockBrands } from '../data';
import { Header } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function BrandsScreen() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const theme = themes[state.theme];

  const handleBrandPress = (brand: Brand) => {
    if (brand.disabled) {
      dispatch({ type: 'SHOW_TOAST', payload: 'Coming Soon' });
      return;
    }
    navigation.navigate('BrandDetail', { brandId: brand.id });
  };

  const renderBrand = ({ item }: { item: Brand }) => {
    const hasLogo = item.logo || item.localLogo;
    const logoSource = item.localLogo || { uri: item.logo };
    
    return (
      <TouchableOpacity
        style={[
          styles.brandCard,
          { backgroundColor: theme.colors.card },
          item.disabled && styles.disabled,
        ]}
        onPress={() => handleBrandPress(item)}
        activeOpacity={0.8}
      >
        {hasLogo ? (
          <Image
            source={logoSource}
            style={styles.brandLogo}
            contentFit="contain"
            transition={300}
          />
        ) : (
          <View style={styles.placeholderLogo}>
            <Text style={[styles.placeholderText, { color: theme.colors.text }]}>
              {item.name.charAt(0)}
            </Text>
          </View>
        )}
        <Text 
          style={[styles.brandName, { color: theme.colors.text }]} 
          numberOfLines={2}
        >
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <Header showSettings />
      
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          Luxury Brands
        </Text>
        
        <FlatList
          data={mockBrands}
          renderItem={renderBrand}
          keyExtractor={(item) => item.id}
          numColumns={3}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={styles.row}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing[4],
  },
  title: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize.xl,
    marginVertical: spacing[4],
  },
  grid: {
    paddingBottom: 100,
  },
  row: {
    justifyContent: 'flex-start',
    gap: spacing[3],
    marginBottom: spacing[3],
  },
  brandCard: {
    width: '31%',
    aspectRatio: 1,
    borderRadius: borderRadius.lg,
    padding: spacing[3],
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  disabled: {
    opacity: 0.5,
  },
  brandLogo: {
    width: 50,
    height: 50,
    marginBottom: spacing[2],
  },
  placeholderLogo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.opulaGold,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[2],
  },
  placeholderText: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
  },
  brandName: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.medium,
    textAlign: 'center',
  },
});
