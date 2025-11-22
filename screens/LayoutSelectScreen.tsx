import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Dimensions, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, LAYOUT_DETAILS, TIMER_OPTIONS } from '../constants';
import { Button } from '../components/Button';
import { RootStackParamList, BoothConfig, LayoutType } from '../types';

const { width } = Dimensions.get('window');

type LayoutSelectScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'LayoutSelect'>;

const AnimatedOption = ({ 
  isSelected, 
  onPress, 
  children, 
  style 
}: { 
  isSelected: boolean; 
  onPress: () => void; 
  children: React.ReactNode;
  style?: any;
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isSelected) {
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 0.95, duration: 100, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1, friction: 4, tension: 40, useNativeDriver: true }),
      ]).start();
    }
  }, [isSelected]);

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.95, duration: 50, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 50, useNativeDriver: true }),
    ]).start();
    onPress();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.9}
      style={[style, { transform: [...(style?.transform || []), { scale: scaleAnim }] }]}
    >
      <Animated.View style={{ flex: 1 }}>
        {children}
      </Animated.View>
    </TouchableOpacity>
  );
};

export default function LayoutSelectScreen() {
  const navigation = useNavigation<LayoutSelectScreenNavigationProp>();
  const [config, setConfig] = useState<BoothConfig>({
    layout: LayoutType.STRIP,
    timerDuration: 3,
    isMirrored: true,
    flashEnabled: true,
  });

  // Animation values
  const headerAnim = useRef(new Animated.Value(0)).current;
  const layoutAnim = useRef(new Animated.Value(0)).current;
  const timerAnim = useRef(new Animated.Value(0)).current;
  const buttonAnim = useRef(new Animated.Value(0)).current;
  
  // New animations
  const blobAnim = useRef(new Animated.Value(1)).current;
  const blobFloat = useRef(new Animated.Value(0)).current;
  const buttonPulse = useRef(new Animated.Value(1)).current;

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

    // Start button pulsing
    Animated.loop(
      Animated.sequence([
        Animated.timing(buttonPulse, { toValue: 1.05, duration: 1000, useNativeDriver: true }),
        Animated.timing(buttonPulse, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ])
    ).start();

    Animated.stagger(100, [
      Animated.spring(headerAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.spring(layoutAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.spring(timerAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.spring(buttonAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleStart = () => {
    navigation.navigate('Capture', { config });
  };

  return (
    <SafeAreaView style={{
      flex: 1,
      backgroundColor: 'white',
      overflow: 'hidden', // Ensure blobs don't overflow
    }}>
      {/* Decorative Blobs */}
      <Animated.View style={{
        position: 'absolute',
        top: -40,
        right: -40,
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: COLORS.cream,
        borderWidth: 2,
        borderColor: 'black',
        opacity: 0.6,
        transform: [
          { scale: blobAnim },
          { translateY: blobFloat.interpolate({ inputRange: [0, 1], outputRange: [0, -15] }) }
        ]
      }} />
      <Animated.View style={{
        position: 'absolute',
        bottom: 100,
        left: -30,
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: COLORS.pink,
        borderWidth: 2,
        borderColor: 'black',
        opacity: 0.6,
        transform: [
          { scale: blobAnim },
          { translateY: blobFloat.interpolate({ inputRange: [0, 1], outputRange: [0, 15] }) }
        ]
      }} />

      <Animated.View style={{
        padding: 24,
        paddingBottom: 10,
        opacity: headerAnim,
        transform: [{ translateY: headerAnim.interpolate({ inputRange: [0, 1], outputRange: [50, 0] }) }]
      }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={{
            fontFamily: 'Inter_600SemiBold',
            fontSize: 14,
            color: '#666',
            marginBottom: 16,
            textDecorationLine: 'underline',
          }}>← Back</Text>
        </TouchableOpacity>
        <Text style={{
          fontFamily: 'SpaceGrotesk_700Bold',
          fontSize: 40,
          color: 'black',
          lineHeight: 40,
        }}>Setup</Text>
        <Text style={{
          fontFamily: 'Inter_600SemiBold',
          fontSize: 16,
          color: '#6B7280',
          marginTop: 4,
        }}>Customize your session</Text>
      </Animated.View>

      <ScrollView style={{
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 20,
      }} contentContainerStyle={{ paddingBottom: 100 }}>
        <Animated.View style={{ 
          marginBottom: 32,
          opacity: layoutAnim,
          transform: [{ translateY: layoutAnim.interpolate({ inputRange: [0, 1], outputRange: [50, 0] }) }]
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 16,
            gap: 10,
          }}>
            <View style={{
              width: 24,
              height: 24,
              borderRadius: 12,
              backgroundColor: 'black',
              alignItems: 'center',
              justifyContent: 'center',
            }}><Text style={{
              color: 'white',
              fontFamily: 'SpaceGrotesk_700Bold',
              fontSize: 12,
            }}>1</Text></View>
            <Text style={{
              fontFamily: 'SpaceGrotesk_700Bold',
              fontSize: 20,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
            }}>Choose Layout</Text>
          </View>

          <View style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 16,
          }}>
            {(Object.keys(LAYOUT_DETAILS) as LayoutType[]).map(type => (
              <AnimatedOption
                key={type}
                isSelected={config.layout === type}
                onPress={() => setConfig({ ...config, layout: type })}
                style={{
                  width: (width - 48 - 16) / 2, // 2 columns with gap
                  borderWidth: 2,
                  borderColor: config.layout === type ? 'black' : '#E5E7EB',
                  borderRadius: 16,
                  padding: 16,
                  alignItems: 'center',
                  backgroundColor: config.layout === type ? COLORS.cream : 'white',
                  // Active shadow effect
                  borderBottomWidth: config.layout === type ? 4 : 2,
                  borderRightWidth: config.layout === type ? 4 : 2,
                  transform: config.layout === type ? [{ translateX: -2 }, { translateY: -2 }] : [],
                }}
              >
                {config.layout === type && (
                  <View style={{
                    position: 'absolute',
                    top: -10,
                    right: -8,
                    backgroundColor: 'black',
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                    borderRadius: 100,
                    zIndex: 10,
                  }}>
                    <Text style={{
                      color: 'white',
                      fontSize: 10,
                      fontFamily: 'SpaceGrotesk_700Bold',
                    }}>SELECTED</Text>
                  </View>
                )}
                <View style={{
                  width: '100%',
                  aspectRatio: 1,
                  backgroundColor: 'white',
                  borderWidth: 1,
                  borderColor: '#E5E7EB',
                  borderRadius: 8,
                  marginBottom: 12,
                  padding: 8,
                  gap: 4,
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  alignContent: 'center',
                  justifyContent: 'center'
                }}>
                  {Array.from({ length: LAYOUT_DETAILS[type].count }).map((_, i) => (
                    <View key={i} style={{
                      backgroundColor: '#E5E7EB',
                      borderWidth: 1,
                      borderColor: '#D1D5DB',
                      borderRadius: 2,
                      width: LAYOUT_DETAILS[type].cols === 2 ? '48%' : '100%',
                      height: LAYOUT_DETAILS[type].cols === 2 ? '48%' : '23%',
                      marginBottom: LAYOUT_DETAILS[type].cols === 1 ? 2 : 0,
                    }} />
                  ))}
                </View>
                <Text style={{
                  fontFamily: 'SpaceGrotesk_700Bold',
                  fontSize: 14,
                  color: 'black',
                }}>{LAYOUT_DETAILS[type].label}</Text>
              </AnimatedOption>
            ))}
          </View>
        </Animated.View>

        <Animated.View style={{ 
          marginBottom: 32,
          opacity: timerAnim,
          transform: [{ translateY: timerAnim.interpolate({ inputRange: [0, 1], outputRange: [50, 0] }) }]
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 16,
            gap: 10,
          }}>
            <View style={{
              width: 24,
              height: 24,
              borderRadius: 12,
              backgroundColor: 'black',
              alignItems: 'center',
              justifyContent: 'center',
            }}><Text style={{
              color: 'white',
              fontFamily: 'SpaceGrotesk_700Bold',
              fontSize: 12,
            }}>2</Text></View>
            <Text style={{
              fontFamily: 'SpaceGrotesk_700Bold',
              fontSize: 20,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
            }}>Timer Delay</Text>
          </View>
          <View style={{
            flexDirection: 'row',
            gap: 12,
          }}>
            {TIMER_OPTIONS.map(t => (
              <AnimatedOption
                key={t}
                isSelected={config.timerDuration === t}
                onPress={() => setConfig({ ...config, timerDuration: t })}
                style={{
                  flex: 1,
                  paddingVertical: 16,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 2,
                  borderColor: config.timerDuration === t ? 'black' : '#E5E7EB',
                  borderRadius: 12,
                  backgroundColor: config.timerDuration === t ? 'black' : 'white',
                  borderBottomWidth: config.timerDuration === t ? 4 : 2,
                  borderRightWidth: config.timerDuration === t ? 4 : 2,
                  transform: config.timerDuration === t ? [{ translateY: -4 }] : [],
                }}
              >
                <Text style={{
                  fontFamily: 'SpaceGrotesk_700Bold',
                  fontSize: 18,
                  color: config.timerDuration === t ? 'white' : '#9CA3AF',
                  textAlign: 'center',
                  width: '100%',
                }}>{t}s</Text>
              </AnimatedOption>
            ))}
          </View>
        </Animated.View>
      </ScrollView>

      <Animated.View style={{
        padding: 24,
        borderTopWidth: 2,
        borderTopColor: '#F3F4F6',
        backgroundColor: 'white',
        opacity: buttonAnim,
        transform: [
          { translateY: buttonAnim.interpolate({ inputRange: [0, 1], outputRange: [50, 0] }) },
          { scale: buttonPulse }
        ]
      }}>
        <Button fullWidth onPress={handleStart} style={{ backgroundColor: COLORS.blue, borderColor: 'black' }}>
          <Text style={{ color: 'black' }}>Let's Go! 📸</Text>
        </Button>
      </Animated.View>
    </SafeAreaView>
  );
}
