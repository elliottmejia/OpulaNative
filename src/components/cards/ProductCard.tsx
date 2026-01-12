import React, { ReactNode } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useAppContext } from '../../context';
import { themes, borderRadius, shadows, spacing, typography, colors } from '../../theme';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop';

interface ProductCardProps {
  imageUrl: string;
  imageAlt?: string;
  name: string;
  brand?: string;
  price: number;
  badge?: ReactNode;
  onPress?: () => void;
  style?: object;
  disabled?: boolean;
}

export default function ProductCard({
  imageUrl,
  imageAlt,
  name,
  brand,
  price,
  badge,
  onPress,
  style,
  disabled = false,
}: ProductCardProps) {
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
        {badge && <View style={styles.badgeContainer}>{badge}</View>}
      </View>
      
      <View style={styles.content}>
        <Text style={[styles.name, { color: theme.colors.text }]} numberOfLines={2}>
          {name}
        </Text>
        {brand && (
          <Text style={[styles.brand, { color: theme.colors.textMuted }]} numberOfLines={1}>
            {brand}
          </Text>
        )}
        <Text style={[styles.price, { color: colors.opulaGold }]}>
          ${price.toLocaleString()}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 160,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.md,
  },
  disabled: {
    opacity: 0.6,
  },
  imageContainer: {
    position: 'relative',
    height: 160,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badgeContainer: {
    position: 'absolute',
    top: spacing[2],
    right: spacing[2],
  },
  content: {
    padding: spacing[3],
  },
  name: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    lineHeight: 18,
  },
  brand: {
    fontSize: typography.fontSize.xs,
    marginTop: 2,
  },
  price: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    marginTop: spacing[2],
  },
});
