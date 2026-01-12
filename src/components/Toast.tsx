import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useAppContext } from '../context';
import { themes, colors, spacing, borderRadius, shadows } from '../theme';

export default function Toast() {
  const { state, dispatch } = useAppContext();
  const theme = themes[state.theme];
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(-20)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (state.toast) {
      // Show animation
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      // Shake if repeated
      if (state.toast.shakeKey > 0) {
        Animated.sequence([
          Animated.timing(shakeAnim, { toValue: -5, duration: 50, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: 5, duration: 50, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: -5, duration: 50, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: 5, duration: 50, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
        ]).start();
      }

      // Auto-hide after 2 seconds
      const timer = setTimeout(() => {
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(translateY, {
            toValue: -20,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start(() => {
          dispatch({ type: 'HIDE_TOAST' });
        });
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [state.toast, fadeAnim, translateY, shakeAnim, dispatch]);

  if (!state.toast) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor: theme.colors.card },
        {
          opacity: fadeAnim,
          transform: [{ translateY }, { translateX: shakeAnim }],
        },
      ]}
    >
      <Text style={[styles.text, { color: theme.colors.text }]}>{state.toast.message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 100,
    left: spacing[4],
    right: spacing[4],
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[4],
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    zIndex: 1000,
    ...shadows.lg,
  },
  text: {
    fontSize: 14,
    fontWeight: '500',
  },
});
