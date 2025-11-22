import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, LAYOUT_DETAILS, TIMER_OPTIONS } from '../constants';
import { Button } from '../components/Button';
import { RootStackParamList, BoothConfig, LayoutType } from '../types';

const { width } = Dimensions.get('window');

type LayoutSelectScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'LayoutSelect'>;

export default function LayoutSelectScreen() {
  const navigation = useNavigation<LayoutSelectScreenNavigationProp>();
  const [config, setConfig] = useState<BoothConfig>({
    layout: LayoutType.STRIP,
    timerDuration: 3,
    isMirrored: true,
    flashEnabled: true,
  });

  const handleStart = () => {
    navigation.navigate('Capture', { config });
  };

  return (
    <SafeAreaView style={{
      flex: 1,
      backgroundColor: 'white',
    }}>
      <View style={{
        padding: 24,
        paddingBottom: 10,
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
      </View>

      <ScrollView style={{
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 20,
      }} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={{ marginBottom: 32 }}>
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
              <TouchableOpacity
                key={type}
                onPress={() => setConfig({ ...config, layout: type })}
                activeOpacity={0.9}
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
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={{ marginBottom: 32 }}>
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
              <TouchableOpacity
                key={t}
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
                }}>{t}s</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={{
        padding: 24,
        borderTopWidth: 2,
        borderTopColor: '#F3F4F6',
        backgroundColor: 'white',
      }}>
        <Button fullWidth onPress={handleStart} style={{ backgroundColor: COLORS.blue, borderColor: 'black' }}>
          <Text style={{ color: 'black' }}>Let's Go! 📸</Text>
        </Button>
      </View>
    </SafeAreaView>
  );
}
