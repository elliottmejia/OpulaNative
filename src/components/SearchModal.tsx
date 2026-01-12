import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppContext } from '../context';
import { themes, colors, typography, spacing, borderRadius, shadows } from '../theme';
import { RootStackParamList } from '../types';
import { mockProducts, mockBrands, mockOnDemandVideos } from '../data';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function SearchModal() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const theme = themes[state.theme];
  const [searchQuery, setSearchQuery] = useState('');

  const handleClose = () => {
    dispatch({ type: 'TOGGLE_SEARCH' });
    setSearchQuery('');
  };

  const handleConcierge = () => {
    handleClose();
    dispatch({ type: 'OPEN_CONCIERGE_MODAL' });
  };

  // Filter results based on search query
  const filteredProducts = searchQuery.length > 0
    ? mockProducts.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const filteredBrands = searchQuery.length > 0
    ? mockBrands.filter(b => 
        b.name.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 3)
    : [];

  const filteredVideos = searchQuery.length > 0
    ? mockOnDemandVideos.filter(v => 
        v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 3)
    : [];

  const handleProductSelect = (productId: string) => {
    // Navigate to shop or product detail
    handleClose();
    navigation.navigate('MainTabs');
  };

  const handleBrandSelect = (brandId: string) => {
    handleClose();
    navigation.navigate('BrandDetail', { brandId });
  };

  const handleVideoSelect = (videoId: string) => {
    handleClose();
    navigation.navigate('OnDemandPlayer', { videoId });
  };

  if (!state.isSearchOpen) return null;

  return (
    <Modal
      visible={state.isSearchOpen}
      animationType="slide"
      transparent
      onRequestClose={handleClose}
    >
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
          <View style={[styles.searchBox, { 
            backgroundColor: state.theme === 'light' ? colors.gray100 : theme.colors.card 
          }]}>
            <Ionicons name="search" size={20} color={theme.colors.textMuted} />
            <TextInput
              style={[styles.searchInput, { color: theme.colors.text }]}
              placeholder="Search products, brands, videos..."
              placeholderTextColor={theme.colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color={theme.colors.textMuted} />
              </TouchableOpacity>
            )}
          </View>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={theme.colors.text} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Quick Actions */}
          {searchQuery.length === 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>
                Quick Actions
              </Text>
              <TouchableOpacity
                style={[styles.conciergeButton, { backgroundColor: colors.opulaGold }]}
                onPress={handleConcierge}
              >
                <Ionicons name="chatbubble-ellipses" size={20} color={colors.white} />
                <Text style={styles.conciergeText}>Ask the Opula Concierge</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Brands Results */}
          {filteredBrands.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>
                Brands
              </Text>
              {filteredBrands.map(brand => (
                <TouchableOpacity
                  key={brand.id}
                  style={[styles.resultItem, { borderBottomColor: theme.colors.border }]}
                  onPress={() => handleBrandSelect(brand.id)}
                >
                  <Text style={[styles.resultText, { color: theme.colors.text }]}>
                    {brand.name}
                  </Text>
                  <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} />
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Products Results */}
          {filteredProducts.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>
                Products
              </Text>
              {filteredProducts.map(product => (
                <TouchableOpacity
                  key={product.id}
                  style={[styles.resultItem, { borderBottomColor: theme.colors.border }]}
                  onPress={() => handleProductSelect(product.id)}
                >
                  <View>
                    <Text style={[styles.resultText, { color: theme.colors.text }]}>
                      {product.name}
                    </Text>
                    <Text style={[styles.resultSubtext, { color: theme.colors.textMuted }]}>
                      {product.brand} • ${product.price.toLocaleString()}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} />
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Videos Results */}
          {filteredVideos.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>
                Videos
              </Text>
              {filteredVideos.map(video => (
                <TouchableOpacity
                  key={video.id}
                  style={[styles.resultItem, { borderBottomColor: theme.colors.border }]}
                  onPress={() => handleVideoSelect(video.id)}
                >
                  <View>
                    <Text style={[styles.resultText, { color: theme.colors.text }]}>
                      {video.title}
                    </Text>
                    <Text style={[styles.resultSubtext, { color: theme.colors.textMuted }]}>
                      {video.category}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} />
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* No Results */}
          {searchQuery.length > 0 && 
           filteredBrands.length === 0 && 
           filteredProducts.length === 0 && 
           filteredVideos.length === 0 && (
            <View style={styles.noResults}>
              <Text style={[styles.noResultsText, { color: theme.colors.textMuted }]}>
                No results found for "{searchQuery}"
              </Text>
              <TouchableOpacity
                style={[styles.conciergeButton, { backgroundColor: colors.opulaGold, marginTop: spacing[4] }]}
                onPress={handleConcierge}
              >
                <Ionicons name="chatbubble-ellipses" size={20} color={colors.white} />
                <Text style={styles.conciergeText}>Ask the Concierge</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing[4],
    paddingBottom: spacing[3],
    borderBottomWidth: 1,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[2],
    borderRadius: borderRadius.lg,
    gap: spacing[2],
  },
  searchInput: {
    flex: 1,
    fontSize: typography.fontSize.base,
    paddingVertical: spacing[1],
  },
  closeButton: {
    marginLeft: spacing[3],
    padding: spacing[2],
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing[4],
  },
  section: {
    marginTop: spacing[4],
  },
  sectionTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    textTransform: 'uppercase',
    letterSpacing: typography.letterSpacing.wider,
    marginBottom: spacing[2],
  },
  conciergeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[4],
    borderRadius: borderRadius.lg,
    gap: spacing[2],
  },
  conciergeText: {
    color: colors.white,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing[3],
    borderBottomWidth: 1,
  },
  resultText: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
  },
  resultSubtext: {
    fontSize: typography.fontSize.sm,
    marginTop: 2,
  },
  noResults: {
    alignItems: 'center',
    paddingTop: spacing[8],
  },
  noResultsText: {
    fontSize: typography.fontSize.base,
    textAlign: 'center',
  },
});
