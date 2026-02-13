import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import AppNavigator from './src/navigation/AppNavigator';
import AuroraBackground from './src/components/AuroraBackground';
import { View, StyleSheet } from 'react-native';
import { initializeDemoData } from './src/utils/storage';

export default function App() {
  const [isReady, setIsReady] = useState(false);
  
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    async function prepare() {
      await initializeDemoData();
      setIsReady(true);
    }
    prepare();
  }, []);

  if (!fontsLoaded || !isReady) {
    return null;
  }

  return (
    <View style={styles.container}>
      <AuroraBackground />
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
});