import React, { useEffect, useRef } from 'react';
import { Text, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useAppContext } from '../context';
import { themes, spacing, borderRadius, shadows, colors } from '../theme';

export default function Toast() {
  const { state, dispatch } = useAppContext();
  const theme = themes[state.theme];
  const isDark = state.theme === 'dark' || state.theme === 'blue';
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const dismissToast = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 20,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      dispatch({ type: 'HIDE_TOAST' });
    });
  };

  useEffect(() => {
    if (state.toast) {
      // Trigger haptic feedback
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

      // Show animation (pop up from bottom)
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
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        Animated.sequence([
          Animated.timing(shakeAnim, { toValue: -5, duration: 50, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: 5, duration: 50, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: -5, duration: 50, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: 5, duration: 50, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
        ]).start();
      }

      // Auto-hide after 2.5 seconds
      timerRef.current = setTimeout(() => {
        dismissToast();
      }, 2500);

      return () => {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
        }
      };
    }
  }, [state.toast, fadeAnim, translateY, shakeAnim, dispatch]);

  if (!state.toast) return null;

  return (
    <TouchableOpacity 
      activeOpacity={0.9} 
      onPress={dismissToast}
      style={styles.touchable}
    >
      <Animated.View
        style={[
          styles.container,
          { 
            backgroundColor: isDark 
              ? colors.white 
              : state.theme === 'light' 
                ? colors.gray800 
                : 'rgba(0, 0, 0, 0.9)',
          },
          {
            opacity: fadeAnim,
            transform: [{ translateY }, { translateX: shakeAnim }],
          },
        ]}
      >
        <Text style={[
          styles.text,
          { color: isDark ? colors.opulaBlue : colors.white }
        ]}>
          {state.toast.message}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  touchable: {
    position: 'absolute',
    bottom: 120,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 1000,
  },
  container: {
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[6],
    borderRadius: borderRadius.full,
    minWidth: 200,
    alignItems: 'center',
    ...shadows.lg,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
});
