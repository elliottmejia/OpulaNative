import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppContext } from '../context';
import { themes, colors, typography, spacing, borderRadius, shadows } from '../theme';
import { RootStackParamList } from '../types';

const HEADER_HEIGHT = 70;

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function SettingsMenu() {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const theme = themes[state.theme];
  const insets = useSafeAreaInsets();

  const handleClose = () => {
    dispatch({ type: 'TOGGLE_SETTINGS_MENU' });
  };

  const handleLogin = () => {
    handleClose();
    navigation.navigate('LoginSignUp');
  };

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    handleClose();
  };

  const handleProfile = () => {
    handleClose();
    navigation.navigate('UserProfile');
  };

  const handleDashboard = () => {
    handleClose();
    navigation.navigate('UserDashboard', {});
  };

  const handleOrders = () => {
    handleClose();
    navigation.navigate('Orders');
  };

  const handleThemeToggle = () => {
    dispatch({ type: 'TOGGLE_DARK_MODE' });
  };

  const themeLabel = state.theme === 'light' ? 'Light' : state.theme === 'dark' ? 'Dark' : 'Blue';

  if (!state.isSettingsMenuOpen) return null;

  return (
    <Modal
      visible={state.isSettingsMenuOpen}
      animationType="fade"
      transparent
      onRequestClose={handleClose}
    >
      <Pressable style={[styles.overlay, { paddingTop: insets.top + HEADER_HEIGHT }]} onPress={handleClose}>
        <View style={[styles.menu, { 
          backgroundColor: state.theme === 'light' ? colors.gray100 : theme.colors.card 
        }]}>
          {/* Theme Toggle */}
          <TouchableOpacity style={styles.menuItem} onPress={handleThemeToggle}>
            <View style={styles.menuItemContent}>
              <Ionicons 
                name={state.theme === 'light' ? 'sunny' : 'moon'} 
                size={20} 
                color={theme.colors.text} 
              />
              <Text style={[styles.menuItemText, { color: theme.colors.text }]}>
                Theme: {themeLabel}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} />
          </TouchableOpacity>

          {state.isAuthenticated ? (
            <>
              {/* Profile */}
              <TouchableOpacity style={styles.menuItem} onPress={handleProfile}>
                <View style={styles.menuItemContent}>
                  <Ionicons name="person-outline" size={20} color={theme.colors.text} />
                  <Text style={[styles.menuItemText, { color: theme.colors.text }]}>
                    Profile
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} />
              </TouchableOpacity>

              {/* Dashboard */}
              <TouchableOpacity style={styles.menuItem} onPress={handleDashboard}>
                <View style={styles.menuItemContent}>
                  <Ionicons name="grid-outline" size={20} color={theme.colors.text} />
                  <Text style={[styles.menuItemText, { color: theme.colors.text }]}>
                    Dashboard
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} />
              </TouchableOpacity>

              {/* Orders */}
              <TouchableOpacity style={styles.menuItem} onPress={handleOrders}>
                <View style={styles.menuItemContent}>
                  <Ionicons name="receipt-outline" size={20} color={theme.colors.text} />
                  <Text style={[styles.menuItemText, { color: theme.colors.text }]}>
                    Orders
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} />
              </TouchableOpacity>

              {/* Logout */}
              <TouchableOpacity style={[styles.menuItem, styles.lastMenuItem]} onPress={handleLogout}>
                <View style={styles.menuItemContent}>
                  <Ionicons name="log-out-outline" size={20} color={colors.red600} />
                  <Text style={[styles.menuItemText, { color: colors.red600 }]}>
                    Sign Out
                  </Text>
                </View>
              </TouchableOpacity>
            </>
          ) : (
            <>
              {/* Login */}
              <TouchableOpacity style={[styles.menuItem, styles.lastMenuItem]} onPress={handleLogin}>
                <View style={styles.menuItemContent}>
                  <Ionicons name="log-in-outline" size={20} color={theme.colors.text} />
                  <Text style={[styles.menuItemText, { color: theme.colors.text }]}>
                    Sign In
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} />
              </TouchableOpacity>
            </>
          )}
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingRight: spacing[4],
  },
  menu: {
    borderRadius: borderRadius.lg,
    minWidth: 200,
    maxWidth: 280,
    paddingVertical: spacing[1],
    ...shadows.xl,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[4],
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  lastMenuItem: {
    borderBottomWidth: 0,
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
  },
  menuItemText: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
  },
});
