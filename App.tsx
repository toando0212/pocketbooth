import React from 'react';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts, SpaceGrotesk_500Medium, SpaceGrotesk_700Bold, SpaceGrotesk_300Light } from '@expo-google-fonts/space-grotesk';
import { Inter_400Regular, Inter_600SemiBold, Inter_900Black } from '@expo-google-fonts/inter';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { RootStackParamList } from './types';
import { COLORS } from './constants';

// Screens
import LandingScreen from './screens/LandingScreen';
import LayoutSelectScreen from './screens/LayoutSelectScreen';
import CaptureScreen from './screens/CaptureScreen';
import EditorScreen from './screens/EditorScreen';
import ResultScreen from './screens/ResultScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [fontsLoaded] = useFonts({
    SpaceGrotesk_500Medium,
    SpaceGrotesk_700Bold,
    SpaceGrotesk_300Light,
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_900Black,
  });

  if (!fontsLoaded) {
    return <View style={{ flex: 1, backgroundColor: COLORS.pink }} />;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Landing"
          screenOptions={{
            headerShown: false,
            animation: 'fade',
            contentStyle: { backgroundColor: 'white' }
          }}
        >
          <Stack.Screen name="Landing" component={LandingScreen} />
          <Stack.Screen 
            name="LayoutSelect" 
            component={LayoutSelectScreen} 
            options={{ animation: 'slide_from_bottom' }}
          />
          <Stack.Screen name="Capture" component={CaptureScreen} />
          <Stack.Screen name="Editor" component={EditorScreen} />
          <Stack.Screen name="Result" component={ResultScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
