import React from 'react';
import { View } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as MediaLibrary from 'expo-media-library';
import { PhotoEditor } from '../components/PhotoEditor';
import { RootStackParamList } from '../types';

type EditorScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Editor'>;
type EditorScreenRouteProp = RouteProp<RootStackParamList, 'Editor'>;

export default function EditorScreen() {
  const navigation = useNavigation<EditorScreenNavigationProp>();
  const route = useRoute<EditorScreenRouteProp>();
  const { photos, config } = route.params;
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();

  const handleSave = async (uri: string) => {
    try {
      if (!permissionResponse?.granted) {
        const permission = await requestPermission();
        if (!permission.granted) {
          alert("Permission to save to gallery is required!");
          return;
        }
      }
      await MediaLibrary.saveToLibraryAsync(uri);
      navigation.navigate('Result', { finalImageUri: uri });
    } catch (e) {
      console.error(e);
      alert("Could not save to gallery");
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <PhotoEditor
        photos={photos}
        config={config}
        onRetake={() => navigation.goBack()}
        onSave={handleSave}
      />
    </View>
  );
}
