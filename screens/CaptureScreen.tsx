import React from 'react';
import { View } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CameraCapture } from '../components/CameraCapture';
import { RootStackParamList, PhotoData } from '../types';

type CaptureScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Capture'>;
type CaptureScreenRouteProp = RouteProp<RootStackParamList, 'Capture'>;

export default function CaptureScreen() {
  const navigation = useNavigation<CaptureScreenNavigationProp>();
  const route = useRoute<CaptureScreenRouteProp>();
  const { config } = route.params;

  const handleCaptureComplete = (capturedPhotos: PhotoData[]) => {
    navigation.navigate('Editor', { photos: capturedPhotos, config });
  };

  return (
    <View style={{ flex: 1, backgroundColor: 'black' }}>
      <CameraCapture
        config={config}
        onComplete={handleCaptureComplete}
        onCancel={() => navigation.goBack()}
      />
    </View>
  );
}
