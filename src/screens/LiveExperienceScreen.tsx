import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, FlatList } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius, shadows } from '../theme';
import { RootStackParamList, Product } from '../types';
import { mockLiveVideos } from '../data';
import { ProductCard } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type LiveExperienceRouteProp = RouteProp<RootStackParamList, 'LiveExperience'>;

const { width, height } = Dimensions.get('window');

export default function LiveExperienceScreen() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<LiveExperienceRouteProp>();
  const theme = themes[state.theme];
  const [showProducts, setShowProducts] = useState(true);

  const video = mockLiveVideos.find(v => v.id === route.params.loungeId) || mockLiveVideos[0];
  
  const player = useVideoPlayer(video.videoUrl || '', (player) => {
    player.loop = true;
    player.play();
  });

  const handleBack = () => {
    navigation.goBack();
  };

  const handleProductPress = (product: Product) => {
    dispatch({ type: 'ADD_TO_CART', payload: { product, quantity: 1 } });
    dispatch({ type: 'SHOW_TOAST', payload: 'Added to Cart' });
  };

  const toggleProducts = () => {
    setShowProducts(!showProducts);
  };

  return (
    <View style={styles.container}>
      {/* Video Background */}
      <VideoView
        player={player}
        style={styles.video}
        contentFit="cover"
        nativeControls={false}
      />

      {/* Overlay Controls */}
      <View style={styles.overlay}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="chevron-back" size={28} color={colors.white} />
          </TouchableOpacity>
          
          <View style={styles.liveBadge}>
            <View style={styles.liveIndicator} />
            <Text style={styles.liveText}>LIVE</Text>
          </View>

          <TouchableOpacity onPress={toggleProducts} style={styles.toggleButton}>
            <Ionicons 
              name={showProducts ? 'bag' : 'bag-outline'} 
              size={24} 
              color={colors.white} 
            />
          </TouchableOpacity>
        </View>

        {/* Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{video.title}</Text>
          <Text style={styles.subtitle}>{video.lounge}</Text>
        </View>

        {/* Products Carousel */}
        {showProducts && (
          <View style={styles.productsContainer}>
            <Text style={styles.productsTitle}>Shop Now</Text>
            <FlatList
              data={video.products}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.productsList}
              renderItem={({ item }) => (
                <ProductCard
                  imageUrl={item.image}
                  name={item.name}
                  brand={item.brand}
                  price={item.price}
                  onPress={() => handleProductPress(item)}
                  style={styles.productCard}
                />
              )}
            />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  video: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing[4],
    paddingTop: spacing[12],
    paddingBottom: spacing[4],
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[2],
    borderRadius: borderRadius.full,
    gap: spacing[2],
  },
  liveIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.red600,
  },
  liveText: {
    color: colors.white,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: typography.letterSpacing.wider,
  },
  toggleButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainer: {
    paddingHorizontal: spacing[4],
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    color: colors.white,
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: typography.fontSize.base,
    marginTop: spacing[1],
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  productsContainer: {
    paddingBottom: spacing[8],
  },
  productsTitle: {
    color: colors.white,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing[3],
    paddingHorizontal: spacing[4],
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  productsList: {
    paddingHorizontal: spacing[4],
    gap: spacing[3],
  },
  productCard: {
    width: 140,
  },
});
