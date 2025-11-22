import React, { useEffect, useState } from 'react';
import { View, Text, Image, Animated } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as Sharing from 'expo-sharing';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../components/Button';
import { RootStackParamList } from '../types';

type ResultScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Result'>;
type ResultScreenRouteProp = RouteProp<RootStackParamList, 'Result'>;

export default function ResultScreen() {
  const navigation = useNavigation<ResultScreenNavigationProp>();
  const route = useRoute<ResultScreenRouteProp>();
  const { finalImageUri } = route.params;
  
  const [resultAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.spring(resultAnim, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  }, []);

  const shareImage = async () => {
    if (finalImageUri && await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(finalImageUri);
    }
  };

  const resetApp = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Landing' }],
    });
  };

  return (
    <View style={{
      flex: 1,
      backgroundColor: 'white',
      position: 'relative',
    }}>
      {/* Confetti Background */}
      <View style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        opacity: 0.1,
        zIndex: 0,
      }}>
        {Array.from({ length: 20 }).map((_, i) => (
          <View key={i} style={{
            position: 'absolute',
            width: 6,
            height: 6,
            borderRadius: 3,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            backgroundColor: i % 2 === 0 ? '#FFD700' : '#FF69B4'
          }} />
        ))}
      </View>

      <SafeAreaView style={{ flex: 1, width: '100%', alignItems: 'center' }}>
        <View style={{ paddingVertical: 20, alignItems: 'center' }}>
          <Text style={{
            fontFamily: 'SpaceGrotesk_700Bold',
            fontSize: 48,
            color: 'black',
            marginBottom: 4,
          }}>Yay! 🎉</Text>
          <Text style={{
            fontFamily: 'Inter_600SemiBold',
            color: '#6B7280',
            fontSize: 16,
          }}>Your photo is ready.</Text>
        </View>

        <View style={{
          flex: 1,
          width: '100%',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 30,
          zIndex: 10,
        }}>
          <Animated.View style={{
            position: 'relative',
            width: '100%',
            aspectRatio: 3 / 4,
            transform: [{ scale: resultAnim }],
            opacity: resultAnim
          }}>
            <View style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'black',
              borderRadius: 12,
              transform: [{ translateX: 12 }, { translateY: 12 }],
            }} />
            {finalImageUri && (
              <Image
                source={{ uri: finalImageUri }}
                style={{
                  width: '100%',
                  height: '100%',
                  borderWidth: 2,
                  borderColor: 'black',
                  borderRadius: 12,
                  backgroundColor: 'white',
                } as any}
                resizeMode="contain"
              />
            )}
          </Animated.View>
        </View>

        <View style={{
          width: '100%',
          padding: 24,
          backgroundColor: 'rgba(255,255,255,0.9)',
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
        }}>
          <Button onPress={shareImage} fullWidth style={{ backgroundColor: 'black' }}>Download Image ⬇️</Button>
          <View style={{ height: 12 }} />
          <Button onPress={resetApp} variant="secondary" fullWidth textStyle={{ color: 'black' }}>New Booth 🔄</Button>
        </View>
      </SafeAreaView>
    </View>
  );
}
