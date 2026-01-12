import React, { ReactNode } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppContext } from '../../context';
import { themes, borderRadius, shadows, spacing, typography } from '../../theme';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop';

interface ImageCardProps {
  imageUrl: string;
  imageAlt?: string;
  title?: string;
  subtitle?: string;
  badge?: ReactNode;
  overlayContent?: ReactNode;
  onPress?: () => void;
  height?: number;
  hideOverlay?: boolean;
  style?: object;
}

export default function ImageCard({
  imageUrl,
  imageAlt,
  title,
  subtitle,
  badge,
  overlayContent,
  onPress,
  height = 220,
  hideOverlay = false,
  style,
}: ImageCardProps) {
  const { state } = useAppContext();
  const theme = themes[state.theme];

  const content = (
    <View style={[styles.container, { height }, style]}>
      <Image
        source={{ uri: imageUrl || FALLBACK_IMAGE }}
        style={styles.image}
        contentFit="cover"
        transition={300}
      />
      
      {!hideOverlay && (
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          style={styles.gradient}
        />
      )}

      {badge && (
        <View style={styles.badgeContainer}>
          {badge}
        </View>
      )}

      {!hideOverlay && (overlayContent || title) && (
        <View style={styles.overlayContent}>
          {overlayContent || (
            <>
              {title && <Text style={styles.title}>{title}</Text>}
              {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
            </>
          )}
        </View>
      )}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.touchable}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  touchable: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.md,
  },
  container: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    position: 'relative',
    ...shadows.md,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
  },
  badgeContainer: {
    position: 'absolute',
    top: spacing[3],
    left: spacing[3],
    zIndex: 10,
  },
  overlayContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing[4],
  },
  title: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: '#fff',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  subtitle: {
    fontSize: typography.fontSize.sm,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
});
