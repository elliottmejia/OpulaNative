import React, { ReactNode } from 'react';
import { View, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { useAppContext } from '../../context';
import { themes, borderRadius, shadows, spacing, colors } from '../../theme';

interface BaseCardProps {
  children: ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  variant?: 'default' | 'interactive' | 'elevated';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

export default function BaseCard({
  children,
  onPress,
  style,
  variant = 'default',
  padding = 'md',
  rounded = 'lg',
}: BaseCardProps) {
  const { state } = useAppContext();
  const theme = themes[state.theme];

  const paddingValue = {
    none: 0,
    sm: spacing[2],
    md: spacing[4],
    lg: spacing[6],
  }[padding];

  const roundedValue = {
    none: 0,
    sm: borderRadius.sm,
    md: borderRadius.md,
    lg: borderRadius.lg,
    xl: borderRadius.xl,
  }[rounded];

  const shadowStyle = variant === 'elevated' ? shadows.lg : variant === 'interactive' ? shadows.md : shadows.sm;

  const cardStyle: ViewStyle = {
    backgroundColor: variant === 'elevated' && state.theme === 'light'
      ? colors.gray200
      : theme.colors.card,
    borderRadius: roundedValue,
    padding: paddingValue,
    ...shadowStyle,
    ...style,
  };

  if (onPress) {
    return (
      <TouchableOpacity
        style={cardStyle}
        onPress={onPress}
        activeOpacity={0.8}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={cardStyle}>{children}</View>;
}

const styles = StyleSheet.create({});
