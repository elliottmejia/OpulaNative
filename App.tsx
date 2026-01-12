import React, { useCallback } from 'react';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useFonts, Tinos_400Regular, Tinos_400Regular_Italic, Tinos_700Bold } from '@expo-google-fonts/tinos';
import * as SplashScreen from 'expo-splash-screen';
import { AppProvider, useAppContext } from './src/context';
import { AppNavigator } from './src/navigation';
import { Toast } from './src/components';

SplashScreen.preventAutoHideAsync();

function AppContent() {
  const { state } = useAppContext();
  
  return (
    <>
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
