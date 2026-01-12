import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius, shadows } from '../theme';
import { darkenColor } from '../utils';
import { RootStackParamList, Brand } from '../types';
import { mockBrands } from '../data';
import { Header } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - spacing[4] * 2 - spacing[3]) / 2;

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

  const renderBrand = ({ item, index }: { item: Brand; index: number }) => {
    const hasLogo = item.logo || item.localLogo;
    const logoSource = item.localLogo || { uri: item.logo };
    const isEven = index % 2 === 0;
    
    return (
      <TouchableOpacity
        style={[
          styles.brandCard,
          { backgroundColor: theme.colors.card },
          item.disabled && styles.disabled,
        ]}
        onPress={() => handleBrandPress(item)}
        activeOpacity={0.85}
      >
        {/* Logo container */}
        <View style={[styles.logoContainer, { backgroundColor: theme.colors.backgroundSecondary }]}>
          {hasLogo ? (
            <Image
              source={logoSource}
              style={[styles.brandLogo, item.localLogo && styles.brandLogoFull,
              { width: '100%', height: '150%' }
              ]}
              contentFit={item.localLogo ? "cover" : "fill"}
              transition={200}
            />
          ) : (
              <LinearGradient
                colors={[darkenColor(colors.opulaGold, 0.2), colors.opulaGold]}
                style={styles.placeholderLogo}
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.placeholderText}>
                  {item.name.charAt(0)}{item.name.split(' ')[1].charAt(0)}
                </Text>
            </LinearGradient>
          )}
        </View>

        {/* Brand name */}
        <View style={styles.nameContainer}>
          <Text
            style={[styles.brandName, { color: theme.colors.text }]}
            numberOfLines={2}
          >
            {item.name}
          </Text>
          {!item.disabled && (
            <View style={styles.viewIndicator}>
              <Text style={[styles.viewText, { color: colors.opulaGold }]}>View</Text>
            </View>
          )}
          {item.disabled && (
            <Text style={[styles.comingSoon, { color: theme.colors.textMuted }]}>
              Coming Soon
            </Text>
          )}
        </View>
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
        <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>
          Discover our curated collection
        </Text>
        
        <FlatList
          data={mockBrands}
          renderItem={renderBrand}
          keyExtractor={(item) => item.id}
          numColumns={2}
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
    fontSize: typography.fontSize['2xl'],
    marginTop: spacing[4],
    marginBottom: spacing[1],
  },
  subtitle: {
    fontSize: typography.fontSize.sm,
    marginBottom: spacing[4],
    letterSpacing: typography.letterSpacing.wide,
  },
  grid: {
    paddingBottom: 100,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: spacing[4],
  },
  brandCard: {
    width: CARD_WIDTH,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    ...shadows.md,
  },
  disabled: {
    opacity: 0.6,
  },
  logoContainer: {
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing[4],
    overflow: 'hidden',
  },
  brandLogo: {
    width: 70,
    height: 70,
  },
  brandLogoFull: {
    width: '100%',
    height: '100%',
    borderRadius: 0,
  },
  placeholderLogo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
  nameContainer: {
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[3],
    minHeight: 70,
    justifyContent: 'space-between',
  },
  brandName: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing[1],
  },
  viewIndicator: {
    marginTop: spacing[1],
  },
  viewText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
    textTransform: 'uppercase',
    letterSpacing: typography.letterSpacing.wider,
  },
  comingSoon: {
    fontSize: typography.fontSize.xs,
    fontStyle: 'italic',
    marginTop: spacing[1],
  },
});
