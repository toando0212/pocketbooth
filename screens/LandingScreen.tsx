import React, { useEffect, useState } from 'react';
import { View, Text, Animated, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS } from '../constants';
import { Button } from '../components/Button';
import { RootStackParamList } from '../types';

const { width } = Dimensions.get('window');

type LandingScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Landing'>;

export default function LandingScreen() {
  const navigation = useNavigation<LandingScreenNavigationProp>();
  
  // Animation values
  const [landingAnim] = useState(new Animated.Value(0));
  const [cardAnim] = useState(new Animated.Value(0));
  const [buttonAnim] = useState(new Animated.Value(0));
  const [blobAnim] = useState(new Animated.Value(1));
  const [blobFloat] = useState(new Animated.Value(0));
  const [badgeRotate] = useState(new Animated.Value(0));
  const [buttonPulse] = useState(new Animated.Value(1));
  const [exitAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    // Start blob pulsing
    Animated.loop(
      Animated.sequence([
        Animated.timing(blobAnim, { toValue: 1.1, duration: 2000, useNativeDriver: true }),
        Animated.timing(blobAnim, { toValue: 1, duration: 2000, useNativeDriver: true }),
      ])
    ).start();

    // Start blob floating
    Animated.loop(
      Animated.sequence([
        Animated.timing(blobFloat, { toValue: 1, duration: 3000, useNativeDriver: true }),
        Animated.timing(blobFloat, { toValue: 0, duration: 3000, useNativeDriver: true }),
      ])
    ).start();

    // Start badge wiggling
    Animated.loop(
      Animated.sequence([
        Animated.timing(badgeRotate, { toValue: 1, duration: 150, useNativeDriver: true }),
        Animated.timing(badgeRotate, { toValue: -1, duration: 150, useNativeDriver: true }),
        Animated.timing(badgeRotate, { toValue: 1, duration: 150, useNativeDriver: true }),
        Animated.timing(badgeRotate, { toValue: 0, duration: 150, useNativeDriver: true }),
        Animated.delay(2000)
      ])
    ).start();

    // Start button pulsing
    Animated.loop(
      Animated.sequence([
        Animated.timing(buttonPulse, { toValue: 1.05, duration: 1000, useNativeDriver: true }),
        Animated.timing(buttonPulse, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ])
    ).start();

    // Stagger animations for landing elements
    Animated.stagger(200, [
      Animated.spring(landingAnim, {
        toValue: 1,
        friction: 4,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.spring(cardAnim, {
        toValue: 1,
        friction: 4,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.spring(buttonAnim, {
        toValue: 1,
        friction: 4,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const startApp = () => {
    Animated.timing(exitAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      navigation.navigate('LayoutSelect');
      // Reset after navigation so it's ready if we come back
      setTimeout(() => exitAnim.setValue(0), 500);
    });
  };

  return (
    <View style={{
      flex: 1,
      backgroundColor: COLORS.pink,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    }}>
      {/* Background Pattern */}
      <View style={{
        ...(null as any), // StyleSheet.absoluteFillObject equivalent
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        opacity: 0.2,
        backgroundColor: 'transparent',
      }} />

      {/* Decorative Blobs */}
      <Animated.View style={{
        position: 'absolute',
        top: -50,
        right: -50,
        width: 160,
        height: 160,
        borderRadius: 80,
        backgroundColor: COLORS.cream,
        borderWidth: 2,
        borderColor: 'black',
        opacity: 0.8,
        transform: [
          { scale: blobAnim },
          { translateY: blobFloat.interpolate({ inputRange: [0, 1], outputRange: [0, -20] }) }
        ]
      }} />
      <Animated.View style={{
        position: 'absolute',
        bottom: 40,
        left: -20,
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: COLORS.blue,
        borderWidth: 2,
        borderColor: 'black',
        opacity: 0.8,
        transform: [
          { scale: blobAnim },
          { translateY: blobFloat.interpolate({ inputRange: [0, 1], outputRange: [0, 20] }) }
        ]
      }} />

      <View style={{
        alignItems: 'center',
        zIndex: 10,
      }}>
        <Animated.View style={{
          alignItems: 'center',
          transform: [
            { translateY: exitAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -Dimensions.get('window').height] }) },
            { scale: exitAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 0.8] }) }
          ],
          opacity: exitAnim.interpolate({ inputRange: [0, 0.5], outputRange: [1, 0] })
        }}>
        <Animated.View style={{
          transform: [{ translateY: landingAnim.interpolate({ inputRange: [0,1], outputRange: [50, 0] }) }],
          opacity: landingAnim
        }}>
          <View style={{
            marginBottom: 30,
            alignItems: 'center',
            position: 'relative',
          }}>
            <Animated.View style={{
              position: 'absolute',
              top: -24,
              right: -24,
              backgroundColor: COLORS.cream,
              borderWidth: 2,
              borderColor: 'black',
              paddingHorizontal: 8,
              paddingVertical: 4,
              transform: [
                { rotate: badgeRotate.interpolate({ inputRange: [-1, 1], outputRange: ['-10deg', '10deg'] }) }
              ],
              zIndex: 20,
              borderBottomWidth: 4,
              borderRightWidth: 4,
            }}>
              <Text style={{
                fontFamily: 'SpaceGrotesk_700Bold',
                fontSize: 12,
                color: 'black',
              }}>FREE!</Text>
            </Animated.View>
            <Text style={{
              fontFamily: 'SpaceGrotesk_700Bold',
              fontSize: 72,
              lineHeight: 70,
              color: '#000',
              textAlign: 'center',
              letterSpacing: -2,
            }}>Pocket</Text>
            <Text style={{
              fontFamily: 'SpaceGrotesk_700Bold',
              fontSize: 72,
              lineHeight: 70,
              color: '#000',
              textAlign: 'center',
              letterSpacing: -2,
            }}>Booth</Text>
          </View>
        </Animated.View>

        <Animated.View style={{
          transform: [{ scale: cardAnim.interpolate({ inputRange: [0,1], outputRange: [0.8, 1] }) }]
        }}>
          <View style={{
            backgroundColor: 'white',
            borderWidth: 2,
            borderColor: 'black',
            padding: 20,
            borderRadius: 16,
            marginBottom: 48,
            borderBottomWidth: 6,
            borderRightWidth: 6,
            width: 280,
          }}>
            <Text style={{
              fontFamily: 'Inter_600SemiBold',
              fontSize: 18,
              marginBottom: 8,
              color: '#000',
              lineHeight: 24,
            }}>📸 Snap cool photos.</Text>
            <Text style={{
              fontFamily: 'Inter_600SemiBold',
              fontSize: 18,
              marginBottom: 8,
              color: '#000',
              lineHeight: 24,
            }}>✨ Add magic captions.</Text>
            <Text style={{
              fontFamily: 'Inter_600SemiBold',
              fontSize: 18,
              marginBottom: 8,
              color: '#000',
              lineHeight: 24,
            }}>🖨️ Print memories.</Text>
          </View>
        </Animated.View>

        <Animated.View style={{
          transform: [
            { scale: buttonAnim },
            { scale: buttonPulse }
          ]
        }}>
          <Button onPress={startApp} style={{ width: 200, backgroundColor: 'black' }}>START BOOTH</Button>
        </Animated.View>

        <Text style={{
          marginTop: 32,
          opacity: 0.6,
          fontFamily: 'SpaceGrotesk_500Medium',
          fontSize: 12,
        }}>v1.0 • Made for Gen Z</Text>
        </Animated.View>
      </View>
    </View>
  );
}
