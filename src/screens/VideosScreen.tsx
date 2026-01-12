import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius } from '../theme';
import { RootStackParamList, OnDemandVideo } from '../types';
import { mockLiveVideos, mockOnDemandVideos } from '../data';
import { Header, ImageCard, ContentCard } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop';

const LiveBadge = () => (
  <View style={styles.liveBadge}>
    <Text style={styles.liveBadgeText}>LIVE</Text>
  </View>
);

export default function VideosScreen() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const theme = themes[state.theme];

  const handleLiveVideoPress = (loungeId: string) => {
    navigation.navigate('LiveExperience', { loungeId });
  };

  const handleOnDemandVideoPress = (video: OnDemandVideo) => {
    if (video.disabled) {
      dispatch({ type: 'SHOW_TOAST', payload: 'Coming Soon' });
      return;
    }
    navigation.navigate('OnDemandPlayer', { videoId: video.id });
  };

  const categories = [
    "Travel Retail Exclusives",
    "Original Series",
    "Lifestyle",
    "Travel",
    "Fine Dining",
    "Health & Wellness",
    "The Arts",
    "Sports"
  ];

  const renderCategory = (category: string) => {
    const videos = mockOnDemandVideos.filter(v => v.category === category);
    if (videos.length === 0) return null;

    return (
      <View key={category} style={styles.categorySection}>
        {category === "Original Series" && (
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Opula On-Demand Programs
          </Text>
        )}
        <Text style={[styles.categoryTitle, { color: theme.colors.textMuted }]}>
          {category}
        </Text>
        <FlatList
          data={videos}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.horizontalList}
          renderItem={({ item }) => (
            <ContentCard
              imageUrl={item.thumbnail || FALLBACK_IMAGE}
              title={item.title}
              subtitle={item.description}
              onPress={() => handleOnDemandVideoPress(item)}
              disabled={item.disabled}
              style={styles.videoCard}
            />
          )}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <Header showSettings />
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Live Video Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Live Video
          </Text>
          {mockLiveVideos.map((video) => (
            <TouchableOpacity
              key={video.id}
              onPress={() => handleLiveVideoPress(video.id)}
              activeOpacity={0.9}
              style={styles.liveCardContainer}
            >
              <ImageCard
                imageUrl={video.imageUrl || FALLBACK_IMAGE}
                title={video.title}
                badge={<LiveBadge />}
                height={220}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* On-Demand Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Watch and Shop
          </Text>
          
          {categories.map(renderCategory)}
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
    paddingHorizontal: spacing[4],
    marginTop: spacing[4],
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.normal,
    marginBottom: spacing[4],
  },
  categorySection: {
    marginBottom: spacing[6],
  },
  categoryTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    textTransform: 'uppercase',
    letterSpacing: typography.letterSpacing.wider,
    marginBottom: spacing[3],
    paddingHorizontal: spacing[4],
    marginLeft: -spacing[4],
  },
  horizontalList: {
    paddingLeft: 0,
    gap: spacing[4],
  },
  liveCardContainer: {
    marginBottom: spacing[4],
  },
  videoCard: {
    marginRight: 0,
  },
  liveBadge: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: spacing[2],
    paddingVertical: spacing[1],
    borderRadius: 4,
  },
  liveBadgeText: {
    color: colors.red600,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: typography.letterSpacing.wider,
  },
  bottomPadding: {
    height: 100,
  },
});
