import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useAppContext } from '../../context';
import { themes, borderRadius, shadows, spacing, typography } from '../../theme';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop';

interface ContentCardProps {
  imageUrl: string;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  style?: object;
  disabled?: boolean;
}

export default function ContentCard({
  imageUrl,
  title,
  subtitle,
  onPress,
  style,
  disabled = false,
}: ContentCardProps) {
  const { state } = useAppContext();
  const theme = themes[state.theme];

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: theme.colors.card },
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={disabled}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: imageUrl || FALLBACK_IMAGE }}
          style={styles.image}
          contentFit="cover"
          transition={300}
        />
      </View>
      
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.colors.text }]} numberOfLines={2}>
          {title}
        </Text>
        {subtitle && (
          <Text style={[styles.subtitle, { color: theme.colors.textMuted }]} numberOfLines={1}>
            {subtitle}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 250,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.md,
  },
  disabled: {
    opacity: 0.6,
  },
  imageContainer: {
    height: 140,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  content: {
    padding: spacing[3],
  },
  title: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
  },
  subtitle: {
    fontSize: typography.fontSize.xs,
    marginTop: 4,
  },
});
