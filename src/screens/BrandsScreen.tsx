import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';

// App context for global state (theme, toast, auth, etc.)
import { useAppContext } from '../context';

// Design system tokens
import { themes, typography, spacing, colors, borderRadius, shadows } from '../theme';

// Color manipulation utilities
import { darkenColor } from '../utils';

// Type definitions
import { RootStackParamList, Brand } from '../types';

// Mock data - replace with API call in production
import { mockBrands } from '../data';

// Shared components
import { Header } from '../components';

// Navigation type for type-safe route params
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// ============================================================================
// LAYOUT CALCULATIONS
// ============================================================================
const { width } = Dimensions.get('window');
// Two-column grid: full width minus horizontal padding (spacing[4] * 2) minus gap between cards (spacing[3])
const CARD_WIDTH = (width - spacing[4] * 2 - spacing[3]) / 2;

// ============================================================================
// COMPONENT
// ============================================================================
export default function BrandsScreen() {
  // Global state and dispatch for actions (toast, theme, etc.)
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();

  // Current theme colors based on user preference (light/dark/blue)
  const theme = themes[state.theme];

  // ---------------------------------------------------------------------------
  // HANDLERS
  // ---------------------------------------------------------------------------

  /**
   * Handle brand card press
   * - Disabled brands show "Coming Soon" toast
   * - Active brands navigate to detail screen
   */
  const handleBrandPress = (brand: Brand) => {
    if (brand.disabled) {
      dispatch({ type: 'SHOW_TOAST', payload: 'Coming Soon' });
      return;
    }
    navigation.navigate('BrandDetail', { brandId: brand.id });
  };

  // ---------------------------------------------------------------------------
  // RENDER FUNCTIONS
  // ---------------------------------------------------------------------------

  /**
   * Render individual brand card in the grid
   * @param item - Brand data object
   * @param index - Position in list (used for alternating styles if needed)
   */
  const renderBrand = ({ item, index }: { item: Brand; index: number }) => {
    // Determine logo source: local asset takes priority over remote URL
    const hasLogo = item.logo || item.localLogo;
    const logoSource = item.localLogo || { uri: item.logo };
    const isEven = index % 2 === 0; // Available for alternating card styles
    
    return (
      <TouchableOpacity
        style={[
          styles.brandCard,
          { backgroundColor: theme.colors.card },
          item.disabled && styles.disabled, // Reduce opacity for disabled brands
        ]}
        onPress={() => handleBrandPress(item)}
        activeOpacity={0.85}
      >
        {/* ----------------------------------------------------------------- */}
        {/* LOGO SECTION                                                      */}
        {/* ----------------------------------------------------------------- */}
        <View style={[styles.logoContainer, { backgroundColor: theme.colors.backgroundSecondary }]}>
          {hasLogo ? (
            // Brand has a logo (local or remote)
            <Image
              source={logoSource}
              style={[
                styles.logo,
                item.localLogo && styles.logoFullBleed, // Full bleed for local assets
                { width: '100%', height: '142%' } // Override for custom sizing
              ]}
              contentFit={item.localLogo ? "cover" : "fill"}
              transition={200} // Fade-in animation duration (ms)
            />
          ) : (
              // Fallback: gradient circle with brand initials
              <LinearGradient
                colors={[darkenColor(colors.opulaGold, 0.2), colors.opulaGold]}
                style={styles.placeholderLogo}
                start={{ x: 0, y: 1 }} // Gradient from bottom-left
                end={{ x: 1, y: 0 }}   // to top-right
              >
                <Text style={styles.placeholderText}>
                  {/* Display first letter of first and second word */}
                  {item.name.charAt(0)}{item.name.split(' ')[1]?.charAt(0)}
                </Text>
            </LinearGradient>
          )}
        </View>

        {/* ----------------------------------------------------------------- */}
        {/* INFO SECTION                                                      */}
        {/* ----------------------------------------------------------------- */}
        <View style={styles.nameContainer}>
          <Text
            style={[styles.brandName, { color: theme.colors.text }]}
            numberOfLines={2} // Truncate long names with ellipsis
          >
            {item.name}
          </Text>

          {/* View CTA or Coming Soon status */}
          {!item.disabled ? (
            <View style={styles.viewIndicator}>
              <Text style={[styles.viewText, { color: colors.opulaGold }]}>View</Text>
            </View>
          ) : (
            <Text style={[styles.comingSoon, { color: theme.colors.textMuted }]}>
              Coming Soon
            </Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  // ---------------------------------------------------------------------------
  // MAIN RENDER
  // ---------------------------------------------------------------------------
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={['top']} // Only apply safe area to top (bottom handled by tab bar)
    >
      {/* Global header with settings access */}
      <Header showSettings />
      
      <View style={styles.content}>
        {/* Screen title */}
        <Text style={[styles.title, { color: theme.colors.text }]}>
          Luxury Brands
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>
          Discover our curated collection
        </Text>
        
        {/* Brand grid - 2 columns */}
        <FlatList
          data={mockBrands}
          renderItem={renderBrand}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={styles.row} // Styles applied to each row of columns
        />
      </View>
    </SafeAreaView>
  );
}

// ============================================================================
// STYLES
// ============================================================================
const styles = StyleSheet.create({
  // ---------------------------------------------------------------------------
  // LAYOUT
  // ---------------------------------------------------------------------------
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing[4], // 16px horizontal padding
  },

  // ---------------------------------------------------------------------------
  // TYPOGRAPHY
  // ---------------------------------------------------------------------------
  title: {
    fontFamily: typography.fontFamily.serif, // Tinos font
    fontSize: typography.fontSize['2xl'],    // 24px
    marginTop: spacing[4],
    marginBottom: spacing[1],
  },
  subtitle: {
    fontSize: typography.fontSize.sm,        // 14px
    marginBottom: spacing[4],
    letterSpacing: typography.letterSpacing.wide,
  },

  // ---------------------------------------------------------------------------
  // GRID
  // ---------------------------------------------------------------------------
  grid: {
    paddingBottom: 100, // Space for bottom tab bar
  },
  row: {
    justifyContent: 'space-between', // Distribute cards evenly
    marginBottom: spacing[4],        // Gap between rows
  },

  // ---------------------------------------------------------------------------
  // CARD
  // ---------------------------------------------------------------------------
  brandCard: {
    width: CARD_WIDTH,           // Calculated for 2-column layout
    borderRadius: borderRadius.xl, // 24px rounded corners
    overflow: 'hidden',          // Clip logo to card bounds
    ...shadows.md,               // Medium elevation shadow
  },
  disabled: {
    opacity: 0.6, // Dim disabled cards
  },

  // ---------------------------------------------------------------------------
  // LOGO
  // ---------------------------------------------------------------------------
  logoContainer: {
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing[4],
    overflow: 'hidden', // Clip oversized logos
  },
  logo: {
    width: 70,
    height: 70,
  },
  logoFullBleed: {
  // Extends logo to fill container edge-to-edge (for local assets)
    width: '100%',
    height: '100%',
    borderRadius: 0,
  },
  placeholderLogo: {
    // Circular gradient fallback when no logo available
    width: 60,
    height: 60,
    borderRadius: 30, // Perfect circle
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },

  // ---------------------------------------------------------------------------
  // INFO SECTION
  // ---------------------------------------------------------------------------
  nameContainer: {
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[3],
    minHeight: 70,              // Consistent card height
    justifyContent: 'space-between',
  },
  brandName: {
    fontSize: typography.fontSize.base, // 16px
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing[1],
  },
  viewIndicator: {
    marginTop: spacing[1],
  },
  viewText: {
    fontSize: typography.fontSize.xs,  // 12px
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
