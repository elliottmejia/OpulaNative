import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, spacing, borderRadius } from '../theme';
import { RootStackParamList } from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const navigation = useNavigation<NavigationProp>();

  const handleEnter = () => {
    navigation.replace('MainTabs');
  };

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop' }}
      style={styles.container}
      resizeMode="cover"
    >
      <LinearGradient
        colors={['rgba(11, 37, 69, 0.3)', 'rgba(11, 37, 69, 0.7)']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          {/* Tagline */}
          <Text style={styles.tagline}>Where Beauty, Meets Magic</Text>

          {/* Brand Name */}
          <Text style={styles.logo}>Opula</Text>

          {/* Spacer */}
          <View style={styles.spacer} />

          {/* Navigation Options */}
          <View style={styles.navOptions}>
            <Text style={styles.navOption}>Watch</Text>
            <Text style={styles.navOption}>Shop</Text>
            <Text style={styles.navOption}>Enjoy</Text>
          </View>

          {/* Enter Button */}
          <TouchableOpacity
            style={styles.enterButton}
            onPress={handleEnter}
            activeOpacity={0.8}
          >
            <Text style={styles.enterButtonText}>Enter The World Of Opula</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width,
    height,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing[8],
  },
  content: {
    alignItems: 'center',
    width: '100%',
  },
  tagline: {
    color: colors.white,
    fontSize: typography.fontSize.lg,
    fontStyle: 'italic',
    letterSpacing: typography.letterSpacing.wide,
    marginBottom: spacing[4],
    textAlign: 'center',
  },
  logo: {
    fontFamily: typography.fontFamily.serif,
    fontSize: 80,
    color: colors.white,
    letterSpacing: typography.letterSpacing.tight,
    marginBottom: spacing[20],
  },
  spacer: {
    height: 100,
  },
  navOptions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing[8],
    marginBottom: spacing[8],
  },
  navOption: {
    color: colors.white,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.normal,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  enterButton: {
    backgroundColor: colors.opulaGold,
    paddingVertical: spacing[4],
    paddingHorizontal: spacing[8],
    borderRadius: borderRadius.xl,
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
  },
  enterButtonText: {
    color: colors.white,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
});
