import React, { useState } from 'react';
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
import { useAppContext } from '../context';
import { themes, colors, typography, spacing, shadows } from '../theme';
import { RootStackParamList } from '../types';
import { Image } from 'expo-image';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showSettings?: boolean;
}

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function Header({ title, showBack, showSettings = true }: HeaderProps) {
  const { state, dispatch } = useAppContext();
  const navigation = useNavigation<NavigationProp>();
  const theme = themes[state.theme];
  const [showCartMenu, setShowCartMenu] = useState(false);

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('MainTabs');
    }
  };

  const handleSearch = () => {
    dispatch({ type: 'TOGGLE_SEARCH' });
  };

  const handleSettings = () => {
    dispatch({ type: 'TOGGLE_SETTINGS_MENU' });
  };

  const handleCartMenuOption = (screen: keyof RootStackParamList) => {
    setShowCartMenu(false);
    navigation.navigate(screen as any);
  };

  const handleBookmarks = () => {
    navigation.navigate('UserDashboard', {});
  };

  const renderAvatar = () => {
    if (state.isAuthenticated) {
      if (state.loginType === 'brand') {
        return (
          <TouchableOpacity onPress={handleSettings} style={styles.avatarButton}>
            <Image
              source={{ uri: 'https://logo.clearbit.com/montblanc.com' }}
              style={[styles.avatar, { borderColor: colors.opulaGold }]}
              contentFit="contain"
            />
          </TouchableOpacity>
        );
      } else if (state.user) {
        return (
          <TouchableOpacity onPress={handleSettings} style={styles.avatarButton}>
            <Image
              source={{ uri: state.user.avatar }}
              style={[styles.avatar, { borderColor: colors.opulaGold }]}
              contentFit="cover"
            />
          </TouchableOpacity>
        );
      }
    }
    return (
      <TouchableOpacity onPress={handleSettings} style={styles.iconButton}>
        <Ionicons name="settings-outline" size={24} color={theme.colors.text} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.headerBg, borderBottomColor: theme.colors.border }]}>
      <View style={styles.leftSection}>
        {showBack && (
          <TouchableOpacity onPress={handleBack} style={styles.iconButton}>
            <Ionicons name="chevron-back" size={24} color={theme.colors.text} />
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={handleSearch} style={styles.iconButton}>
          <Ionicons name="search-outline" size={24} color={theme.colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.centerSection}>
        <Text style={[styles.logo, { color: theme.colors.text }]}>Opula</Text>
      </View>

      <View style={styles.rightSection}>
        <TouchableOpacity onPress={() => setShowCartMenu(true)} style={styles.iconButton}>
          <Ionicons name="cart-outline" size={24} color={theme.colors.text} />
          {state.cart.length > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{state.cart.length}</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={handleBookmarks} style={styles.iconButton}>
          <Ionicons name="bookmark-outline" size={24} color={theme.colors.text} />
        </TouchableOpacity>

        {showSettings && renderAvatar()}
      </View>

      {/* Cart Menu Modal */}
      <Modal
        visible={showCartMenu}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCartMenu(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setShowCartMenu(false)}>
          <View style={[styles.menuContainer, { backgroundColor: theme.colors.card }]}>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => handleCartMenuOption('Checkout')}
            >
              <Text style={[styles.menuText, { color: theme.colors.text }]}>Shopping Cart</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => handleCartMenuOption('ActiveOrders')}
            >
              <Text style={[styles.menuText, { color: theme.colors.text }]}>Active Orders</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => handleCartMenuOption('AllOrders')}
            >
              <Text style={[styles.menuText, { color: theme.colors.text }]}>All Orders</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
    borderBottomWidth: 1,
    height: 70,
  },
  leftSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 8,
  },
  centerSection: {
    flex: 1,
    alignItems: 'center',
  },
  rightSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
  },
  logo: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.normal,
    letterSpacing: typography.letterSpacing.wide,
  },
  iconButton: {
    padding: 4,
    position: 'relative',
  },
  avatarButton: {
    padding: 2,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: colors.opulaGold,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 80,
    paddingRight: spacing[4],
  },
  menuContainer: {
    borderRadius: 12,
    padding: spacing[2],
    minWidth: 160,
    ...shadows.lg,
  },
  menuItem: {
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[4],
  },
  menuText: {
    fontSize: typography.fontSize.sm,
  },
});
