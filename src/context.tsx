import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, Screen, CartItem, Product, User } from './types';
import { mockUser, mockProducts } from './data';
import { ThemeType } from './theme';

interface AppState {
  isAuthenticated: boolean;
  user: User | null;
  loginType: 'user' | 'brand' | 'system' | null;
  cart: CartItem[];
  favorites: Product[];
  inLounge: boolean;
  view: View;
  previousView: View | null;
  isSearchOpen: boolean;
  isSettingsMenuOpen: boolean;
  isLoginModalOpen: boolean;
  isConciergeModalOpen: boolean;
  loginModalConfig: {
    onSuccess: (() => void) | null;
    type: 'user' | 'brand' | 'system';
  };
  theme: ThemeType;
  isVideoMenuOpen: boolean;
  toast: { message: string; shakeKey: number } | null;
}

type Action =
  | { type: 'LOGIN'; payload?: { type: 'user' | 'brand' | 'system' } }
  | { type: 'LOGOUT' }
  | { type: 'SET_VIEW'; payload: View }
  | { type: 'ADD_TO_CART'; payload: { product: Product; quantity: number } }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'CLEAR_CART' }
  | { type: 'ADD_TO_FAVORITES'; payload: Product }
  | { type: 'REMOVE_FROM_FAVORITES'; payload: string }
  | { type: 'TOGGLE_IN_LOUNGE' }
  | { type: 'TOGGLE_SEARCH' }
  | { type: 'TOGGLE_SETTINGS_MENU' }
  | { type: 'OPEN_LOGIN_MODAL'; payload: { onSuccess: (() => void) | null; type: 'user' | 'brand' | 'system' } }
  | { type: 'CLOSE_LOGIN_MODAL' }
  | { type: 'UPDATE_USER_PROFILE'; payload: Partial<User> }
  | { type: 'ACCEPT_PRIVACY' }
  | { type: 'OPEN_CONCIERGE_MODAL' }
  | { type: 'CLOSE_CONCIERGE_MODAL' }
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'SET_THEME'; payload: ThemeType }
  | { type: 'SET_VIDEO_MENU_VISIBLE'; payload: boolean }
  | { type: 'SHOW_TOAST'; payload: string }
  | { type: 'HIDE_TOAST' }
  | { type: 'RESTORE_STATE'; payload: Partial<AppState> };

// AsyncStorage keys
const STORAGE_KEYS = {
  AUTH: 'opula_auth',
  FAVORITES: 'opula_favorites',
  THEME: 'opula_theme',
} as const;

const initialState: AppState = {
  isAuthenticated: false,
  user: null,
  loginType: null,
  cart: [],
  favorites: mockUser.favorites,
  inLounge: false,
  view: { screen: Screen.Splash },
  previousView: null,
  isSearchOpen: false,
  isSettingsMenuOpen: false,
  isLoginModalOpen: false,
  isConciergeModalOpen: false,
  loginModalConfig: { onSuccess: null, type: 'user' },
  theme: 'dark',
  isVideoMenuOpen: false,
  toast: null,
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
}>({
  state: initialState,
  dispatch: () => null,
});

const appReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'RESTORE_STATE':
      return { ...state, ...action.payload };
      
    case 'LOGIN': {
      const loginType = action.payload?.type || 'user';
      const newState = {
        ...state,
        isAuthenticated: true,
        loginType,
        user: loginType === 'user' ? { ...mockUser, hasAcceptedPrivacy: false } : null,
      };
      // Persist login state
      AsyncStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify({
        isAuthenticated: true,
        user: newState.user,
        loginType: newState.loginType,
      }));
      return newState;
    }
    
    case 'LOGOUT':
      AsyncStorage.removeItem(STORAGE_KEYS.AUTH);
      return { ...state, isAuthenticated: false, user: null, loginType: null, isSettingsMenuOpen: false };
      
    case 'SET_VIEW': {
      const transientScreens = [Screen.Checkout, Screen.UserProfile, Screen.LoginSignUp, Screen.SignUp];
      const isNavigatingToTransient = transientScreens.includes(action.payload.screen);
      const isCurrentlyOnTransient = transientScreens.includes(state.view.screen);

      return {
        ...state,
        previousView: (isNavigatingToTransient && !isCurrentlyOnTransient) ? state.view : state.previousView,
        view: action.payload,
        isSettingsMenuOpen: false,
        isVideoMenuOpen: false,
      };
    }
    
    case 'ADD_TO_CART': {
      const existingItem = state.cart.find(item => item.id === action.payload.product.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.product.id
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload.product, quantity: action.payload.quantity }],
      };
    }
    
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(item => item.id !== action.payload) };
      
    case 'CLEAR_CART':
      return { ...state, cart: [] };
      
    case 'ADD_TO_FAVORITES':
      if (state.favorites.find(fav => fav.id === action.payload.id)) {
        return state;
      }
      const updatedFavoritesAdd = [...state.favorites, action.payload];
      AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(updatedFavoritesAdd));
      return { ...state, favorites: updatedFavoritesAdd };
      
    case 'REMOVE_FROM_FAVORITES': {
      const updatedFavoritesRemove = state.favorites.filter(item => item.id !== action.payload);
      AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(updatedFavoritesRemove));
      return { ...state, favorites: updatedFavoritesRemove };
    }
    
    case 'TOGGLE_IN_LOUNGE':
      return { ...state, inLounge: !state.inLounge };
      
    case 'TOGGLE_SEARCH':
      return { ...state, isSearchOpen: !state.isSearchOpen, isSettingsMenuOpen: false };
      
    case 'TOGGLE_SETTINGS_MENU':
      return { ...state, isSettingsMenuOpen: !state.isSettingsMenuOpen };
      
    case 'OPEN_LOGIN_MODAL':
      return { ...state, isLoginModalOpen: true, loginModalConfig: action.payload, isSettingsMenuOpen: false };
      
    case 'CLOSE_LOGIN_MODAL':
      return { ...state, isLoginModalOpen: false, loginModalConfig: { onSuccess: null, type: 'user' } };
      
    case 'UPDATE_USER_PROFILE':
      if (!state.user) return state;
      const updatedUser = { ...state.user, ...action.payload };
      if (state.isAuthenticated) {
        AsyncStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify({
          isAuthenticated: state.isAuthenticated,
          user: updatedUser,
          loginType: state.loginType,
        }));
      }
      return { ...state, user: updatedUser };
      
    case 'ACCEPT_PRIVACY':
      if (!state.user) return state;
      const userWithPrivacy = { ...state.user, hasAcceptedPrivacy: true };
      if (state.isAuthenticated) {
        AsyncStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify({
          isAuthenticated: state.isAuthenticated,
          user: userWithPrivacy,
          loginType: state.loginType,
        }));
      }
      return { ...state, user: userWithPrivacy };
      
    case 'OPEN_CONCIERGE_MODAL':
      return { ...state, isConciergeModalOpen: true, isSearchOpen: false };
      
    case 'CLOSE_CONCIERGE_MODAL':
      return { ...state, isConciergeModalOpen: false };
      
    case 'TOGGLE_DARK_MODE':
      const themeCycle: ThemeType[] = ['light', 'dark', 'blue'];
      const currentIndex = themeCycle.indexOf(state.theme);
      const nextIndex = (currentIndex + 1) % themeCycle.length;
      const nextTheme = themeCycle[nextIndex];
      AsyncStorage.setItem(STORAGE_KEYS.THEME, nextTheme);
      return { ...state, theme: nextTheme };
      
    case 'SET_THEME':
      AsyncStorage.setItem(STORAGE_KEYS.THEME, action.payload);
      return { ...state, theme: action.payload };
      
    case 'SET_VIDEO_MENU_VISIBLE':
      return { ...state, isVideoMenuOpen: action.payload };
      
    case 'SHOW_TOAST': {
      if (state.toast) {
        return { ...state, toast: { message: action.payload, shakeKey: state.toast.shakeKey + 1 } };
      }
      return { ...state, toast: { message: action.payload, shakeKey: 0 } };
    }
    
    case 'HIDE_TOAST':
      return { ...state, toast: null };
      
    default:
      return state;
  }
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load persisted state on mount
  useEffect(() => {
    const loadPersistedState = async () => {
      try {
        const [authData, favoritesData, themeData] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.AUTH),
          AsyncStorage.getItem(STORAGE_KEYS.FAVORITES),
          AsyncStorage.getItem(STORAGE_KEYS.THEME),
        ]);

        const restoredState: Partial<AppState> = {};

        if (authData) {
          const auth = JSON.parse(authData);
          restoredState.isAuthenticated = auth.isAuthenticated;
          restoredState.user = auth.user;
          restoredState.loginType = auth.loginType;
        }

        if (favoritesData) {
          restoredState.favorites = JSON.parse(favoritesData);
        }

        if (themeData) {
          restoredState.theme = themeData as ThemeType;
        }

        if (Object.keys(restoredState).length > 0) {
          dispatch({ type: 'RESTORE_STATE', payload: restoredState });
        }
      } catch (error) {
        console.warn('Failed to load persisted state:', error);
      }
    };

    loadPersistedState();
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
