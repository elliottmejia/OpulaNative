import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context';
import { themes, typography, spacing, colors, borderRadius, shadows } from '../theme';
import { RootStackParamList, Event } from '../types';
import { mockEvents } from '../data';
import { Header, ImageCard } from '../components';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function EventsScreen() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const theme = themes[state.theme];

  const handleEventPress = (event: Event) => {
    if (event.disabled) {
      dispatch({ type: 'SHOW_TOAST', payload: 'Coming Soon' });
      return;
    }
    navigation.navigate('EventDetail', { eventId: event.id });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <Header showSettings />
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            Exclusive Events
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>
            Access to the world's most prestigious and invitation-only events
          </Text>
        </View>

        <View style={styles.eventsList}>
          {mockEvents.map((event) => (
            <TouchableOpacity
              key={event.id}
              onPress={() => handleEventPress(event)}
              activeOpacity={0.9}
              style={[
                styles.eventCard,
                event.disabled && styles.disabled,
              ]}
            >
              <ImageCard
                imageUrl={event.image}
                height={200}
                hideOverlay
              />
              <View style={[styles.eventInfo, { backgroundColor: theme.colors.card }]}>
                <Text style={[styles.eventName, { color: theme.colors.text }]} numberOfLines={2}>
                  {event.name}
                </Text>
                
                <View style={styles.eventMeta}>
                  <View style={styles.metaItem}>
                    <Ionicons name="calendar-outline" size={16} color={theme.colors.textMuted} />
                    <Text style={[styles.metaText, { color: theme.colors.textMuted }]}>
                      {event.date}
                    </Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Ionicons name="location-outline" size={16} color={theme.colors.textMuted} />
                    <Text style={[styles.metaText, { color: theme.colors.textMuted }]}>
                      {event.location}
                    </Text>
                  </View>
                </View>

                <Text style={[styles.eventDescription, { color: theme.colors.textSecondary }]} numberOfLines={2}>
                  {event.description}
                </Text>

                <View style={styles.inclusions}>
                  {event.inclusions.slice(0, 3).map((inclusion, index) => (
                    <View 
                      key={index} 
                      style={[styles.inclusionChip, { backgroundColor: colors.opulaGold + '20' }]}
                    >
                      <Text style={[styles.inclusionText, { color: colors.opulaGold }]}>
                        {inclusion}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </TouchableOpacity>
          ))}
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
  title: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize['2xl'],
    marginBottom: spacing[2],
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    lineHeight: 24,
    marginBottom: spacing[4],
  },
  eventsList: {
    paddingHorizontal: spacing[4],
    gap: spacing[6],
  },
  eventCard: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.lg,
  },
  disabled: {
    opacity: 0.6,
  },
  eventInfo: {
    padding: spacing[4],
  },
  eventName: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing[3],
  },
  eventMeta: {
    flexDirection: 'row',
    gap: spacing[4],
    marginBottom: spacing[3],
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[1],
  },
  metaText: {
    fontSize: typography.fontSize.sm,
  },
  eventDescription: {
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
    marginBottom: spacing[3],
  },
  inclusions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[2],
  },
  inclusionChip: {
    paddingHorizontal: spacing[2],
    paddingVertical: spacing[1],
    borderRadius: borderRadius.sm,
  },
  inclusionText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.medium,
  },
  bottomPadding: {
    height: 100,
  },
});
