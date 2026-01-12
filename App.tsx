import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { AppProvider, useAppContext } from './src/context';
import { AppNavigator } from './src/navigation';
import { Toast, SearchModal, SettingsMenu } from './src/components';

function AppContent() {
  const { state } = useAppContext();
  
  return (
    <>
      <StatusBar style={state.theme === 'light' ? 'dark' : 'light'} />
      <AppNavigator />
      <Toast />
      <SearchModal />
      <SettingsMenu />
    </>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppProvider>
          <AppContent />
        </AppProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
