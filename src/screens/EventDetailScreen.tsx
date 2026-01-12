import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius, shadows } from '../theme';
import { RootStackParamList } from '../types';
import { mockEvents } from '../data';
import { Header } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type EventDetailRouteProp = RouteProp<RootStackParamList, 'EventDetail'>;

export default function EventDetailScreen() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<EventDetailRouteProp>();
  const theme = themes[state.theme];

  const event = mockEvents.find(e => e.id === route.params.eventId);

  const handleRequestAccess = () => {
    dispatch({ type: 'SHOW_TOAST', payload: 'Request Submitted' });
  };

  if (!event) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Header showBack showSettings />
        <View style={styles.notFound}>
          <Text style={[styles.notFoundText, { color: theme.colors.text }]}>
            Event not found
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <Header showBack showSettings />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <Image
          source={{ uri: event.image }}
          style={styles.heroImage}
          contentFit="cover"
        />

        {/* Event Info */}
        <View style={styles.content}>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            {event.name}
          </Text>

          <View style={styles.metaContainer}>
            <View style={styles.metaItem}>
              <Ionicons name="calendar-outline" size={20} color={colors.opulaGold} />
              <Text style={[styles.metaText, { color: theme.colors.textSecondary }]}>
                {event.date}
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="location-outline" size={20} color={colors.opulaGold} />
              <Text style={[styles.metaText, { color: theme.colors.textSecondary }]}>
                {event.location}
              </Text>
            </View>
          </View>

          <Text style={[styles.description, { color: theme.colors.textSecondary }]}>
            {event.description}
          </Text>

          {/* Inclusions */}
          <View style={styles.inclusionsSection}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              What's Included
            </Text>
            {event.inclusions.map((inclusion, index) => (
              <View key={index} style={styles.inclusionItem}>
                <Ionicons name="checkmark-circle" size={20} color={colors.opulaGold} />
                <Text style={[styles.inclusionText, { color: theme.colors.text }]}>
                  {inclusion}
                </Text>
              </View>
            ))}
          </View>

          {/* Request Access Button */}
          <TouchableOpacity
            style={styles.requestButton}
            onPress={handleRequestAccess}
          >
            <Text style={styles.requestButtonText}>Request Access</Text>
          </TouchableOpacity>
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
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundText: {
    fontSize: typography.fontSize.lg,
  },
  heroImage: {
    width: '100%',
    height: 300,
  },
  content: {
    padding: spacing[4],
  },
  title: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing[4],
  },
  metaContainer: {
    marginBottom: spacing[4],
    gap: spacing[2],
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
  metaText: {
    fontSize: typography.fontSize.base,
  },
  description: {
    fontSize: typography.fontSize.base,
    lineHeight: 24,
    marginBottom: spacing[6],
  },
  inclusionsSection: {
    marginBottom: spacing[6],
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize.lg,
    marginBottom: spacing[4],
  },
  inclusionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
    marginBottom: spacing[3],
  },
  inclusionText: {
    fontSize: typography.fontSize.base,
  },
  requestButton: {
    backgroundColor: colors.opulaGold,
    paddingVertical: spacing[4],
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    ...shadows.md,
  },
  requestButtonText: {
    color: colors.white,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
  },
  bottomPadding: {
    height: 100,
  },
});
