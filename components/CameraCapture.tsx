import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image } from 'react-native';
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
    return <View style={styles.container}><Text style={{color: 'white'}}>No Camera Access</Text></View>;
  }

  return (
    <View style={styles.container}>
      {/* Flash Overlay */}
      {flashVisible && <View style={[StyleSheet.absoluteFill, { backgroundColor: 'white', zIndex: 99 }]} />}

      {/* Camera View */}
      <CameraView
        style={styles.camera}
        facing="front"
        ref={cameraRef}
        mirror={config.isMirrored}
        animateShutter={false}
      >
        <SafeAreaView style={styles.overlay}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onCancel} style={styles.iconButton}>
              <Text style={styles.iconText}>✕</Text>
            </TouchableOpacity>
            
            <View style={styles.badges}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{photos.length}/{targetCount}</Text>
              </View>
            </View>
          </View>

          {/* Countdown */}
          {count !== null && (
            <View style={styles.countdownContainer}>
              <Text style={styles.countdownText}>{count}</Text>
            </View>
          )}

          {/* Grid Lines */}
          <View style={styles.gridContainer}>
             <View style={styles.gridLineH} />
             <View style={styles.gridLineH2} />
             <View style={styles.gridLineV} />
             <View style={styles.gridLineV2} />
          </View>

          {/* Footer Controls */}
          <View style={styles.footer}>
            {/* Preview Placeholder */}
            <View style={styles.previewBox}>
               {photos.length > 0 && (
                 <Image 
                    source={{ uri: photos[photos.length - 1].uri }} 
                    style={styles.previewImage} 
                 />
               )}
            </View>

            {/* Shutter */}
            <TouchableOpacity 
              onPress={startSequence} 
              disabled={isCapturing}
              style={[styles.shutterOuter, isCapturing && styles.recording]}
            >
              <View style={[styles.shutterInner, isCapturing && styles.recordingInner]} />
            </TouchableOpacity>

            {/* Spacer */}
            <View style={{width: 50}} />
          </View>

        </SafeAreaView>
      </CameraView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  iconText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  badges: {
    flexDirection: 'row',
    gap: 10,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  badgeText: {
    color: 'white',
    fontWeight: 'bold',
  },
  countdownContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  countdownText: {
    fontSize: 140,
    color: 'white',
    fontFamily: 'SpaceGrotesk_700Bold',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  footer: {
    height: 160,
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  shutterOuter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  shutterInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#EF4444',
    borderWidth: 2,
    borderColor: 'white',
  },
  recording: {
    borderColor: '#EF4444',
  },
  recordingInner: {
    width: 40,
    height: 40,
    borderRadius: 4, // Square when recording
  },
  previewBox: {
    width: 50,
    height: 65,
    backgroundColor: '#eee',
    borderRadius: 4,
    borderWidth: 2,
    borderColor: 'black',
    transform: [{rotate: '-6deg'}],
    overflow: 'hidden',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  gridContainer: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.2,
  },
  gridLineH: { position: 'absolute', top: '33%', width: '100%', height: 1, backgroundColor: 'white' },
  gridLineH2: { position: 'absolute', top: '66%', width: '100%', height: 1, backgroundColor: 'white' },
  gridLineV: { position: 'absolute', left: '33%', height: '100%', width: 1, backgroundColor: 'white' },
  gridLineV2: { position: 'absolute', left: '66%', height: '100%', width: 1, backgroundColor: 'white' },
});
