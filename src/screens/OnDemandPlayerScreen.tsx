import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList, Dimensions, StatusBar } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useVideoPlayer, VideoView } from 'expo-video';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius, shadows } from '../theme';
import { RootStackParamList, Product } from '../types';
import { mockOnDemandVideos } from '../data';
import { ProductCard } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type OnDemandRouteProp = RouteProp<RootStackParamList, 'OnDemandPlayer'>;

const getVideoDimensions = () => {
  const { width, height } = Dimensions.get('window');
  return {
    width,
    height: (width * 9) / 16,
    screenHeight: height,
  };
};

export default function OnDemandPlayerScreen() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<OnDemandRouteProp>();
  const theme = themes[state.theme];
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [dimensions, setDimensions] = useState(getVideoDimensions());

  const video = mockOnDemandVideos.find(v => v.id === route.params.videoId) || mockOnDemandVideos[0];
  
  const player = useVideoPlayer(
    video.videoUrl || 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    (player) => {
      player.loop = true;
      if (isPlaying) {
        player.play();
      }
    }
  );

  // Handle orientation changes
  useEffect(() => {
    const subscription = ScreenOrientation.addOrientationChangeListener((event) => {
      const orientation = event.orientationInfo.orientation;
      const isLandscape = 
        orientation === ScreenOrientation.Orientation.LANDSCAPE_LEFT ||
        orientation === ScreenOrientation.Orientation.LANDSCAPE_RIGHT;
      
      setIsFullscreen(isLandscape);
      setDimensions(getVideoDimensions());
    });

    // Check initial orientation
    ScreenOrientation.getOrientationAsync().then((orientation) => {
      const isLandscape = 
        orientation === ScreenOrientation.Orientation.LANDSCAPE_LEFT ||
        orientation === ScreenOrientation.Orientation.LANDSCAPE_RIGHT;
      setIsFullscreen(isLandscape);
    });

    return () => {
      ScreenOrientation.removeOrientationChangeListener(subscription);
    };
  }, []);

  // Update dimensions when screen size changes
  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', () => {
      setDimensions(getVideoDimensions());
    });
    return () => subscription.remove();
  }, []);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleProductPress = (product: Product) => {
    dispatch({ type: 'ADD_TO_CART', payload: { product, quantity: 1 } });
    dispatch({ type: 'SHOW_TOAST', payload: 'Added to Cart' });
  };

  const togglePlayPause = () => {
    if (isPlaying) {
      player.pause();
    } else {
      player.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Fullscreen landscape mode
  if (isFullscreen) {
    return (
      <View style={styles.fullscreenContainer}>
        <StatusBar hidden />
        <TouchableOpacity activeOpacity={1} onPress={togglePlayPause} style={styles.fullscreenTouchable}>
          <VideoView
            player={player}
            style={styles.fullscreenVideo}
            contentFit="contain"
            nativeControls={false}
          />
          {!isPlaying && (
            <View style={styles.playOverlay}>
              <View style={styles.playButton}>
                <Ionicons name="play" size={60} color={colors.white} />
              </View>
            </View>
          )}
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.exitFullscreenButton} 
          onPress={() => ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP)}
        >
          <Ionicons name="contract-outline" size={24} color={colors.white} />
        </TouchableOpacity>
      </View>
    );
  }

  // Normal portrait mode
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.headerBg }]}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.colors.text }]} numberOfLines={1}>
          {video.title}
        </Text>
        <TouchableOpacity 
          style={styles.fullscreenButton}
          onPress={() => ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE_RIGHT)}
        >
          <Ionicons name="expand-outline" size={24} color={theme.colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Video Player */}
        <TouchableOpacity activeOpacity={1} onPress={togglePlayPause}>
          <View style={[styles.videoContainer, { width: dimensions.width, height: dimensions.height }]}>
            <VideoView
              player={player}
              style={styles.video}
              contentFit="cover"
              nativeControls={false}
            />
            {!isPlaying && (
              <View style={styles.playOverlay}>
                <View style={styles.playButton}>
                  <Ionicons name="play" size={40} color={colors.white} />
                </View>
              </View>
            )}
          </View>
        </TouchableOpacity>

        {/* Video Info */}
        <View style={styles.videoInfo}>
          <Text style={[styles.category, { color: colors.opulaGold }]}>
            {video.category}
          </Text>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            {video.title}
          </Text>
          <Text style={[styles.description, { color: theme.colors.textSecondary }]}>
            {video.description}
          </Text>
        </View>

        {/* Related Products */}
        {video.products.length > 0 && (
          <View style={styles.productsSection}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Shop This Video
            </Text>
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
                />
              )}
            />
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    textAlign: 'center',
  },
  fullscreenButton: {
    width: 40,
    height: 40,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  videoContainer: {
    backgroundColor: colors.black,
  },
  video: {
    width: '100%',
    height: '100%',
  },
  playOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoInfo: {
    padding: spacing[4],
  },
  category: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    textTransform: 'uppercase',
    letterSpacing: typography.letterSpacing.wider,
    marginBottom: spacing[2],
  },
  title: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing[3],
  },
  description: {
    fontSize: typography.fontSize.base,
    lineHeight: 24,
  },
  productsSection: {
    marginTop: spacing[4],
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize.lg,
    marginBottom: spacing[3],
    paddingHorizontal: spacing[4],
  },
  productsList: {
    paddingHorizontal: spacing[4],
    gap: spacing[3],
  },
  bottomPadding: {
    height: 100,
  },
  // Fullscreen styles
  fullscreenContainer: {
    flex: 1,
    backgroundColor: colors.black,
  },
  fullscreenTouchable: {
    flex: 1,
  },
  fullscreenVideo: {
    flex: 1,
  },
  exitFullscreenButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
