import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Dimensions, Image } from 'react-native';
import { CameraView, useCameraPermissions, CameraType } from 'expo-camera';
import { Audio } from 'expo-av';
import { BoothConfig, PhotoData } from '../types';
import { LAYOUT_DETAILS, COLORS } from '../constants';
import { SafeAreaView } from 'react-native-safe-area-context';

const SCREEN_WIDTH = Dimensions.get('window').width;

interface CameraCaptureProps {
  config: BoothConfig;
  onComplete: (photos: PhotoData[]) => void;
  onCancel: () => void;
}

export const CameraCapture: React.FC<CameraCaptureProps> = ({ config, onComplete, onCancel }) => {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  
  const [photos, setPhotos] = useState<PhotoData[]>([]);
  const [count, setCount] = useState<number | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [flashVisible, setFlashVisible] = useState(false);

  const targetCount = LAYOUT_DETAILS[config.layout].count;

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  const playSound = async () => {
    // In a real app, load a shutter sound here using expo-av
    // const { sound } = await Audio.Sound.createAsync(require('./shutter.mp3'));
    // await sound.playAsync();
  };

  const takePhoto = async () => {
    if (!cameraRef.current) return;

    try {
      if (config.flashEnabled) {
        setFlashVisible(true);
        setTimeout(() => setFlashVisible(false), 100);
      }
      
      await playSound();

      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        skipProcessing: true, // Faster
      });

      if (photo) {
        setPhotos(prev => [...prev, { 
          id: Date.now().toString(), 
          uri: photo.uri, 
          timestamp: Date.now() 
        }]);
      }
    } catch (e) {
      console.error("Capture failed", e);
    }
  };

  // Sequence Logic
  useEffect(() => {
    if (!isCapturing) return;

    if (photos.length >= targetCount) {
      setIsCapturing(false);
      setTimeout(() => onComplete(photos), 500);
      return;
    }

    let timer = config.timerDuration;
    setCount(timer);

    const interval = setInterval(() => {
      timer -= 1;
      setCount(timer);
      
      if (timer === 0) {
        clearInterval(interval);
        takePhoto();
        setCount(null); 
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isCapturing, photos.length]); // Dependencies simplified for effect loop

  const startSequence = () => {
    setPhotos([]);
    setIsCapturing(true);
  };

  if (!permission || !permission.granted) {
    return (
      <View style={{ flex: 1, backgroundColor: 'black' }}>
        <Text style={{ color: 'white' }}>No Camera Access</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: 'black' }}>
      {/* Flash Overlay */}
      {flashVisible && (
        <View style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'white',
          zIndex: 99
        }} />
      )}

      {/* Camera View */}
      <CameraView
        style={{ flex: 1 }}
        facing="front"
        ref={cameraRef}
        mirror={config.isMirrored}
        animateShutter={false}
      />
      
      <SafeAreaView style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        flex: 1,
        justifyContent: 'space-between'
      }} pointerEvents="box-none">
          {/* Grid Lines */}
          <View style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.2,
            zIndex: 1
          }} pointerEvents="none">
             <View style={{ position: 'absolute', top: '33%', width: '100%', height: 1, backgroundColor: 'white' }} />
             <View style={{ position: 'absolute', top: '66%', width: '100%', height: 1, backgroundColor: 'white' }} />
             <View style={{ position: 'absolute', left: '33%', height: '100%', width: 1, backgroundColor: 'white' }} />
             <View style={{ position: 'absolute', left: '66%', height: '100%', width: 1, backgroundColor: 'white' }} />
          </View>

          {/* Header */}
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            padding: 20,
            zIndex: 50
          }}>
            <TouchableOpacity 
              onPress={onCancel} 
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: 'rgba(0,0,0,0.4)',
                justifyContent: 'center',
                alignItems: 'center',
                borderWidth: 1,
                borderColor: 'rgba(255,255,255,0.3)',
                zIndex: 100
              }}
              hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
            >
              <Text style={{
                color: 'white',
                fontSize: 20,
                fontWeight: 'bold'
              }}>✕</Text>
            </TouchableOpacity>
            
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <View style={{
                paddingHorizontal: 12,
                paddingVertical: 6,
                backgroundColor: 'rgba(0,0,0,0.4)',
                borderRadius: 20,
                borderWidth: 1,
                borderColor: 'rgba(255,255,255,0.3)'
              }}>
                <Text style={{
                  color: 'white',
                  fontWeight: 'bold'
                }}>{photos.length}/{targetCount}</Text>
              </View>
            </View>
          </View>

          {/* Countdown */}
          {count !== null && (
            <View style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 10
            }}>
              <Text style={{
                fontSize: 140,
                color: 'white',
                fontFamily: 'SpaceGrotesk_700Bold',
                textShadowColor: 'rgba(0,0,0,0.5)',
                textShadowOffset: { width: 2, height: 2 },
                textShadowRadius: 5
              }}>{count}</Text>
            </View>
          )}

          {/* Footer Controls */}
          <View style={{
            height: 160,
            backgroundColor: 'white',
            borderTopLeftRadius: 30,
            borderTopRightRadius: 30,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 30
          }}>
            {/* Preview Placeholder */}
            <View style={{
              width: 50,
              height: 65,
              backgroundColor: '#eee',
              borderRadius: 4,
              borderWidth: 2,
              borderColor: 'black',
              transform: [{ rotate: '-6deg' }],
              overflow: 'hidden'
            }}>
               {photos.length > 0 && (
                 <Image 
                    source={{ uri: photos[photos.length - 1].uri }} 
                    style={{ width: '100%', height: '100%' }} 
                 />
               )}
            </View>

            {/* Shutter */}
            <TouchableOpacity 
              onPress={startSequence} 
              disabled={isCapturing}
              style={{
                width: 80,
                height: 80,
                borderRadius: 40,
                borderWidth: 4,
                borderColor: isCapturing ? '#EF4444' : '#1a1a1a',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'white'
              }}
            >
              <View style={{
                width: isCapturing ? 40 : 64,
                height: isCapturing ? 40 : 64,
                borderRadius: isCapturing ? 4 : 32,
                backgroundColor: '#EF4444',
                borderWidth: 2,
                borderColor: 'white'
              }} />
            </TouchableOpacity>

            {/* Spacer */}
            <View style={{ width: 50 }} />
          </View>

      </SafeAreaView>
    </View>
  );
};
