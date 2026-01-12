import './global.css';
import React, { useCallback } from 'react';
import { View, StatusBar as RNStatusBar, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useFonts, Tinos_400Regular, Tinos_400Regular_Italic, Tinos_700Bold } from '@expo-google-fonts/tinos';
import * as SplashScreen from 'expo-splash-screen';
import { AppProvider, useAppContext } from './src/context';
import { AppNavigator } from './src/navigation';
import { Toast } from './src/components';
import { themes } from './src/theme';

SplashScreen.preventAutoHideAsync();

function AppContent() {
  const { state } = useAppContext();
  const insets = useSafeAreaInsets();
  const theme = themes[state.theme];
  
  return (
    <>
      {/* Status bar background matching header */}
      <View 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: insets.top,
          backgroundColor: theme.colors.headerBg,
          // Add subtle border in light mode for better contrast
          borderBottomWidth: state.theme === 'light' ? 1 : 0,
          borderBottomColor: state.theme === 'light' ? theme.colors.border : 'transparent',
          zIndex: 1000,
        }}
      />
      {/* React Native StatusBar for Android backgroundColor */}
      {Platform.OS === 'android' && (
        <RNStatusBar
          backgroundColor={theme.colors.headerBg}
          barStyle={state.theme === 'light' ? 'dark-content' : 'light-content'}
        />
      )}
      {/* Expo StatusBar for iOS icon styling */}
      <StatusBar style={state.theme === 'light' ? 'dark' : 'light'} />
      <AppNavigator />
      <Toast />
    </>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    Tinos_400Regular,
    Tinos_400Regular_Italic,
    Tinos_700Bold,
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
          <AppProvider>
            <AppContent />
          </AppProvider>
        </View>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
